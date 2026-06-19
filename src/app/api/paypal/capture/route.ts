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

// 使用 Clerk Backend REST API 获取用户信息（绕过 createClerkClient 在 Edge Runtime 的兼容性问题）
async function getClerkUserEmail(userId: string, secretKey: string): Promise<string> {
  const res = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    console.error('Clerk user fetch failed:', await res.text());
    return '';
  }

  const user = await res.json() as {
    email_addresses?: Array<{ email_address: string }>;
  };
  return user.email_addresses?.[0]?.email_address || '';
}

// 使用 Clerk Backend REST API 更新用户 Metadata
async function updateClerkUserMetadata(
  userId: string, 
  secretKey: string, 
  publicMetadata: Record<string, unknown>
): Promise<void> {
  const res = await fetch(`https://api.clerk.com/v1/users/${userId}/metadata`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ public_metadata: publicMetadata }),
  });

  if (!res.ok) {
    console.error('Clerk metadata update failed:', await res.text());
  }
}

export async function POST(request: Request) {
  try {
    // 1. 从 Middleware 注入 of headers 中提取已鉴权的 userId
    //    （绕过 @clerk/nextjs/server 的 auth() 函数，该函数在 Cloudflare Edge Runtime 中会因 fs 模块缺失而崩溃）
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. 解析请求体中的 orderId
    const { orderId } = await request.json() as { orderId: string };
    if (!orderId) {
      return NextResponse.json({ error: 'Missing PayPal order ID' }, { status: 400 });
    }

    // 获取 Cloudflare 上下文中的环境变量
    let cfEnv: any = {};
    try {
      const context = getCloudflareContext();
      cfEnv = context.env || {};
    } catch (e) {
      console.warn('getCloudflareContext failed, falling back to process.env:', e);
    }

    // 3. 读取并清洗环境变量，安全剔除可能附带的空格、换行或零宽字符 (\u200b 等)，支持 globalThis 兜底
    const rawClientId = cfEnv.NEXT_PUBLIC_PAYPAL_CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || (globalThis as any).NEXT_PUBLIC_PAYPAL_CLIENT_ID || '';
    const rawClientSecret = cfEnv.PAYPAL_CLIENT_SECRET || process.env.PAYPAL_CLIENT_SECRET || (globalThis as any).PAYPAL_CLIENT_SECRET || '';
    const clientId = rawClientId.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
    const clientSecret = rawClientSecret.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
    const apiUrl = (cfEnv.PAYPAL_API_URL || process.env.PAYPAL_API_URL || (globalThis as any).PAYPAL_API_URL || 'https://api-m.sandbox.paypal.com').trim();

    if (!clientId || !clientSecret) {
      console.error('PayPal Credentials missing in environment variables or invalid after sanitization');
      return NextResponse.json({ error: 'PayPal configuration error' }, { status: 500 });
    }

    // 4. 获取 Token 并捕获 PayPal 订单
    const accessToken = await getPayPalAccessToken(clientId, clientSecret, apiUrl);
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
      return NextResponse.json({ error: `PayPal Order Capture Error: ${errBody}` }, { status: 500 });
    }

    const captureData = await captureResponse.json() as {
      status: string;
      purchase_units: Array<{
        payments?: {
          captures?: Array<{
            id: string;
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

    // 5. 提取支付金额与币种信息
    const capture = captureData.purchase_units[0]?.payments?.captures?.[0];
    if (!capture) {
      return NextResponse.json({ error: 'No capture payment found' }, { status: 400 });
    }

    const amount = parseFloat(capture.amount.value);
    const currency = capture.amount.currency_code;

    // 6. 获取 Clerk 用户的邮箱（通过原生 REST API 调用，避免 createClerkClient 在 Edge 中崩溃）
    const clerkSecretKey = cfEnv.CLERK_SECRET_KEY || process.env.CLERK_SECRET_KEY || (globalThis as any).CLERK_SECRET_KEY || '';
    const email = await getClerkUserEmail(userId, clerkSecretKey);

    // 7. 计算会员有效期时间戳 (1.99 为 24小时 Day Pass, 其他如 4.99 为 30天 Monthly)
    const isDayPass = amount < 3.0;
    const nowSec = Math.floor(Date.now() / 1000);
    const premiumUntil = isDayPass 
      ? nowSec + 24 * 60 * 60 
      : nowSec + 30 * 24 * 60 * 60;

    // 8. 写入 Cloudflare D1 数据库
    const db = cfEnv.DB;
    
    if (!db) {
      console.error('D1 Database binding (DB) is missing in RequestContext');
      return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
    }

    // 更新用户表为 VIP
    await db.prepare(`
      INSERT INTO users (id, email, is_premium, premium_until, created_at)
      VALUES (?, ?, 1, ?, strftime('%s', 'now'))
      ON CONFLICT(id) DO UPDATE SET
        is_premium = 1,
        premium_until = ?
    `).bind(userId, email, premiumUntil, premiumUntil).run();

    // 录入订单表
    await db.prepare(`
      INSERT INTO orders (id, user_id, amount, currency, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, 'COMPLETED', strftime('%s', 'now'), strftime('%s', 'now'))
    `).bind(orderId, userId, amount, currency).run();

    // 9. 同步更新 Clerk 用户的 Public Metadata 权限属性
    await updateClerkUserMetadata(userId, clerkSecretKey, {
      isPremium: true,
      premiumUntil: premiumUntil,
    });

    return NextResponse.json({ 
      success: true, 
      tier: isDayPass ? 'day_pass' : 'monthly_premium',
      premiumUntil: premiumUntil 
    });

  } catch (error: any) {
    console.error('Error in /api/paypal/capture:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
