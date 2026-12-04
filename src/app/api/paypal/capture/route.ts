import { NextResponse } from 'next/server';
import { getPayPalConfig, getPayPalAccessToken, isValidPayPalOrderId } from '@/lib/paypal';
import { checkPayPalRateLimit } from '@/lib/rate-limit';
import { grantPremiumForOrder, tierForPayment } from '@/lib/premium-grant';

export async function POST(request: Request) {
  try {
    // 1. 从 Middleware 注入的 headers 中提取已鉴权的 userId
    //    （绕过 @clerk/nextjs/server 的 auth() 函数，该函数在 Cloudflare Edge Runtime 中会因 fs 模块缺失而崩溃）
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 速率限制:宽松(20次/10分钟),允许 metadata 失败后的幂等重试
    const allowed = await checkPayPalRateLimit(userId, 'capture');
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // 2. 解析请求体中的 orderId
    const { orderId } = await request.json() as { orderId: string };
    if (!orderId) {
      return NextResponse.json({ error: 'Missing PayPal order ID' }, { status: 400 });
    }
    // 校验 orderId 格式：PayPal Orders v2 在 LIVE 返回 17 位大写字母数字
    // （`3GG254305T330884W`），旧版/v6 文档示例才带 `ORDER_` 前缀，两种都接受。
    // 只允许大写字母数字（可带前缀）仍然足以防止路径注入（如 `../` 改写 API 路径）。
    if (!isValidPayPalOrderId(orderId)) {
      return NextResponse.json({ error: 'Invalid order ID format' }, { status: 400 });
    }

    // 3. 从统一的 PayPal 模块中读取配置
    const { clientId, clientSecret, apiUrl } = getPayPalConfig();

    if (!clientId || !clientSecret) {
      console.error('PayPal Credentials missing in environment variables or invalid after sanitization');
      return NextResponse.json({ error: 'PayPal configuration error' }, { status: 500 });
    }

    // 4. 获取 Token
    const accessToken = await getPayPalAccessToken(clientId, clientSecret, apiUrl);

    // 5. 【安全关键】先 GET 订单校验归属与状态，再决定是否扣款
    //    防止攻击者用别人的 orderId 触发捕获造成资金损失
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
      return NextResponse.json({ error: 'Order not found or invalid.' }, { status: 400 });
    }

    const orderCheckData = await orderCheckResponse.json() as {
      status: string;
      purchase_units: Array<{
        custom_id?: string;
        amount?: { value: string; currency_code: string };
      }>;
    };

    // 校验订单状态必须为 APPROVED（未捕获）才可继续
    if (orderCheckData.status !== 'APPROVED') {
      return NextResponse.json({
        error: `Order status is ${orderCheckData.status}, cannot capture.`
      }, { status: 400 });
    }

    // 校验订单归属：custom_id（创建订单时写入的 userId）必须与当前鉴权用户匹配
    const orderCustomId = orderCheckData.purchase_units[0]?.custom_id;
    if (!orderCustomId || orderCustomId !== userId) {
      console.error(`Order ownership mismatch: order custom_id=${orderCustomId}, userId=${userId}`);
      return NextResponse.json({ error: 'Order does not belong to this user' }, { status: 403 });
    }

    // 预校验金额与币种（与 capture 后再次校验一致，纵深防御）
    const preAmountValue = orderCheckData.purchase_units[0]?.amount?.value || '';
    const preCurrency = orderCheckData.purchase_units[0]?.amount?.currency_code || '';
    const preTier = tierForPayment(preAmountValue, preCurrency);
    if (!preTier) {
      return NextResponse.json({ error: 'Invalid payment amount' }, { status: 400 });
    }

    // 6. 归属与金额均校验通过，发起捕获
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
      return NextResponse.json({ error: 'Payment processing failed. Please try again.' }, { status: 500 });
    }

    const captureData = await captureResponse.json() as {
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
      return NextResponse.json({
        error: `Payment status is ${captureData.status}, not COMPLETED`
      }, { status: 400 });
    }

    // 7. 捕获后再次校验归属与金额（防止 PayPal 端数据被篡改的纵深防御）
    const captureCustomId = captureData.purchase_units[0]?.custom_id;
    if (!captureCustomId || captureCustomId !== userId) {
      console.error(`Post-capture ownership mismatch: custom_id=${captureCustomId}, userId=${userId}`);
      return NextResponse.json({ error: 'Order does not belong to this user' }, { status: 403 });
    }

    const capture = captureData.purchase_units[0]?.payments?.captures?.[0];
    if (!capture) {
      return NextResponse.json({ error: 'No capture payment found' }, { status: 400 });
    }

    // 资金到账状态校验:订单 COMPLETED 但单笔捕获可能仍是 PENDING(如 eCheck 审核中),
    // 此时不应立即开通会员;待捕获完成时由 webhook(PAYMENT.CAPTURE.COMPLETED)补发
    if (capture.status !== 'COMPLETED') {
      console.warn(`Capture ${capture.id} status is ${capture.status}, premium not granted yet`);
      return NextResponse.json(
        { error: 'Payment is still processing. Membership will be activated once payment completes.' },
        { status: 400 }
      );
    }

    // 金额一致性校验:实际捕获金额必须与预检的订单金额完全一致
    const amountValue = capture.amount.value;
    if (amountValue !== preAmountValue) {
      console.error(`Amount mismatch: order=${preAmountValue}, captured=${amountValue}`);
      return NextResponse.json({ error: 'Invalid payment amount' }, { status: 400 });
    }

    // 严格校验支付金额与币种(仅接受 $1.99 Day Pass / $4.99 Monthly)
    const tier = tierForPayment(amountValue, capture.amount.currency_code);
    if (!tier) {
      return NextResponse.json({ error: 'Invalid payment amount' }, { status: 400 });
    }

    // 8. 授予会员权益(D1 orders 幂等锁 + users 表 + Clerk metadata 同步)
    //    与 webhook 路径共享同一套幂等授权逻辑
    const grant = await grantPremiumForOrder(orderId, userId, tier);

    if (grant.alreadyProcessed) {
      return NextResponse.json({
        success: true,
        tier: grant.tier,
        premiumUntil: grant.premiumUntil,
        message: 'Order already processed (idempotent)'
      });
    }

    return NextResponse.json({
      success: true,
      tier: grant.tier,
      premiumUntil: grant.premiumUntil
    });

  } catch (error) {
    console.error('Error in /api/paypal/capture:', error);
    return NextResponse.json({ error: 'Payment processing failed. Please try again.' }, { status: 500 });
  }
}
