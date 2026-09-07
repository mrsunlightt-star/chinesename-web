/**
 * PayPal 支付完成后授予会员权益的共享逻辑。
 *
 * 被 /api/paypal/capture(同步捕获)与 /api/paypal/webhook(异步补偿)共用,
 * 保证两条路径的金额校验、幂等控制、权益写入语义完全一致。
 */
import { getD1Database } from '@/lib/cloudflare';
import { getClerkSecretKey, getClerkUserEmail, updateClerkUserMetadata } from '@/lib/clerk';
import { getPayPalAccessToken, getPayPalConfig } from '@/lib/paypal';

export type PremiumTier = 'day_pass' | 'monthly_premium';

/** 各套餐的精确金额(USD),金额校验的唯一事实来源 */
const TIER_AMOUNTS: Record<PremiumTier, string> = {
  day_pass: '1.99',
  monthly_premium: '4.99',
};

/** 校验金额与币种,返回对应套餐;非法返回 null */
export function tierForPayment(amountValue: string, currency: string): PremiumTier | null {
  if (currency !== 'USD') return null;
  if (amountValue === TIER_AMOUNTS.day_pass) return 'day_pass';
  if (amountValue === TIER_AMOUNTS.monthly_premium) return 'monthly_premium';
  return null;
}

/**
 * 计算套餐对应的会员到期时间戳(秒)。
 * 续费叠加:若用户当前仍有剩余有效期(currentUntil 在未来),
 * 新到期时间 = 剩余到期时间 + 套餐时长,未到期续费不损失剩余天数。
 */
export function premiumUntilForTier(
  tier: PremiumTier,
  nowSec = Math.floor(Date.now() / 1000),
  currentUntil?: number
): number {
  const duration = tier === 'day_pass' ? 24 * 60 * 60 : 30 * 24 * 60 * 60;
  const base =
    typeof currentUntil === 'number' && currentUntil > nowSec ? currentUntil : nowSec;
  return base + duration;
}

export interface GrantResult {
  /** true 表示订单此前已被处理过(幂等重入) */
  alreadyProcessed: boolean;
  tier: PremiumTier;
  premiumUntil: number;
}

/**
 * 授予会员权益(D1 orders 幂等锁 + users 表 + Clerk metadata 同步)。
 *
 * 幂等语义:
 * - orders 表以 PayPal orderId 为主键,重复处理时走恢复路径:
 *   检查 D1 权益是否完整,补跑缺失步骤(崩溃中断自愈)
 * - 恢复路径中 Clerk metadata 失败不 throw(D1 已是会员,由调用方兜底);
 *   首次路径中 metadata 失败 throw,触发调用方重试(capture 前端重试 /
 *   webhook 返回 500 让 PayPal 重新投递)
 *
 * @throws D1 不可用或首次授予流程中任一步失败时抛出
 */
export async function grantPremiumForOrder(
  orderId: string,
  userId: string,
  tier: PremiumTier
): Promise<GrantResult> {
  const db = await getD1Database();
  if (!db) {
    throw new Error('D1 database unavailable');
  }

  // 读取当前有效期作为叠加基准(未到期续费时新期限顺延,而非从当下重算)
  const existingUser = await db
    .prepare(`SELECT premium_until FROM users WHERE id = ?`)
    .bind(userId)
    .first<{ premium_until: number | null }>();

  const premiumUntil = premiumUntilForTier(
    tier,
    Math.floor(Date.now() / 1000),
    existingUser?.premium_until ?? undefined
  );
  const clerkSecretKey = getClerkSecretKey();
  const email = await getClerkUserEmail(userId, clerkSecretKey);
  const amount = TIER_AMOUNTS[tier];

  try {
    // 优先录入订单表(幂等锁:UNIQUE 主键原子地阻止重复处理)
    await db
      .prepare(
        `INSERT INTO orders (id, user_id, amount, currency, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, 'COMPLETED', strftime('%s', 'now'), strftime('%s', 'now'))`
      )
      .bind(orderId, userId, amount, 'USD')
      .run();
  } catch (err) {
    // 主键冲突 = 订单已被处理过,进入幂等恢复路径
    if (err instanceof Error && (err.message.includes('UNIQUE') || err.message.includes('constraint'))) {
      const userRow = await db
        .prepare(`SELECT is_premium, premium_until FROM users WHERE id = ?`)
        .bind(userId)
        .first<{ is_premium: number; premium_until: number }>();

      if (!userRow || userRow.is_premium !== 1) {
        // 补跑 D1 用户权益更新(之前崩溃中断的步骤)
        await db
          .prepare(
            `INSERT INTO users (id, email, is_premium, premium_until, created_at)
             VALUES (?, ?, 1, ?, strftime('%s', 'now'))
             ON CONFLICT(id) DO UPDATE SET
               is_premium = 1,
               premium_until = ?`
          )
          .bind(userId, email, premiumUntil, premiumUntil)
          .run();
      }

      // 补跑 Clerk metadata(可能之前也失败了);恢复路径不 throw,
      // D1 已是会员,返回成功让 PayPal 停止重试,用户异常时可人工修复
      try {
        await updateClerkUserMetadata(userId, clerkSecretKey, {
          isPremium: true,
          premiumUntil: premiumUntil,
        });
      } catch (metadataErr) {
        console.error('Clerk metadata update failed during idempotent recovery:', metadataErr);
      }

      // 已处理订单返回数据库中的真实到期时间(而非重新计算)
      return { alreadyProcessed: true, tier, premiumUntil: userRow?.premium_until ?? premiumUntil };
    }
    throw err;
  }

  // 订单记录插入成功,更新用户表为会员
  await db
    .prepare(
      `INSERT INTO users (id, email, is_premium, premium_until, created_at)
       VALUES (?, ?, 1, ?, strftime('%s', 'now'))
       ON CONFLICT(id) DO UPDATE SET
         is_premium = 1,
         premium_until = ?`
    )
    .bind(userId, email, premiumUntil, premiumUntil)
    .run();

  // 同步 Clerk Public Metadata;失败时 throw 触发调用方重试
  await updateClerkUserMetadata(userId, clerkSecretKey, {
    isPremium: true,
    premiumUntil: premiumUntil,
  });

  return { alreadyProcessed: false, tier, premiumUntil };
}

export interface CapturedOrderSummary {
  orderId: string;
  userId: string;
  tier: PremiumTier;
}

/**
 * 从 PayPal 拉取订单并做完整校验(webhook 补偿路径用)。
 *
 * 校验项:订单存在、状态 COMPLETED(已捕获)、金额/币种合法、
 * custom_id 为合法 Clerk userId。任一不通过返回 null(不授予权益)。
 */
export async function fetchCapturedOrderSummary(orderId: string): Promise<CapturedOrderSummary | null> {
  // 宽松于 capture 路由的严格格式(17 位),但仍只允许大写字母数字,防路径注入
  if (!/^ORDER_[A-Z0-9]{10,30}$/.test(orderId)) return null;

  const { clientId, clientSecret, apiUrl } = getPayPalConfig();
  if (!clientId || !clientSecret) return null;

  const accessToken = await getPayPalAccessToken(clientId, clientSecret, apiUrl);
  const res = await fetch(`${apiUrl}/v2/checkout/orders/${orderId}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) return null;

  const order = await res.json() as {
    status: string;
    purchase_units: Array<{
      custom_id?: string;
      amount?: { value: string; currency_code: string };
    }>;
  };

  if (order.status !== 'COMPLETED') return null;

  const unit = order.purchase_units?.[0];
  const userId = unit?.custom_id;
  // custom_id 创建订单时写入的是 Clerk userId,校验格式防止异常数据进入授权流程
  if (!userId || !/^user_[A-Za-z0-9]+$/.test(userId)) return null;

  const tier = tierForPayment(unit?.amount?.value ?? '', unit?.amount?.currency_code ?? '');
  if (!tier) return null;

  return { orderId, userId, tier };
}
