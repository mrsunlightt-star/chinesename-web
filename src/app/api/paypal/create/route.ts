import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';

export const runtime = 'edge';

// 获取 PayPal 访问 Token
async function getPayPalAccessToken(clientId: string, clientSecret: string, apiUrl: string) {
  const authStr = btoa(`${clientId}:${clientSecret}`);
  const response = await fetch(`${apiUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${authStr}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to get PayPal access token: ${errorText}`);
  }

  const data = await response.json() as { access_token: string };
  return data.access_token;
}

export async function POST(request: Request) {
  try {
    // 1. 从 Middleware 注入的 headers 中提取已鉴权的 userId
    //    （绕过 @clerk/nextjs/server 的 auth() 函数，该函数在 Cloudflare Edge Runtime 中会因 fs 模块缺失而崩溃）
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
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

    // 3. 获取 Cloudflare 上下文中的环境变量
    let cfEnv: any = {};
    try {
      const context = getCloudflareContext();
      cfEnv = context.env || {};
    } catch (e) {
      console.warn('getCloudflareContext failed, falling back to process.env:', e);
    }

    // 优先从 cfEnv 读取，其次是 process.env 或 globalThis
    const rawClientId = cfEnv.NEXT_PUBLIC_PAYPAL_CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || (globalThis as any).NEXT_PUBLIC_PAYPAL_CLIENT_ID || '';
    const rawClientSecret = cfEnv.PAYPAL_CLIENT_SECRET || process.env.PAYPAL_CLIENT_SECRET || (globalThis as any).PAYPAL_CLIENT_SECRET || '';
    const clientId = rawClientId.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
    const clientSecret = rawClientSecret.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
    const apiUrl = (cfEnv.PAYPAL_API_URL || process.env.PAYPAL_API_URL || (globalThis as any).PAYPAL_API_URL || 'https://api-m.sandbox.paypal.com').trim();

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
        }],
      }),
    });

    if (!orderResponse.ok) {
      const errBody = await orderResponse.text();
      console.error('PayPal order creation failed:', errBody);
      return NextResponse.json({ error: `PayPal Order Creation Error: ${errBody}` }, { status: 500 });
    }

    const orderData = await orderResponse.json() as { id: string };
    return NextResponse.json({ id: orderData.id });

  } catch (error: any) {
    console.error('Error in /api/paypal/create:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
