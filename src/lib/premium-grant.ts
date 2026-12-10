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
  /**
   * 权益到期时间（秒）。null 表示永久有效——当前发放路径不会产生，
   * 但 D1 里可能由人工/历史数据产生，保留这个语义避免把它降级成有限时间。
   */
  premiumUntil: number | null;
  /**
   * Clerk Public Metadata 是否已同步。false 表示 D1 已是会员、
   * 只是前端读的缓存没写上；调用方可以重试同一个订单来补写。
   */
  metadataSynced: boolean;
}

/**
 * PayPal 侧「暂时还没就绪」的错误。
 *
 * webhook 必须把它和「永久校验失败」分开：前者返回 500 让 PayPal 重投，
 * 后者返回 200 停止重投。把 5xx / 429 / 订单状态延迟都当成功吞掉，
 * 补偿路径就失效了。
 */
export class RetryablePayPalError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RetryablePayPalError';
  }
}

function isUniqueViolation(err: unknown): boolean {
  return (
    err instanceof Error &&
    (err.message.includes('UNIQUE') || err.message.includes('constraint'))
  );
}

/**
 * 授予会员权益(D1 orders 幂等锁 + users 表 + Clerk metadata 同步)。
 *
 * 幂等语义:
 * - orders 与 users 的写入放在同一个 D1 batch 里（单事务）。订单主键冲突
 *   会整批回滚，不会留下「订单已记、权益没发」的中间态。
 * - users.premium_until 用一条原子 SQL 叠加：以「当前时间」和「已有到期
 *   时间」的较大者为基准再加本单时长。两笔并发订单不会互相覆盖。
 * - 恢复路径只修复「订单存在但用户行缺失」的历史异常；用户行存在时绝不
 *   重复发放，避免旧订单被反复兑换、或把已撤销的权益又加回去。
 *
 * Clerk metadata 只是缓存：写失败不 throw，D1 才是权威记录。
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

  const clerkSecretKey = getClerkSecretKey();
  // 邮箱只用于对账；Clerk 网络异常时降级为占位符，绝不能阻断 D1 发放。
  const email = await getClerkUserEmail(userId, clerkSecretKey);
  // 金额与币种只从 PRICING 取；orders 同时写整数分，账务不受浮点误差影响
  const { amount, amountCents, currency, durationSeconds } = PRICING[tier];

  const insertOrder = db
    .prepare(
      `INSERT INTO orders (id, user_id, amount, amount_cents, currency, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'COMPLETED', strftime('%s', 'now'), strftime('%s', 'now'))`
    )
    .bind(orderId, userId, amount, amountCents, currency);

  // 原子叠加。ON CONFLICT 的 DO UPDATE 里，未加 excluded. 前缀的
  // premium_until / is_premium 指向旧行。
  // 「旧行是永久会员(NULL)」时保持 NULL，不因一次新的小额购买把它降级。
  const upsertUser = db
    .prepare(
      `INSERT INTO users (id, email, is_premium, premium_until, created_at)
       VALUES (?, ?, 1, CAST(strftime('%s', 'now') AS INTEGER) + ?, strftime('%s', 'now'))
       ON CONFLICT(id) DO UPDATE SET
         is_premium = 1,
         premium_until = CASE
           WHEN is_premium = 1 AND premium_until IS NULL THEN NULL
           ELSE MAX(
             COALESCE(premium_until, 0),
             CAST(strftime('%s', 'now') AS INTEGER)
           ) + ?
         END`
    )
    .bind(userId, email, durationSeconds, durationSeconds);

  let alreadyProcessed = false;

  try {
    // D1 batch 是单事务：任一语句失败，整批回滚。
    await db.batch([insertOrder, upsertUser]);
  } catch (err) {
    // 唯一冲突只可能来自 orders 主键（users 走的是 ON CONFLICT）。
    if (!isUniqueViolation(err)) {
      throw err;
    }

    // 先确认订单真的存在。若 unique 错误来自其他语句导致的整批回滚，
    // 这里读不到订单，就不能把异常吞掉——否则这张订单会丢。
    const order = await db
      .prepare(`SELECT user_id, created_at FROM orders WHERE id = ?`)
      .bind(orderId)
      .first<{ user_id: string; created_at: number }>();

    if (!order) {
      throw err;
    }
    if (order.user_id !== userId) {
      throw new Error(`Order ${orderId} belongs to a different user`);
    }

    alreadyProcessed = true;

    const user = await db
      .prepare(`SELECT is_premium, premium_until FROM users WHERE id = ?`)
      .bind(userId)
      .first<{ is_premium: number; premium_until: number | null }>();

    if (!user) {
      // 历史异常：订单在，但用户行不存在。
      // 按订单创建时间补建，而不是按 now——否则一张旧订单会被反复兑换成
      // 一段全新的会员时长。
      const baseCreatedAt =
        typeof order.created_at === 'number'
          ? order.created_at
          : Math.floor(Date.now() / 1000);

      await db
        .prepare(
          `INSERT INTO users (id, email, is_premium, premium_until, created_at)
           VALUES (?, ?, 1, ?, strftime('%s', 'now'))`
        )
        .bind(userId, email, baseCreatedAt + durationSeconds)
        .run();
    }
    // user 存在：可能是已处理、已过期或已撤销。一律不再重复发放。
  }

  // 以 D1 的最终值为准写 Clerk 缓存。不要用请求里算出的旧值：并发订单
  // 下，另一个请求可能已经写入了更大的到期时间。
  const finalUser = await db
    .prepare(`SELECT is_premium, premium_until FROM users WHERE id = ?`)
    .bind(userId)
    .first<{ is_premium: number; premium_until: number | null }>();

  const finalPremiumUntil = finalUser?.premium_until ?? null;

  // 只有 D1 明确是会员时才回写。若用户行被撤销（is_premium=0），
  // 这里不能把 metadata 又改回会员。
  let metadataSynced = true;
  if (finalUser?.is_premium === 1) {
    try {
      await updateClerkUserMetadata(userId, clerkSecretKey, {
        isPremium: true,
        // null = 永久；Clerk 里删除 premiumUntil 键，前端按永久处理
        premiumUntil: finalPremiumUntil,
      });
    } catch (metadataErr) {
      metadataSynced = false;
      console.error(
        alreadyProcessed
          ? 'Clerk metadata update failed during idempotent recovery:'
          : 'Clerk metadata update failed after D1 grant (non-fatal):',
        metadataErr
      );
    }
  }

  return { alreadyProcessed, tier, premiumUntil: finalPremiumUntil, metadataSynced };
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
 * custom_id 为合法 Clerk userId。永久不合法返回 null；PayPal 侧暂时
 * 没就绪/接口抖动抛 RetryablePayPalError，让 webhook 返回 500 重投。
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
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    // 404 可能是 PayPal 的最终一致性延迟；429/5xx 是瞬时故障。
    // 这些都应该让 PayPal 重投，而不是 200 确认后永远丢掉事件。
    if (res.status === 404 || res.status === 408 || res.status === 425 || res.status === 429 || res.status >= 500) {
      throw new RetryablePayPalError(`PayPal order GET returned ${res.status}`);
    }
    return null;
  }

  const order = await res.json() as {
    status: string;
    purchase_units: Array<{
      custom_id?: string;
      amount?: { value: string; currency_code: string };
    }>;
  };

  if (order.status !== 'COMPLETED') {
    // 捕获完成事件可能比订单状态先到；给 PayPal 重投，等它变成 COMPLETED。
    // VOIDED 等终态则视为永久失败，返回 200 停止重投。
    if (['CREATED', 'APPROVED', 'SAVED', 'PAYER_ACTION_REQUIRED'].includes(order.status)) {
      throw new RetryablePayPalError(`Order ${orderId} is ${order.status}, not COMPLETED yet`);
    }
    return null;
  }

  const unit = order.purchase_units?.[0];
  const userId = unit?.custom_id;
  // custom_id 创建订单时写入的是 Clerk userId,校验格式防止异常数据进入授权流程
  if (!userId || !/^user_[A-Za-z0-9]+$/.test(userId)) return null;

  const tier = tierForPayment(unit?.amount?.value ?? '', unit?.amount?.currency_code ?? '');
  if (!tier) return null;

  return { orderId, userId, tier };
}

export interface RefundResult {
  ok: boolean;
  /** 幂等/部分退款/订单不存在等，供 webhook 日志使用 */
  reason: 'refunded' | 'already_refunded' | 'partial_refund_ignored' | 'order_not_found' | 'unknown_tier' | 'db_unavailable';
  premiumUntil?: number | null;
  /** D1 撤销成功但 Clerk 缓存未同步；webhook 返回 500 让 PayPal 重投补写 */
  metadataSynced?: boolean;
}

/**
 * 处理 PayPal 的全额退款/撤销：订单标记 REFUNDED，并从用户到期时间里
 * 扣回这张订单对应的时长。
 *
 * - 幂等：同一订单重复退款只处理一次；
 * - 部分退款只记录、不撤权益（退款金额 < 订单金额）；
 * - 扣回后如果已到期，is_premium 置 0；
 * - 不删除 orders 行，财务对账仍然需要它。
 */
export async function revokePremiumForRefund(
  orderId: string,
  refundAmountCents: number | null
): Promise<RefundResult> {
  const db = await getD1Database();
  if (!db) return { ok: false, reason: 'db_unavailable' };

  const syncRefundMetadata = async (
    uid: string
  ): Promise<{ premiumUntil: number | null; metadataSynced: boolean }> => {
    const user = await db
      .prepare(`SELECT is_premium, premium_until FROM users WHERE id = ?`)
      .bind(uid)
      .first<{ is_premium: number; premium_until: number | null }>();

    let metadataSynced = true;
    try {
      await updateClerkUserMetadata(uid, getClerkSecretKey(), {
        isPremium: user?.is_premium === 1,
        premiumUntil: user?.premium_until ?? null,
      });
    } catch (err) {
      // Clerk 用户已被注销（404）时没有缓存可写，视为已同步，
      // 避免退款 webhook 对已删除账号无限重投。其余错误交给重投。
      if (err instanceof Error && err.message.includes('404')) {
        metadataSynced = true;
      } else {
        metadataSynced = false;
        console.warn('Clerk metadata update after refund failed (non-fatal):', err);
      }
    }

    return { premiumUntil: user?.premium_until ?? null, metadataSynced };
  };

  const order = await db
    .prepare(`SELECT user_id, amount_cents, status FROM orders WHERE id = ?`)
    .bind(orderId)
    .first<{ user_id: string; amount_cents: number | null; status: string }>();

  if (!order) return { ok: false, reason: 'order_not_found' };
  if (order.status === 'REFUNDED') {
    // 重复投递：D1 已处理，只需要补写可能失败的 Clerk 缓存。
    const sync = await syncRefundMetadata(order.user_id);
    return { ok: true, reason: 'already_refunded', ...sync };
  }

  // 只有全额退款才撤权益。部分退款只记录（这里返回成功，但不改 users）。
  if (
    typeof refundAmountCents === 'number' &&
    typeof order.amount_cents === 'number' &&
    refundAmountCents < order.amount_cents
  ) {
    return { ok: true, reason: 'partial_refund_ignored' };
  }

  const tier: PremiumTier | null =
    order.amount_cents === PRICING.day_pass.amountCents
      ? 'day_pass'
      : order.amount_cents === PRICING.monthly_premium.amountCents
        ? 'monthly_premium'
        : null;

  if (!tier) return { ok: false, reason: 'unknown_tier' };

  const duration = PRICING[tier].durationSeconds;

  // 订单状态与用户权益必须在同一个事务里：如果先标记 REFUNDED、后写 users
  // 失败，重试会走 already_refunded 分支，用户的会员就永远撤不掉。
  const markRefunded = db
    .prepare(`UPDATE orders SET status = 'REFUNDED', updated_at = strftime('%s', 'now') WHERE id = ?`)
    .bind(orderId);

  // 永久会员（premium_until IS NULL）不因为退一张小额订单而被降级。
  // 其余情况：从剩余时长里扣掉本单时长，最少夹到当下。
  const reduceUntil = db
    .prepare(
      `UPDATE users
       SET premium_until = CASE
         WHEN is_premium = 1 AND premium_until IS NULL THEN NULL
         ELSE MAX(
           CAST(strftime('%s', 'now') AS INTEGER),
           COALESCE(premium_until, CAST(strftime('%s', 'now') AS INTEGER)) - ?
         )
       END
       WHERE id = ?`
    )
    .bind(duration, order.user_id);

  const recomputePremiumFlag = db
    .prepare(
      `UPDATE users
       SET is_premium = CASE
         -- 永久会员（旧行 is_premium=1 且 premium_until IS NULL）不降级
         WHEN is_premium = 1 AND premium_until IS NULL THEN 1
         WHEN premium_until IS NOT NULL AND premium_until > CAST(strftime('%s', 'now') AS INTEGER) THEN 1
         ELSE 0
       END
       WHERE id = ?`
    )
    .bind(order.user_id);

  await db.batch([markRefunded, reduceUntil, recomputePremiumFlag]);

  const sync = await syncRefundMetadata(order.user_id);
  return { ok: true, reason: 'refunded', ...sync };
}
