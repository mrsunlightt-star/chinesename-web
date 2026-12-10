import { NextResponse } from 'next/server';
import { getEnv } from '@/lib/env';
import { getPayPalAccessToken, getPayPalConfig } from '@/lib/paypal';
import { amountToCents } from '@/lib/pricing';
import {
  fetchCapturedOrderSummary,
  grantPremiumForOrder,
  revokePremiumForRefund,
  RetryablePayPalError,
} from '@/lib/premium-grant';

/**
 * PayPal Webhook 端点 —— 支付完成后的补偿路径。
 *
 * 解决的问题:用户在 PayPal 页面完成付款后,若浏览器关闭/网络中断导致
 * 前端未能调用 /api/paypal/capture,会出现"已扣款但未开通会员"。
 * 本端点接收 PAYMENT.CAPTURE.COMPLETED 事件,校验签名后补发权益,
 * 与 capture 路径共享同一套幂等授权逻辑(grantPremiumForOrder),
 * 两条路径谁先到都能安全完成,重复到达不会重复授予。
 *
 * 安全设计:
 * - 不走 Clerk 鉴权(由 PayPal 服务器调用),middleware 已豁免本路径;
 * - 每个事件必须通过 PayPal verify-webhook-signature API 验签(fail-closed);
 * - PAYPAL_WEBHOOK_ID 未配置时拒绝所有事件(503),PayPal 会自动重试。
 */

interface PayPalWebhookEvent {
  id: string;
  event_type: string;
  resource?: {
    id?: string;
    amount?: {
      value?: string;
      currency_code?: string;
    };
    supplementary_data?: {
      related_ids?: {
        order_id?: string;
      };
    };
  };
}

/**
 * 通过 PayPal 官方 API 校验 webhook 签名。
 * 校验材料:PayPal 注入的传输头 + webhook ID + 原始事件体。
 */
async function verifyWebhookSignature(
  request: Request,
  event: PayPalWebhookEvent,
  apiUrl: string,
  accessToken: string,
  webhookId: string
): Promise<boolean> {
  const headers = request.headers;
  const res = await fetch(`${apiUrl}/v1/notifications/verify-webhook-signature`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      auth_algo: headers.get('PAYPAL-AUTH-ALGO'),
      cert_url: headers.get('PAYPAL-CERT-URL'),
      transmission_id: headers.get('PAYPAL-TRANSMISSION-ID'),
      transmission_sig: headers.get('PAYPAL-TRANSMISSION-SIG'),
      transmission_time: headers.get('PAYPAL-TRANSMISSION-TIME'),
      webhook_id: webhookId,
      webhook_event: event,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    console.error(`Webhook signature verification API returned ${res.status}`);
    return false;
  }

  const data = await res.json() as { verification_status?: string };
  return data.verification_status === 'SUCCESS';
}

export async function POST(request: Request) {
  // fail-closed: webhook ID 未配置时拒绝处理,避免未验签事件被信任
  const webhookId = getEnv('PAYPAL_WEBHOOK_ID');
  if (!webhookId) {
    console.error('PAYPAL_WEBHOOK_ID is not configured; webhook rejected (fail-closed)');
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  }

  const rawBody = await request.text();
  let event: PayPalWebhookEvent;
  try {
    event = JSON.parse(rawBody) as PayPalWebhookEvent;
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  // 签名校验(fail-closed):伪造/被篡改的事件一律拒绝
  try {
    const { clientId, clientSecret, apiUrl } = getPayPalConfig();
    if (!clientId || !clientSecret) {
      console.error('PayPal credentials missing; cannot verify webhook');
      return NextResponse.json({ error: 'PayPal configuration error' }, { status: 500 });
    }

    const accessToken = await getPayPalAccessToken(clientId, clientSecret, apiUrl);
    const verified = await verifyWebhookSignature(request, event, apiUrl, accessToken, webhookId);
    if (!verified) {
      console.warn(`PayPal webhook signature verification failed: ${event.event_type} (${event.id})`);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }
  } catch (err) {
    console.error('Webhook signature check error:', err);
    // 瞬时故障(网络/Token)返回 500,PayPal 会按策略重试
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }

  // ── 退款 / 撤销：收回对应订单的会员时长 ──────────────────────────
  // 不处理的话，用户付 $4.99 买 30 天、在 PayPal 退款后仍能继续用会员，
  // 属于明确的收入泄漏。
  if (
    event.event_type === 'PAYMENT.CAPTURE.REFUNDED' ||
    event.event_type === 'PAYMENT.CAPTURE.REVERSED'
  ) {
    const refundOrderId = event.resource?.supplementary_data?.related_ids?.order_id;
    if (!refundOrderId) {
      console.warn(`Refund event ${event.id} has no order_id; skipped`);
      return NextResponse.json({ received: true });
    }

    try {
      // 全额退款才撤权益；部分退款只记录（revokePremiumForRefund 内部判断）
      const refundCents = amountToCents(event.resource?.amount?.value);
      const refund = await revokePremiumForRefund(refundOrderId, refundCents);
      console.log(
        `Webhook refund processed: order=${refundOrderId} event=${event.event_type} reason=${refund.reason} premiumUntil=${refund.premiumUntil ?? 'null'}`
      );

      if (
        !refund.ok &&
        (refund.reason === 'db_unavailable' || refund.reason === 'order_not_found')
      ) {
        // 退款事件可能比同步 capture / COMPLETED 事件先到：订单行还没写入。
        // 返回 500 让 PayPal 重投，等 grant 落库后再撤销；否则退款会被永久丢掉。
        return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
      }

      if (refund.ok && refund.metadataSynced === false) {
        // D1 已撤销，但 Clerk 缓存没写上。重投会走 already_refunded 分支
        // 再补一次 metadata，避免用户界面继续显示会员。
        return NextResponse.json({ error: 'Metadata sync failed' }, { status: 500 });
      }

      return NextResponse.json({ received: true });
    } catch (err) {
      console.error(`Webhook refund processing failed for order ${refundOrderId}:`, err);
      // D1 瞬时故障：让 PayPal 重投，撤销必须最终生效
      return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
    }
  }

  // 只处理捕获完成事件,其余事件确认收到即可(让 PayPal 停止重试)
  if (event.event_type !== 'PAYMENT.CAPTURE.COMPLETED') {
    return NextResponse.json({ received: true });
  }

  const orderId = event.resource?.supplementary_data?.related_ids?.order_id;
  if (!orderId) {
    console.warn(`PAYMENT.CAPTURE.COMPLETED event ${event.id} has no order_id; skipped`);
    return NextResponse.json({ received: true });
  }

  try {
    // 从 PayPal 拉取订单做完整校验(状态/金额/币种/归属),不信任 webhook 载荷
    const summary = await fetchCapturedOrderSummary(orderId);
    if (!summary) {
      // 订单不存在或永久校验不通过:确认收到避免无限重试,日志留痕供人工对账
      console.warn(`Webhook order validation failed for ${orderId} (event ${event.id})`);
      return NextResponse.json({ received: true });
    }

    const result = await grantPremiumForOrder(summary.orderId, summary.userId, summary.tier);
    console.log(
      `Webhook granted premium: order=${orderId} user=${summary.userId} tier=${summary.tier} alreadyProcessed=${result.alreadyProcessed}`
    );
    return NextResponse.json({ received: true });
  } catch (err) {
    if (err instanceof RetryablePayPalError) {
      // 订单尚未 COMPLETED / PayPal 5xx：必须 500，让 PayPal 按退避策略重投。
      // 返回 200 会把这次补偿永久丢掉。
      console.warn(`Webhook retryable failure for order ${orderId}:`, err.message);
    } else {
      console.error(`Webhook premium grant failed for order ${orderId}:`, err);
    }
    // 授权未完成,返回 500 让 PayPal 重新投递(权益授予必须最终成功)
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
  }
}
