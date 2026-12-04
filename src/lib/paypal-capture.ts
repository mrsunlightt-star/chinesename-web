import { getPayPalConfig, getPayPalAccessToken } from '@/lib/paypal';
import { grantPremiumForOrder, tierForPayment } from '@/lib/premium-grant';
import type { PremiumTier } from '@/lib/pricing';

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
  premiumUntil: number;
  alreadyProcessed: boolean;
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
  });

  if (!orderCheckResponse.ok) {
    const errBody = await orderCheckResponse.text();
    console.error('PayPal order pre-check failed:', errBody);
    return { ok: false, status: 400, error: 'Order not found or invalid.' };
  }

  const orderCheckData = (await orderCheckResponse.json()) as {
    status: string;
    purchase_units: Array<{
      custom_id?: string;
      amount?: { value: string; currency_code: string };
    }>;
  };

  if (orderCheckData.status !== 'APPROVED') {
    return {
      ok: false,
      status: 400,
      error: `Order status is ${orderCheckData.status}, cannot capture.`,
    };
  }

  const orderCustomId = orderCheckData.purchase_units[0]?.custom_id;
  if (!orderCustomId || orderCustomId !== userId) {
    console.error(`Order ownership mismatch: order custom_id=${orderCustomId}, userId=${userId}`);
    return { ok: false, status: 403, error: 'Order does not belong to this user' };
  }

  const preAmountValue = orderCheckData.purchase_units[0]?.amount?.value || '';
  const preCurrency = orderCheckData.purchase_units[0]?.amount?.currency_code || '';
  const preTier = tierForPayment(preAmountValue, preCurrency);
  if (!preTier) {
    return { ok: false, status: 400, error: 'Invalid payment amount' };
  }

  // ── 第二步：发起捕获 ────────────────────────────────────────────
  const captureResponse = await fetch(`${apiUrl}/v2/checkout/orders/${orderId}/capture`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!captureResponse.ok) {
    const errBody = await captureResponse.text();
    console.error('PayPal order capture failed:', errBody);
    return { ok: false, status: 500, error: 'Payment processing failed. Please try again.' };
  }

  const captureData = (await captureResponse.json()) as {
    status: string;
    purchase_units: Array<{
      custom_id?: string;
      payments?: {
        captures?: Array<{
          id: string;
          status: string;
          amount: { value: string; currency_code: string };
        }>;
      };
    }>;
  };

  if (captureData.status !== 'COMPLETED') {
    return {
      ok: false,
      status: 400,
      error: `Payment status is ${captureData.status}, not COMPLETED`,
    };
  }

  // ── 第三步：捕获后再校验一次归属（纵深防御）─────────────────────
  const captureCustomId = captureData.purchase_units[0]?.custom_id;
  if (!captureCustomId || captureCustomId !== userId) {
    console.error(`Post-capture ownership mismatch: custom_id=${captureCustomId}, userId=${userId}`);
    return { ok: false, status: 403, error: 'Order does not belong to this user' };
  }

  const capture = captureData.purchase_units[0]?.payments?.captures?.[0];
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
  if (amountValue !== preAmountValue) {
    console.error(`Amount mismatch: order=${preAmountValue}, captured=${amountValue}`);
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
  };
}
