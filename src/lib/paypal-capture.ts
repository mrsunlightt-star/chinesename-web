import { getPayPalConfig, getPayPalAccessToken } from '@/lib/paypal';
import { grantPremiumForOrder, tierForPayment } from '@/lib/premium-grant';
import { amountToCents, type PremiumTier } from '@/lib/pricing';

/**
 * 捕获 PayPal 订单并授予会员权益 —— 唯一实现。
 *
 * 为什么抽出来：现在有两条入口都要做同一件事
 *   1. `/api/paypal/capture`  —— SDK 弹窗审批完，前端 XHR 回来调
 *   2. `/api/paypal/return`   —— 直跳式收银台审批完，PayPal 302 回来
 * 两处各写一遍那 7 步校验（格式 → GET 订单 → APPROVED → custom_id 归属
 * → 金额预校验 → capture → COMPLETED/PENDING → 金额一致性 → 授权），
 * 迟早会有一处漏掉某步校验，那就是资金损失。
 *
 * 因此所有校验只写在这一个地方，两条入口只是「拿 orderId + userId」的方式不同。
 *
 * 安全约束（改动时不要动）：orderId 的归属校验（`custom_id === userId`）
 * 必须在 capture 之前做，捕获之后再做一次。少了前者，攻击者拿别人的
 * orderId 就能触发扣款；少了后者，PayPal 端数据被改写时无法发现。
 */

export interface CaptureSuccess {
  ok: true;
  tier: PremiumTier;
  /** 秒级到期时间；null 表示永久有效 */
  premiumUntil: number | null;
  alreadyProcessed: boolean;
  /**
   * Clerk Public Metadata 是否已同步。false 时 D1 已是会员，
   * 调用方可以重试同一个 orderId（订单已是 COMPLETED，会走幂等分支补写）。
   */
  metadataSynced: boolean;
}

interface CaptureInfo {
  id: string;
  status: string;
  amount: { value: string; currency_code: string };
}

interface OrderShape {
  status: string;
  purchase_units: Array<{
    custom_id?: string;
    amount?: { value: string; currency_code: string };
    payments?: { captures?: CaptureInfo[] };
  }>;
}

export interface CaptureFailure {
  ok: false;
  /** 建议返回给客户端的 HTTP 状态码 */
  status: number;
  error: string;
}

export type CaptureOutcome = CaptureSuccess | CaptureFailure;

export async function captureOrderAndGrant(
  orderId: string,
  userId: string
): Promise<CaptureOutcome> {
  const { clientId, clientSecret, apiUrl } = getPayPalConfig();
  if (!clientId || !clientSecret) {
    console.error('PayPal Credentials missing in environment variables or invalid after sanitization');
    return { ok: false, status: 500, error: 'PayPal configuration error' };
  }

  const accessToken = await getPayPalAccessToken(clientId, clientSecret, apiUrl);

  // ── 第一步：先 GET 订单校验归属与状态，再决定是否扣款 ──────────────
  const orderCheckResponse = await fetch(`${apiUrl}/v2/checkout/orders/${orderId}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(10_000),
  });

  if (!orderCheckResponse.ok) {
    const errBody = await orderCheckResponse.text();
    console.error('PayPal order pre-check failed:', errBody);
    return { ok: false, status: 400, error: 'Order not found or invalid.' };
  }

  const orderCheckData = (await orderCheckResponse.json()) as OrderShape;

  // ── 归属校验必须发生在任何扣款/授权动作之前 ──────────────────────
  const orderCustomId = orderCheckData.purchase_units[0]?.custom_id;
  if (!orderCustomId || orderCustomId !== userId) {
    console.error(`Order ownership mismatch: order custom_id=${orderCustomId}, userId=${userId}`);
    return { ok: false, status: 403, error: 'Order does not belong to this user' };
  }

  const preAmountValue = orderCheckData.purchase_units[0]?.amount?.value || '';
  const preCurrency = orderCheckData.purchase_units[0]?.amount?.currency_code || '';
  const preAmountCents = amountToCents(preAmountValue);
  if (preAmountCents === null || !tierForPayment(preAmountValue, preCurrency)) {
    return { ok: false, status: 400, error: 'Invalid payment amount' };
  }

  // ── 第二步：捕获，或复用上一轮已完成的捕获 ──────────────────────
  //
  // APPROVED  → 还没扣款，正常发起 capture
  // COMPLETED → PayPal 侧已扣款，上一轮只是后续步骤（写 D1 / 写 Clerk）失败。
  //             直接复用订单里的 capture 记录进入幂等授权；若这里返回 400，
  //             用户的重试永远到不了 premium-grant 的恢复分支 —— 付了钱没会员。
  // 其它状态  → CREATED / VOIDED / PAYER_ACTION_REQUIRED，确实不能处理
  let orderData: OrderShape;
  if (orderCheckData.status === 'COMPLETED') {
    orderData = orderCheckData;
  } else if (orderCheckData.status === 'APPROVED') {
    const captureResponse = await fetch(`${apiUrl}/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(15_000),
    });

    if (!captureResponse.ok) {
      const errBody = await captureResponse.text();
      console.error('PayPal order capture failed:', errBody);
      return { ok: false, status: 500, error: 'Payment processing failed. Please try again.' };
    }

    // POST /capture 的响应体**不保证**回显 purchase_units[0].custom_id。
    // 沙箱实测（2026-12-08，order 0G562808GK1240406）：捕获成功、钱已扣，
    // 但响应里 custom_id 是 undefined，只回 {id, status, payments}。
    // 用它做归属校验会把刚付完款的用户判成 403 wrong_account ——
    // 用户看到「账号不对」，其实钱已经扣了；只有手动重试才进得去
    // 下面的 COMPLETED 分支（GET 的响应是完整的）。
    //
    // 所以捕获后**重新 GET 一次**，以 GET 结果为唯一事实来源。
    const canonicalResponse = await fetch(`${apiUrl}/v2/checkout/orders/${orderId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(10_000),
    });

    if (!canonicalResponse.ok) {
      // 钱已经扣了、却读不到订单。绝不能返回 403（那会把用户指向
      // 「账号不对」这条错路），也不能在这里直接授权（绕过了归属校验）。
      // 返回 5xx：调用方重试时订单已是 COMPLETED，会走上面的分支成功授权；
      // 即使不重试，webhook 的补偿路径也拿得到完整订单。
      const errBody = await canonicalResponse.text();
      console.error('Post-capture order re-read failed:', errBody);
      return {
        ok: false,
        status: 500,
        error: 'Payment received but could not be confirmed. Please refresh in a moment.',
      };
    }

    orderData = (await canonicalResponse.json()) as OrderShape;
  } else {
    return {
      ok: false,
      status: 400,
      error: `Order status is ${orderCheckData.status}, cannot capture.`,
    };
  }

  if (orderData.status !== 'COMPLETED') {
    return {
      ok: false,
      status: 400,
      error: `Payment status is ${orderData.status}, not COMPLETED`,
    };
  }

  // ── 第三步：捕获后再校验一次归属（纵深防御）─────────────────────
  const captureCustomId = orderData.purchase_units[0]?.custom_id;
  if (!captureCustomId || captureCustomId !== userId) {
    console.error(`Post-capture ownership mismatch: custom_id=${captureCustomId}, userId=${userId}`);
    return { ok: false, status: 403, error: 'Order does not belong to this user' };
  }

  const capture = orderData.purchase_units[0]?.payments?.captures?.[0];
  if (!capture) {
    return { ok: false, status: 400, error: 'No capture payment found' };
  }

  // 订单 COMPLETED 但单笔捕获可能仍是 PENDING（如 eCheck 审核中），
  // 此时不应立即开通会员；待捕获完成时由 webhook 补发。
  if (capture.status !== 'COMPLETED') {
    console.warn(`Capture ${capture.id} status is ${capture.status}, premium not granted yet`);
    return {
      ok: false,
      status: 400,
      error: 'Payment is still processing. Membership will be activated once payment completes.',
    };
  }

  const amountValue = capture.amount.value;
  const capturedCents = amountToCents(amountValue);
  // 按整数分比较，而不是按字符串：PayPal 可能返回 "1.99" / "1.990"。
  // 同时校验币种，避免跨币种的同数值被误认为一致。
  if (
    capturedCents === null ||
    capturedCents !== preAmountCents ||
    capture.amount.currency_code !== preCurrency
  ) {
    console.error(
      `Amount mismatch: order=${preAmountValue} ${preCurrency}, captured=${amountValue} ${capture.amount.currency_code}`
    );
    return { ok: false, status: 400, error: 'Invalid payment amount' };
  }

  const tier = tierForPayment(amountValue, capture.amount.currency_code);
  if (!tier) {
    return { ok: false, status: 400, error: 'Invalid payment amount' };
  }

  // ── 第四步：授予权益（D1 orders 幂等锁 + Clerk metadata 同步）──
  const grant = await grantPremiumForOrder(orderId, userId, tier);

  return {
    ok: true,
    tier: grant.tier,
    premiumUntil: grant.premiumUntil,
    alreadyProcessed: grant.alreadyProcessed,
    metadataSynced: grant.metadataSynced,
  };
}
