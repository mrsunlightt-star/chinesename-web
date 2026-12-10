/**
 * 会员身份的服务端校验（需要 D1 回查）。
 *
 * 为什么不放在 `@/lib/clerk`：clerk.ts 被 middleware 直接引用，而 middleware
 * 跑在 edge runtime；把 `@opennextjs/cloudflare` 拉进那个依赖图会污染
 * middleware 的打包产物。这里独立成模块，只有 API 路由会用到。
 *
 * 判定顺序（2026-12-10 调整）：
 *   1. D1 users 表（权威记录）
 *   2. Clerk Public Metadata（缓存；D1 没有该用户行或 D1 不可用时才回退）
 *
 * 为什么需要 D1 优先：`grantPremiumForOrder` 在 D1 写入成功后若写 Clerk 失败，
 * 会返回 metadataSynced=false 而不抛错（付了钱不能没会员）。更常见的是
 * 前端页面已经加载了旧的 publicMetadata，用户在 metadata 补写成功之前
 * 仍被当成免费用户。只读 metadata 会让付费用户看不到权益。
 *
 * 正向回写：D1 明确是会员、而 Clerk 缓存不是（或缓存到期更早）时，顺手把
 * metadata 补上。补写失败不影响本次判定。反向（D1 已撤销、Clerk 仍是会员）
 * 不在这里强制改 metadata —— 退款流程会自己同步，避免一次临时的 D1 抖动
 * 把正常用户误撤销。
 */
import { getD1Database } from '@/lib/cloudflare';
import {
  getClerkSecretKey,
  updateClerkUserMetadata,
  verifySessionUserId,
} from '@/lib/clerk';

export interface PremiumStatus {
  isPremium: boolean;
  userId: string | null;
  /** 秒级到期时间；null 表示永久或未开通 */
  premiumUntil: number | null;
}

export async function verifyUserIsPremium(request: Request): Promise<PremiumStatus> {
  const userId = await verifySessionUserId(request);
  if (!userId) return { isPremium: false, userId: null, premiumUntil: null };

  const nowSec = Math.floor(Date.now() / 1000);
  const secretKey = getClerkSecretKey();

  // ── Clerk 缓存（best effort）──────────────────────────────────────
  let clerkPremium = false;
  let clerkUntil: number | null = null;

  try {
    const userRes = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(5_000),
    });

    if (userRes.ok) {
      const user = (await userRes.json()) as {
        public_metadata?: {
          isPremium?: boolean;
          premiumUntil?: number;
        };
      };

      if (user.public_metadata?.isPremium === true) {
        clerkPremium = true;
        clerkUntil =
          typeof user.public_metadata.premiumUntil === 'number'
            ? user.public_metadata.premiumUntil
            : null;
      }
    } else {
      console.error('Clerk user fetch failed:', await userRes.text());
    }
  } catch (err) {
    console.warn('Clerk premium lookup failed, falling back to D1:', err);
  }

  const clerkActive =
    clerkPremium && (clerkUntil === null || nowSec < clerkUntil);

  // ── D1 权威校验 ────────────────────────────────────────────────
  try {
    const db = await getD1Database();
    if (db) {
      const row = await db
        .prepare(`SELECT is_premium, premium_until FROM users WHERE id = ?`)
        .bind(userId)
        .first<{ is_premium: number; premium_until: number | null }>();

      if (row) {
        const dbActive =
          row.is_premium === 1 &&
          (row.premium_until === null || nowSec < row.premium_until);

        // 只在 D1 是会员、且 Clerk 缓存落后时正向回写；
        // 不把「D1 已撤销/已过期」的负向结果写回 Clerk——那可能是一次
        // D1 抖动，退款流程会显式处理撤销。
        if (dbActive) {
          const dbUntilRank = row.premium_until === null ? Infinity : row.premium_until;
          const clerkUntilRank = clerkActive
            ? (clerkUntil === null ? Infinity : clerkUntil)
            : -Infinity;

          if (dbUntilRank > clerkUntilRank) {
            try {
              await updateClerkUserMetadata(userId, secretKey, {
                isPremium: true,
                premiumUntil: row.premium_until,
              });
            } catch (syncErr) {
              console.warn('Clerk metadata resync from D1 failed (non-fatal):', syncErr);
            }
          }
        }

        return { isPremium: dbActive, userId, premiumUntil: row.premium_until };
      }

      // D1 可用但没有这个用户行：说明从未付款，或用户行被清理。
      // 回退到 Clerk（人工授权等场景），但不把 Clerk 的正向状态写回 D1。
      return { isPremium: clerkActive, userId, premiumUntil: clerkUntil };
    }
  } catch (dbErr) {
    console.warn('Premium status D1 fallback failed:', dbErr);
  }

  // D1 不可用：只能信缓存
  return { isPremium: clerkActive, userId, premiumUntil: clerkUntil };
}
