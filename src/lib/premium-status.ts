/**
 * 会员身份的服务端校验（需要 D1 回查）。
 *
 * 为什么不放在 `@/lib/clerk`：clerk.ts 被 middleware 直接引用，而 middleware
 * 跑在 edge runtime；把 `@opennextjs/cloudflare` 拉进那个依赖图会污染
 * middleware 的打包产物。这里独立成模块，只有 API 路由会用到。
 *
 * 判定顺序：
 *   1. Clerk Public Metadata（快、无额外查询）
 *   2. D1 users 表（权威记录，metadata 只是缓存）
 *
 * 为什么需要第 2 步：`grantPremiumForOrder` 在 D1 写入成功后若写 Clerk 失败，
 * 会返回 metadataSynced=false 而不抛错（付了钱不能没会员）。此时 metadata
 * 落后于 D1，只读 metadata 会把真实会员误判成免费用户。
 */
import { getD1Database } from '@/lib/cloudflare';
import {
  getClerkSecretKey,
  updateClerkUserMetadata,
  verifySessionUserId,
} from '@/lib/clerk';

export async function verifyUserIsPremium(
  request: Request
): Promise<{ isPremium: boolean; userId: string | null }> {
  const userId = await verifySessionUserId(request);
  if (!userId) return { isPremium: false, userId: null };

  const nowSec = Math.floor(Date.now() / 1000);

  try {
    const userRes = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${getClerkSecretKey()}`,
        'Content-Type': 'application/json',
      },
    });

    if (userRes.ok) {
      const user = (await userRes.json()) as {
        public_metadata?: {
          isPremium?: boolean;
          premiumUntil?: number;
        };
      };

      const premiumUntil = user.public_metadata?.premiumUntil;
      if (
        user.public_metadata?.isPremium === true &&
        (!premiumUntil || nowSec < premiumUntil)
      ) {
        return { isPremium: true, userId };
      }
    } else {
      // Clerk 查询失败不直接判负:继续走 D1 权威校验
      console.error('Clerk user fetch failed:', await userRes.text());
    }
  } catch (err) {
    console.warn('Clerk premium lookup failed, falling back to D1:', err);
  }

  // ── D1 权威校验 ────────────────────────────────────────────────
  // 命中时顺手把 metadata 补写回去；补写失败不影响本次判定。
  try {
    const db = await getD1Database();
    const row = db
      ? await db
          .prepare(`SELECT is_premium, premium_until FROM users WHERE id = ?`)
          .bind(userId)
          .first<{ is_premium: number; premium_until: number | null }>()
      : null;

    if (row?.is_premium === 1 && (!row.premium_until || nowSec < row.premium_until)) {
      try {
        await updateClerkUserMetadata(userId, getClerkSecretKey(), {
          isPremium: true,
          premiumUntil: row.premium_until ?? undefined,
        });
      } catch (syncErr) {
        console.warn('Clerk metadata resync from D1 failed (non-fatal):', syncErr);
      }
      return { isPremium: true, userId };
    }
  } catch (dbErr) {
    console.warn('Premium status D1 fallback failed:', dbErr);
  }

  return { isPremium: false, userId };
}
