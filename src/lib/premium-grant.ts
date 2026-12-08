/**
 * PayPal 支付完成后授予会员权益的共享逻辑。
 *
 * 被 /api/paypal/capture(同步捕获)与 /api/paypal/webhook(异步补偿)共用,
 * 保证两条路径的金额校验、幂等控制、权益写入语义完全一致。
 */
import { getD1Database } from '@/lib/cloudflare';
import { getClerkSecretKey, getClerkUserEmail, updateClerkUserMetadata } from '@/lib/clerk';
import { getPayPalAccessToken, getPayPalConfig, isValidPayPalOrderId } from '@/lib/paypal';
import { PRICING, tierForPayment, premiumUntilForTier, type PremiumTier } from '@/lib/pricing';

// 定价与套餐时长的唯一来源在 @/lib/pricing；
// 这里 re-export 以保持既有调用点的导入路径不变。
export { tierForPayment, premiumUntilForTier };
export type { PremiumTier };

export interface GrantResult {
  /** true 表示订单此前已被处理过(幂等重入) */
  alreadyProcessed: boolean;
  tier: PremiumTier;
  premiumUntil: number;
  /**
   * Clerk Public Metadata 是否已同步。false 表示 D1 已是会员、
   * 只是前端读的缓存没写上；调用方可以重试同一个订单来补写。
   */
  metadataSynced: boolean;
}

/**
 * 授予会员权益(D1 orders 幂等锁 + users 表 + Clerk metadata 同步)。
 *
 * 幂等语义:
 * - orders 表以 PayPal orderId 为主键,重复处理时走恢复路径:
 *   检查 D1 权益是否完整,补跑缺失步骤(崩溃中断自愈)
 * - 两条路径中 Clerk metadata 失败都**不 throw**:D1 才是会员的权威记录,
 *   metadata 只是给前端读的缓存。写缓存失败不能让用户「付了钱没会员」;
 *   返回 metadataSynced=false 由调用方重试补写,verifyUserIsPremium 也会回查 D1。
 *
 * @throws D1 不可用或订单/用户表写入失败时抛出(这些是真正的授权失败)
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
  // 金额与币种只从 PRICING 取；orders 同时写整数分，账务不受浮点误差影响
  const { amount, amountCents, currency } = PRICING[tier];

  try {
    // 优先录入订单表(幂等锁:UNIQUE 主键原子地阻止重复处理)
    await db
      .prepare(
        `INSERT INTO orders (id, user_id, amount, amount_cents, currency, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, 'COMPLETED', strftime('%s', 'now'), strftime('%s', 'now'))`
      )
      .bind(orderId, userId, amount, amountCents, currency)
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
      let metadataSynced = true;
      try {
        await updateClerkUserMetadata(userId, clerkSecretKey, {
          isPremium: true,
          premiumUntil: premiumUntil,
        });
      } catch (metadataErr) {
        metadataSynced = false;
        console.error('Clerk metadata update failed during idempotent recovery:', metadataErr);
      }

      // 已处理订单返回数据库中的真实到期时间(而非重新计算)
      return {
        alreadyProcessed: true,
        tier,
        premiumUntil: userRow?.premium_until ?? premiumUntil,
        metadataSynced,
      };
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

  // 同步 Clerk Public Metadata。D1 已写入,这里是缓存同步:
  // 失败只记告警并返回 metadataSynced=false,不能 throw —— 否则用户看到 500
  // 反复重试,而重试如果被订单状态挡住就变成「付了钱没会员」。
  let metadataSynced = true;
  try {
    await updateClerkUserMetadata(userId, clerkSecretKey, {
      isPremium: true,
      premiumUntil: premiumUntil,
    });
  } catch (err) {
    metadataSynced = false;
    console.error('Clerk metadata update failed after D1 grant (non-fatal):', err);
  }

  return { alreadyProcessed: false, tier, premiumUntil, metadataSynced };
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
  // 与 capture 路由共用同一套格式校验：LIVE 的订单 ID 是 17 位大写字母数字
  // （无 `ORDER_` 前缀），早期只认 `ORDER_` 会让 webhook 补偿路径静默丢弃真实订单。
  if (!isValidPayPalOrderId(orderId)) return null;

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
