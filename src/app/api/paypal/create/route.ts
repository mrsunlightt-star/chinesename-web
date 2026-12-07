import { NextResponse } from 'next/server';
import { getPayPalConfig, getPayPalAccessToken } from '@/lib/paypal';
import { checkPayPalRateLimit } from '@/lib/rate-limit';
import { PRICING, isPremiumTier } from '@/lib/pricing';

export async function POST(request: Request) {
  try {
    // 1. 从 Middleware 注入的 headers 中提取已鉴权的 userId
    //    （绕过 @clerk/nextjs/server 的 auth() 函数，该函数在 Cloudflare Edge Runtime 中会因 fs 模块缺失而崩溃）
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 速率限制(防止循环调用耗尽 PayPal 商家 API 配额),D1 不可用时 fail-closed
    const allowed = await checkPayPalRateLimit(userId, 'create');
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // 2. 解析请求体
    let payload: { tier?: unknown };
    try {
      payload = await request.json() as { tier?: unknown };
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    if (!isPremiumTier(payload.tier)) {
      return NextResponse.json({ error: 'Invalid tier selection' }, { status: 400 });
    }

    // 金额/币种/描述只从 PRICING 取，客户端无法影响价格
    const { amount, currency, description } = PRICING[payload.tier];

    // 3. 从统一的 PayPal 模块中读取配置
    const { clientId, clientSecret, apiUrl } = getPayPalConfig();

    if (!clientId || !clientSecret) {
      console.error('PayPal Credentials missing in environment variables or invalid after sanitization');
      return NextResponse.json({ error: 'PayPal configuration error' }, { status: 500 });
    }

    // 4. 获取 Token 并请求 PayPal 订单
    const accessToken = await getPayPalAccessToken(clientId, clientSecret, apiUrl);
    const orderResponse = await fetch(`${apiUrl}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        // 与 checkout 同款幂等键：PayPal 会把同一分钟内的重复建单折叠成一张
        'PayPal-Request-Id': `create-${userId}-${payload.tier}-${Math.floor(Date.now() / 60_000)}`,
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          amount: {
            currency_code: currency,
            value: amount,
          },
          description: description,
          custom_id: userId,
        }],
      }),
    });

    if (!orderResponse.ok) {
      const errBody = await orderResponse.text();
      console.error('PayPal order creation failed:', errBody);
      return NextResponse.json({ error: 'Payment processing failed. Please try again.' }, { status: 500 });
    }

    const orderData = await orderResponse.json() as { id: string };
    return NextResponse.json({ id: orderData.id });

  } catch (error) {
    console.error('Error in /api/paypal/create:', error);
    return NextResponse.json({ error: 'Payment processing failed. Please try again.' }, { status: 500 });
  }
}
