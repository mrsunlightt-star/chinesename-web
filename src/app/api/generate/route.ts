import { NextResponse } from 'next/server';
import { generateNames, NameInput } from '../../../lib/name-generator';
import { getD1Database } from '@/lib/cloudflare';
import { notifyIndexNow } from '@/lib/indexnow';
import { verifySessionUserId, verifyUserIsPremium } from '@/lib/clerk';
import { checkGenerationRateLimit, getClientIp } from '@/lib/rate-limit';
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';

// 非会员每日可免费生成的次数上限
const FREE_DAILY_LIMIT = 1;

/**
 * 服务端限流:已登录非会员按 userId 限制,匿名用户按 IP 限制。
 * 会员不受限。
 *
 * 限流 key 策略:
 * - 已登录用户: `user:{userId}` —— 同一账号在任何 IP 都共享配额
 * - 匿名用户: `ip:{ip}` —— 同一 IP 共享配额(防止未登录刷量)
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

  const ip = getClientIp(request);
  const rateLimitKey = userId ? `user:${userId}` : `ip:${ip}`;
  const dateKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)

  return checkGenerationRateLimit(rateLimitKey, dateKey, FREE_DAILY_LIMIT);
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
    // 严格 hostname 匹配,避免 origin.includes('localhost') 被构造请求绕过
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
      authUserId = await verifySessionUserId(request);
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
      // 用 Array.from 处理代理对,确保 supplementary plane 姓氏也能正确校验长度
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
        // 用 db.batch() 将多条 INSERT 打包成一次网络调用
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
