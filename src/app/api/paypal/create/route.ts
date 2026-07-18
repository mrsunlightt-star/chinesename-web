import { NextResponse } from 'next/server';
import { getPayPalConfig, getPayPalAccessToken } from '@/lib/paypal';
import { getD1Database } from '@/lib/cloudflare';

// H1 修复: PayPal 接口速率限制(防止耗尽商家 API 配额)
// 复用 generation_limits 表,用 paypal:{action}:{userId} 作为 ip key
// 10 分钟窗口内 create 最多 5 次,capture 最多 10 次
async function checkPayPalRateLimit(
  userId: string,
  action: 'create' | 'capture'
): Promise<boolean> {
  const db = await getD1Database();
  if (!db) return false; // fail-closed

  const windowKey = Math.floor(Date.now() / (10 * 60 * 1000)).toString();
  const ip = `paypal:${action}:${userId}`;
  const LIMIT = action === 'create' ? 5 : 10;

  try {
    const row = (await db
      .prepare(`SELECT count FROM generation_limits WHERE ip = ? AND date_key = ?`)
      .bind(ip, windowKey)
      .first()) as { count: number } | null;

    const currentCount = row?.count ?? 0;
    if (currentCount >= LIMIT) return false;

    await db
      .prepare(
        `INSERT INTO generation_limits (ip, date_key, count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip, date_key) DO UPDATE SET count = count + 1`
      )
      .bind(ip, windowKey)
      .run();

    return true;
  } catch (err) {
    console.error(`PayPal ${action} rate limit check failed:`, err);
    return false;
  }
}

export async function POST(request: Request) {
  try {
    // 1. 从 Middleware 注入的 headers 中提取已鉴权的 userId
    //    （绕过 @clerk/nextjs/server 的 auth() 函数，该函数在 Cloudflare Edge Runtime 中会因 fs 模块缺失而崩溃）
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // H1 修复: 速率限制(防止循环调用耗尽 PayPal API 配额)
    const allowed = await checkPayPalRateLimit(userId, 'create');
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // 2. 解析请求体
    const { tier } = await request.json() as { tier: 'day_pass' | 'monthly_premium' };
    if (tier !== 'day_pass' && tier !== 'monthly_premium') {
      return NextResponse.json({ error: 'Invalid tier selection' }, { status: 400 });
    }

    // 根据套餐设定金额
    const price = tier === 'day_pass' ? '1.99' : '4.99';
    const description = tier === 'day_pass' 
      ? 'ChineseName 24-Hour Day Pass' 
      : 'ChineseName Monthly Premium Membership';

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
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          amount: {
            currency_code: 'USD',
            value: price,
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

  } catch (error: any) {
    console.error('Error in /api/paypal/create:', error);
    return NextResponse.json({ error: 'Payment processing failed. Please try again.' }, { status: 500 });
  }
}
