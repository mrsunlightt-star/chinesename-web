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
 * 从请求中提取 Clerk session token。
 * 优先取 Authorization: Bearer,再回退到 __session Cookie。
 */
export function getSessionToken(request: Request): string | null {
  const authHeader = request.headers.get('Authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  const cookieHeader = request.headers.get('cookie') || '';
  const cookies = Object.fromEntries(
    cookieHeader.split(';').map(c => {
      const [k, ...v] = c.trim().split('=');
      return [k, v.join('=')];
    })
  );
  return cookies['__session'] || null;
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
