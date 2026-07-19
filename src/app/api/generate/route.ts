import { NextResponse } from 'next/server';
import { generateNames, NameInput } from '../../../lib/name-generator';
import { getD1Database } from '@/lib/cloudflare';
import { notifyIndexNow } from '@/lib/indexnow';
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';

// 非会员每日可免费生成的次数上限
const FREE_DAILY_LIMIT = 1;

/**
 * 从请求头中提取客户端 IP 标识。
 * Cloudflare 注入 CF-Connecting-IP；本地开发回退到 X-Forwarded-For / remoteAddr。
 */
function getClientIp(request: Request): string {
  const headers = request.headers;
  // 生产环境（Cloudflare Workers）注入 CF-Connecting-IP，不可被客户端伪造
  // 仅本地开发回退到 X-Forwarded-For / remoteAddr（生产环境该头被覆盖）
  if (process.env.NODE_ENV === 'production') {
    return headers.get('CF-Connecting-IP') || 'unknown';
  }
  return (
    headers.get('CF-Connecting-IP') ||
    headers.get('X-Forwarded-For')?.split(',')[0].trim() ||
    headers.get('X-Real-IP') ||
    'unknown'
  );
}

/**
 * 服务端限流:已登录非会员按 userId 限制,匿名用户按 IP 限制。
 * 会员不受限。
 *
 * 限流 key 策略:
 * - 已登录用户: `user:{userId}` —— 同一账号在任何 IP 都共享配额
 * - 匿名用户: `ip:{ip}` —— 同一 IP 共享配额(防止未登录刷量)
 *
 * 通过 Cloudflare D1 持久化计数(Workers 运行时无持久内存)。
 * D1 绑定经 getCloudflareContext() 获取,兼容本地 dev 与生产 Worker。
 */
async function checkAndIncrementRateLimit(
  request: Request,
  isPremium: boolean,
  userId: string | null
): Promise<{ allowed: boolean; count: number; limit: number }> {
  // 会员不限流
  if (isPremium) {
    return { allowed: true, count: 0, limit: FREE_DAILY_LIMIT };
  }

  const db = await getD1Database();
  // 数据库绑定缺失时 fail-closed:拒绝请求以防止无限访问
  if (!db) {
    console.error('Rate limit denied: D1 binding (DB) is missing');
    return { allowed: false, count: 0, limit: FREE_DAILY_LIMIT };
  }

  // 限流 key: 已登录优先按账户,匿名回退到 IP
  const ip = getClientIp(request);
  const rateLimitKey = userId ? `user:${userId}` : `ip:${ip}`;
  const dateKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)

  try {
    // 先查询当前已生成次数,避免超限后盲目自增及回滚导致并发时的计数漂移
    const row = (await db
      .prepare(`SELECT count FROM generation_limits WHERE ip = ? AND date_key = ?`)
      .bind(rateLimitKey, dateKey)
      .first()) as { count: number } | null;
    const currentCount = row?.count ?? 0;

    if (currentCount >= FREE_DAILY_LIMIT) {
      return { allowed: false, count: currentCount, limit: FREE_DAILY_LIMIT };
    }

    // 原子地自增当日计数(不存在则从 1 开始)
    const result = await db
      .prepare(
        `INSERT INTO generation_limits (ip, date_key, count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip, date_key) DO UPDATE SET count = count + 1
         RETURNING count`
      )
      .bind(rateLimitKey, dateKey)
      .first();

    const count = (result?.count as number) ?? 1;
    const allowed = count <= FREE_DAILY_LIMIT;

    // C10/M4 修复: 返回真实已用次数(原来是 count-1,会显示"0/1 used"误导用户)
    return { allowed, count, limit: FREE_DAILY_LIMIT };
  } catch (err) {
    console.error('Rate limit check failed:', err);
    // 限流检查出错时 fail-closed:拒绝请求以防止无限访问
    return { allowed: false, count: 0, limit: FREE_DAILY_LIMIT };
  }
}

async function verifyUserIsPremium(request: Request): Promise<{ isPremium: boolean; userId: string | null }> {
  const cookieHeader = request.headers.get('cookie') || '';
  const cookies = Object.fromEntries(
    cookieHeader.split(';').map(c => {
      const [k, ...v] = c.trim().split('=');
      return [k, v.join('=')];
    })
  );
  const token = cookies['__session'] || null;
  if (!token) return { isPremium: false, userId: null };

  try {
    const { verifyToken } = await import('@clerk/backend');
    const secretKey =
      process.env.CLERK_SECRET_KEY ||
      (globalThis as any).CLERK_SECRET_KEY;

    const payload = await verifyToken(token, {
      secretKey,
      authorizedParties: [
        'http://localhost:3000',
        'https://getyourchinesename.com',
      ].filter(Boolean),
    });

    const userId = payload.sub;
    if (!userId) return { isPremium: false, userId: null };

    // 使用 Clerk Backend REST API 获取用户信息(绕过 createClerkClient 在 Edge Runtime 的兼容性问题)
    const userRes = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
    });

    if (!userRes.ok) {
      console.error('Clerk user fetch failed:', await userRes.text());
      return { isPremium: false, userId };
    }

    const user = await userRes.json() as {
      public_metadata?: {
        isPremium?: boolean;
        premiumUntil?: number;
      };
    };

    const premiumUntil = user.public_metadata?.premiumUntil;
    const nowSec = Math.floor(Date.now() / 1000);
    const premiumActive = user.public_metadata?.isPremium === true && (!premiumUntil || nowSec < premiumUntil);

    return { isPremium: premiumActive, userId };
  } catch (err) {
    console.error('Failed to verify premium status in generate API:', err);
    return { isPremium: false, userId: null };
  }
}

/**
 * 轻量级从 Clerk session token 提取 userId。
 *
 * 与 verifyUserIsPremium 不同,本函数只验签 + 提取 sub,
 * 不调用 Clerk REST API 查询用户信息,开销更小。
 * 用于非会员请求场景下的按账户限流。
 *
 * @returns 已登录用户的 userId,匿名用户或验签失败返回 null
 */
async function extractUserIdFromSession(request: Request): Promise<string | null> {
  const cookieHeader = request.headers.get('cookie') || '';
  const cookies = Object.fromEntries(
    cookieHeader.split(';').map(c => {
      const [k, ...v] = c.trim().split('=');
      return [k, v.join('=')];
    })
  );
  const token = cookies['__session'];
  if (!token) return null;

  try {
    const { verifyToken } = await import('@clerk/backend');
    const secretKey =
      process.env.CLERK_SECRET_KEY ||
      (globalThis as any).CLERK_SECRET_KEY;

    const payload = await verifyToken(token, {
      secretKey,
      authorizedParties: [
        'http://localhost:3000',
        'https://getyourchinesename.com',
      ].filter(Boolean),
    });

    return payload.sub || null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body: NameInput = await request.json();

    // 输入校验与清洗
    if (typeof body.count === 'number') {
      if (body.count > 5) body.count = 5;
      if (body.count < 1) body.count = 1;
    }
    if (body.gender !== 'male' && body.gender !== 'female' && body.gender !== 'neutral') {
      body.gender = 'neutral';
    }
    if (typeof body.englishName === 'string') {
      body.englishName = body.englishName.trim().slice(0, 100);
    }

    // 如果请求声称是会员生成，必须通过服务端真实身份校验
    // 本地开发环境（next dev + localhost 请求）：信任客户端标志，便于测试付费功能
    // 生产环境：强制通过 Clerk 真实验证，防止伪造会员身份绕过限流
    const host = request.headers.get('host') || '';
    const origin = request.headers.get('origin') || '';
    // M2 修复: 严格 hostname 匹配,避免 origin.includes('localhost') 被构造请求绕过
    // (如 Origin: https://attacker.com/?redirect=localhost 会满足 includes 子串匹配)
    let originHostname = '';
    try {
      originHostname = origin ? new URL(origin).hostname : '';
    } catch {
      // origin 非合法 URL,留空
    }
    const isLocalDevRequest =
      process.env.NODE_ENV === 'development' &&
      (host.startsWith('localhost:') ||
        host.startsWith('127.0.0.1:') ||
        host === 'localhost' ||
        host === '127.0.0.1' ||
        originHostname === 'localhost' ||
        originHostname === '127.0.0.1');

    let isPremium = false;
    // userId 在鉴权过程中顺便提取,用于后续限流(已登录非会员按账户限流)
    let authUserId: string | null = null;
    if (body.isPremium) {
      if (isLocalDevRequest) {
        isPremium = true;
      } else {
        const verified = await verifyUserIsPremium(request);
        isPremium = verified.isPremium;
        authUserId = verified.userId;
      }
    } else {
      // 非会员请求也提取 userId,用于按账户限流(只解析 token,不调用 Clerk API)
      authUserId = await extractUserIdFromSession(request);
    }

    body.isPremium = isPremium;

    // 服务端验证 customSurname: 仅会员可用,必须是单个有效中国姓氏汉字
    if (body.customSurname !== undefined && body.customSurname !== null && body.customSurname !== '') {
      if (!isPremium) {
        return NextResponse.json(
          { success: false, error: 'Custom surname is a premium feature.' },
          { status: 403 }
        );
      }
      if (typeof body.customSurname !== 'string') {
        return NextResponse.json(
          { success: false, error: 'Invalid surname format.' },
          { status: 400 }
        );
      }
      const trimmedSurname = body.customSurname.trim();
      // C7 修复: 用 Array.from 处理代理对,确保 supplementary plane 姓氏也能正确校验长度
      if (Array.from(trimmedSurname).length !== 1 || !CHINESE_SURNAMES.has(trimmedSurname)) {
        return NextResponse.json(
          { success: false, error: 'Please enter a common Chinese surname.' },
          { status: 400 }
        );
      }
      body.customSurname = trimmedSurname;
    } else {
      delete body.customSurname;
    }

    // 服务端限流:已登录非会员按账户限制,匿名用户按 IP 限制
    const rateLimit = await checkAndIncrementRateLimit(request, isPremium, authUserId);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Daily free generation limit reached. Please try again tomorrow or upgrade to premium.',
        },
        { status: 429 }
      );
    }

    const results = generateNames({
      ...body,
      count: body.count || 3
    });

    // 持久化到 D1 names 表,使分享链接/SEO/用户回访可访问
    // 失败不阻塞响应(用户仍能看到名字),仅 console.error
    try {
      const db = await getD1Database();
      if (db) {
        // 复用前面限流阶段已提取的 userId,避免重复解析 token
        const userId = authUserId;

        // 批量写入(INSERT OR IGNORE 防重复,即便 count>1 多次调用也安全)
        // P4 修复: 用 db.batch() 替代 Promise.all,将多条 INSERT 打包成一次网络调用
        const stmt = db.prepare(
          `INSERT OR IGNORE INTO names (name_id, user_id, english_name, chinese_name, pinyin, data_json)
           VALUES (?, ?, ?, ?, ?, ?)`
        );
        const stmts = results.map(r =>
          stmt.bind(
            r.id,
            userId,
            body.englishName ?? '',
            r.fullName,
            r.pinyin,
            JSON.stringify(r)
          )
        );
        await db.batch(stmts);
      }
    } catch (err) {
      console.error('Failed to persist names to D1:', err);
    }

    // 异步通知 IndexNow(不 await,不阻塞响应;失败静默处理)
    // 让 Bing/Yandex 在几分钟内发现新生成的名字页
    void notifyIndexNow(results.map(r => r.id)).catch(() => {
      // 静默失败,不影响主流程
    });

    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error('Failed to generate names:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate names' },
      { status: 500 }
    );
  }
}
