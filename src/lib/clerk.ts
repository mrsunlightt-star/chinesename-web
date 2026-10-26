/**
 * Clerk 服务端集成工具(Edge Runtime 兼容)。
 *
 * 背景:@clerk/nextjs 的 auth() 在 Cloudflare Workers(OpenNext)下会因
 * 依赖 fs 模块而崩溃,因此所有服务端 Clerk 操作均通过
 * @clerk/backend 的 verifyToken + 原生 REST API 完成。
 *
 * 该模块是从 generate / paypal capture / middleware 中重复实现的
 * 验签与用户查询逻辑抽取而来,统一了 authorizedParties 配置。
 */
import { getEnv } from '@/lib/env';

/** 允许签发 session token 的可信来源(防 cookie 子域泄露攻击) */
export const CLERK_AUTHORIZED_PARTIES = [
  'http://localhost:3000',
  'https://getyourchinesename.com',
  'https://www.getyourchinesename.com',
  'https://clerk.getyourchinesename.com',
];

export function getClerkSecretKey(): string {
  return getEnv('CLERK_SECRET_KEY');
}

/**
 * 解析 Cookie 头为 Map。
 *
 * 注意事项（旧实现会踩的坑）:
 * - 值里可能含 `=`（JWT 的 base64 padding / 签名），必须只按第一个 `=` 切分
 * - 值可能是 URL 编码的，需要 decodeURIComponent
 */
function parseCookies(cookieHeader: string): Map<string, string> {
  const cookies = new Map<string, string>();
  for (const part of cookieHeader.split(';')) {
    const separatorIndex = part.indexOf('=');
    if (separatorIndex < 0) continue;

    const name = part.slice(0, separatorIndex).trim();
    const rawValue = part.slice(separatorIndex + 1).trim();
    if (!name) continue;

    try {
      cookies.set(name, decodeURIComponent(rawValue));
    } catch {
      // 非法百分号编码时按原文保留，交给验签环节拒绝
      cookies.set(name, rawValue);
    }
  }
  return cookies;
}

/**
 * 从请求中提取 Clerk session token。
 * 优先取 Authorization: Bearer，再回退到 Cookie。
 *
 * Cookie 回退同时支持单块与分片形态：Clerk 在 token 超长时会把
 * `__session` 拆成多个分片，只读 `__session` 会静默失联（表现为随机 401）。
 */
export function getSessionToken(request: Request): string | null {
  const authHeader = request.headers.get('Authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  const cookies = parseCookies(request.headers.get('cookie') || '');

  const direct = cookies.get('__session');
  if (direct) return direct;

  // 分片Cookie：__session_0 / __session_1 ... 按序号拼接
  const shards: Array<[number, string]> = [];
  for (const [name, value] of cookies) {
    const match = /^__session_(\d+)$/.exec(name);
    if (match) shards.push([Number(match[1]), value]);
  }
  if (shards.length === 0) return null;

  shards.sort((a, b) => a[0] - b[0]);
  return shards.map(([, value]) => value).join('');
}

/**
 * 验签 Clerk session token(真实签名验证,基于 jose)并返回 userId(sub)。
 *
 * 只验签 + 提取 sub,不调用 Clerk REST API,开销小。
 * 匿名请求或验签失败返回 null。
 */
export async function verifySessionUserId(request: Request): Promise<string | null> {
  const token = getSessionToken(request);
  if (!token) return null;

  try {
    // 动态导入,避免在不需要鉴权的请求路径上加载验证逻辑
    const { verifyToken } = await import('@clerk/backend');

    const payload = await verifyToken(token, {
      secretKey: getClerkSecretKey(),
      authorizedParties: CLERK_AUTHORIZED_PARTIES,
    });

    return payload.sub || null;
  } catch (err) {
    console.error('Clerk token verification failed:', err);
    return null;
  }
}

/**
 * 验签并查询用户会员状态(会调用 Clerk REST API)。
 * 用于必须服务端确认会员身份的付费功能,防止伪造会员标志绕过限流。
 */
export async function verifyUserIsPremium(
  request: Request
): Promise<{ isPremium: boolean; userId: string | null }> {
  const userId = await verifySessionUserId(request);
  if (!userId) return { isPremium: false, userId: null };

  try {
    const userRes = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${getClerkSecretKey()}`,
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
    const premiumActive =
      user.public_metadata?.isPremium === true && (!premiumUntil || nowSec < premiumUntil);

    return { isPremium: premiumActive, userId };
  } catch (err) {
    console.error('Failed to verify premium status:', err);
    return { isPremium: false, userId: null };
  }
}

/**
 * 获取 Clerk 用户邮箱。
 * 获取失败时返回占位符邮箱,避免写入空字符串影响对账。
 */
export async function getClerkUserEmail(userId: string, secretKey: string): Promise<string> {
  const res = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    console.error('Clerk user fetch failed:', await res.text());
    return `unknown-${userId}@no-email.local`;
  }

  const user = await res.json() as {
    email_addresses?: Array<{ email_address: string }>;
  };
  return user.email_addresses?.[0]?.email_address || `unknown-${userId}@no-email.local`;
}

/**
 * 更新用户 Public Metadata。
 * 失败时 throw 而非静默吞错,由调用方决定重试语义
 * (capture 路由依赖 throw 触发前端重试,进入幂等路径补跑)。
 */
export async function updateClerkUserMetadata(
  userId: string,
  secretKey: string,
  publicMetadata: Record<string, unknown>
): Promise<void> {
  const res = await fetch(`https://api.clerk.com/v1/users/${userId}/metadata`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ public_metadata: publicMetadata }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    console.error('Clerk metadata update failed:', errBody);
    throw new Error(`Clerk metadata update failed: ${res.status}`);
  }
}
