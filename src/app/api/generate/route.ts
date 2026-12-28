import { NextResponse } from 'next/server';
import { generateNames, normalizeCount, NameInput } from '../../../lib/name-generator';
import { getD1Database } from '@/lib/cloudflare';
import { notifyIndexNow } from '@/lib/indexnow';
import { verifySessionUserId } from '@/lib/clerk';
import { verifyUserIsPremium } from '@/lib/premium-status';
import { checkGenerationRateLimit, getClientIp, isValidIpKey } from '@/lib/rate-limit';
import { rejectCrossOrigin } from '@/lib/request-guard';
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';
import { SURNAME_PINYIN } from '@/data/surname-pinyin';
import { SURNAMES } from '@/data/surnames';
import { getPinyinWithTone } from '@/lib/pinyin';

// 非会员每日可免费生成的次数上限
const FREE_DAILY_LIMIT = 1;

/** 允许的寓意分类白名单（与前端 CATEGORIES 一致），防止任意长度的字符串数组进入筛选循环 */
const VALID_CATEGORIES = new Set([
  'wisdom', 'courage', 'beauty', 'nature', 'fortune',
  'strength', 'harmony', 'elegance', 'virtue', 'art',
]);

/** 允许的名字风格白名单（与 GIVEN_NAME_CHARS[].nameStyles 的取值一致） */
const VALID_NAME_STYLES = [
  'classic', 'grand', 'elegant', 'modern', 'airy', 'gentle', 'nature',
] as const;

/** 英文名最大长度（DB 存储 + OG 图渲染都受此约束） */
const MAX_ENGLISH_NAME_LENGTH = 100;

/**
 * 运行时校验并收敛请求体。
 *
 * 之所以不用 `body as NameInput` 直接信任：HTTP body 的类型由客户端决定，
 * TS 的类型断言在运行时不存在。历史上 `count` 只在 `typeof === 'number'`
 * 时钳制，字符串 `"5000"` 会一路传到生成循环里。
 */
function sanitizeInput(raw: unknown): NameInput {
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;

  const gender =
    body.gender === 'male' || body.gender === 'female' || body.gender === 'neutral'
      ? body.gender
      : 'neutral';

  const rawCategories = Array.isArray(body.categories) ? body.categories : [];
  const categories = Array.from(
    new Set(
      rawCategories
        .filter((c): c is string => typeof c === 'string')
        .filter(c => VALID_CATEGORIES.has(c))
    )
  ).slice(0, VALID_CATEGORIES.size);

  const englishName =
    typeof body.englishName === 'string'
      ? body.englishName.trim().slice(0, MAX_ENGLISH_NAME_LENGTH)
      : '';

  const birthDate =
    typeof body.birthDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.birthDate)
      ? body.birthDate
      : undefined;

  const wuxingPreference =
    body.wuxingPreference === 'wood' || body.wuxingPreference === 'fire' ||
    body.wuxingPreference === 'earth' || body.wuxingPreference === 'metal' ||
    body.wuxingPreference === 'water' || body.wuxingPreference === 'none'
      ? body.wuxingPreference
      : undefined;

  const yinyangPreference =
    body.yinyangPreference === 'yin' || body.yinyangPreference === 'yang' ||
    body.yinyangPreference === 'balanced' || body.yinyangPreference === 'none'
      ? body.yinyangPreference
      : undefined;

  // 名字风格：白名单 + 最多 3 个。不校验的话任意字符串数组会直接进入
  // 候选池筛选循环（每个字都要跑一次 includes），是可被放大的免费 CPU 消耗。
  const nameStyles = Array.isArray(body.nameStyles)
    ? body.nameStyles
        .filter(
          (s): s is (typeof VALID_NAME_STYLES)[number] =>
            typeof s === 'string' && (VALID_NAME_STYLES as readonly string[]).includes(s)
        )
        .slice(0, 3)
    : undefined;

  return {
    englishName,
    gender,
    categories,
    count: normalizeCount(body.count),
    birthDate,
    wuxingPreference,
    yinyangPreference,
    nameStyles: nameStyles && nameStyles.length > 0 ? nameStyles : undefined,
    isPremium: body.isPremium === true,
    // 原始姓氏先透传，待会员身份确认后再做白名单校验（非会员请求会被 403 拒绝）
    customSurname: typeof body.customSurname === 'string' ? body.customSurname.trim() : undefined,
  };
}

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
  // 登录用户按 userId 计数，不依赖 IP；匿名用户取不到 IP 时不能退化成共享桶，
  // 直接拒绝（与 rate-limit.ts 的 fail-closed 契约一致）。
  if (!userId && !isValidIpKey(ip)) {
    return { allowed: false, count: 0, limit: FREE_DAILY_LIMIT };
  }
  const rateLimitKey = userId ? `user:${userId}` : `ip:${ip}`;
  const dateKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)

  return checkGenerationRateLimit(rateLimitKey, dateKey, FREE_DAILY_LIMIT);
}

export async function POST(request: Request) {
  // 拒绝跨站写入：sendBeacon（text/plain）不触发 CORS 预检，
  // 不加这层校验的话第三方页面可以静默烧掉访客当天的免费额度。
  const crossOriginRejected = rejectCrossOrigin(request);
  if (crossOriginRejected) return crossOriginRejected;

  try {
    // 运行时校验并收敛请求体（count 上限、categories 白名单、类型归一）
    const body: NameInput = sanitizeInput(await request.json());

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
    const isLocalHost =
      host.startsWith('localhost:') ||
      host.startsWith('127.0.0.1:') ||
      host === 'localhost' ||
      host === '127.0.0.1';
    const isLocalOrigin =
      originHostname === 'localhost' || originHostname === '127.0.0.1';
    // next dev 默认信任本地会员开关；next start 做的本地生产预览默认仍按
    // 生产逻辑处理，只有显式设置 LOCAL_PREVIEW_PREMIUM=1 才放行，
    // 线上部署不会带这个变量，因此不影响真实环境的会员校验。
    const isLocalDevRequest =
      (process.env.NODE_ENV === 'development' && (isLocalHost || isLocalOrigin)) ||
      (process.env.LOCAL_PREVIEW_PREMIUM === '1' &&
        isLocalHost &&
        (!origin || isLocalOrigin));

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

    // 免费额度按「一次生成」计，而不是「一次请求」：
    // 非会员强制只出 1 个名字，否则 count=5 能拿走 5 个名字却只扣 1 次配额。
    if (!isPremium) {
      body.count = 1;

      // 高级筛选同理：前端只在会员时才把这几项放进请求体，但 body 完全由
      // 客户端控制，手写一个 isPremium:true 之外的请求就能白嫖——真正的
      // 门禁必须在服务端确认会员身份之后把这些字段抹掉。
      delete body.birthDate;
      delete body.wuxingPreference;
      delete body.yinyangPreference;
      delete body.nameStyles;
    }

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

      // 姓氏读音未知时直接拒绝：名生成器会把拼音留空，结果页就会出现一个
      // 没有罗马字的名字。SURNAME_PINYIN 覆盖了 469 个姓氏中的全部 310 个
      // 扩展姓氏，余下 100 个详情姓氏走 SURNAMES / PINYIN_MAP，因此这条
      // 现在不会触发；保留它只为不再产出坏数据。
      if (
        !Object.prototype.hasOwnProperty.call(SURNAME_PINYIN, trimmedSurname) &&
        getPinyinWithTone(trimmedSurname) === trimmedSurname &&
        !SURNAMES.some((s) => s.character === trimmedSurname)
      ) {
        return NextResponse.json(
          { success: false, error: 'surname_not_supported' },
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

    // count 已在 sanitizeInput 中收敛为 1..5 的整数
    const results = generateNames(body);

    // 持久化到 D1 names 表,使分享链接/SEO/用户回访可访问
    // 失败不阻塞响应(用户仍能看到名字),仅 console.error
    try {
      const db = await getD1Database();
      if (db) {
        // 复用前面限流阶段已提取的 userId,避免重复解析 token
        const userId = authUserId;

        // 【隐私】data_json 不得包含出生日期:
        // /api/names/[id] 是公开可读 + 边缘缓存的,生日属于个人数据,
        // 必须单独存 names_private 并在读取时校验归属。
        const nameStmt = db.prepare(
          `INSERT OR IGNORE INTO names (name_id, user_id, english_name, chinese_name, pinyin, data_json)
           VALUES (?, ?, ?, ?, ?, ?)`
        );
        const stmts = results.map(r => {
          const publicData: Record<string, unknown> = { ...r };
          delete publicData.birthDate;
          return nameStmt.bind(
            r.id,
            userId,
            body.englishName ?? '',
            r.fullName,
            r.pinyin,
            JSON.stringify(publicData)
          );
        });

        // 生日单独落私有表,仅登录本人读取时可合并回 data
        const privateStmt = db.prepare(
          `INSERT OR REPLACE INTO names_private (name_id, user_id, birth_date, created_at)
           VALUES (?, ?, ?, strftime('%s', 'now'))`
        );
        const privateStmts = results
          .filter(r => Boolean(r.birthDate) && Boolean(userId))
          .map(r => privateStmt.bind(r.id, userId, r.birthDate));

        await db.batch([...stmts, ...privateStmts]);
      }
    } catch (err) {
      console.error('Failed to persist names to D1:', err);
    }

    // 异步通知 IndexNow(不 await,不阻塞响应;失败静默处理)
    // 只提交首个名字的链接:单次请求最多产生 MAX_GENERATION_COUNT 个名字,
    // 全量提交会让搜索引擎收到大量同一会话的低质 URL,反而损伤域名权重。
    void notifyIndexNow(results.length > 0 ? [results[0].id] : []).catch(() => {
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
