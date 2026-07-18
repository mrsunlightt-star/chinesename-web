import { NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';
import { getPayPalConfig, getPayPalAccessToken } from '@/lib/paypal';

// H1 修复: PayPal 接口速率限制(防止耗尽商家 API 配额)
// 复用 generation_limits 表,用 paypal:{action}:{userId} 作为 ip key
// 10 分钟窗口内 create 最多 5 次,capture 最多 10 次(允许重试)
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

// 使用 Clerk Backend REST API 获取用户信息（绕过 createClerkClient 在 Edge Runtime 的兼容性问题）
// M5 修复: 获取失败时返回占位符邮箱(unknown-{userId}@no-email.local),避免写入空字符串影响对账
async function getClerkUserEmail(userId: string, secretKey: string): Promise<string> {
  const res = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    console.error('Clerk user fetch failed:', await res.text());
    return `unknown-${userId}@no-email.local`;
  }

  const user = await res.json() as {
    email_addresses?: Array<{ email_address: string }>;
  };
  return user.email_addresses?.[0]?.email_address || `unknown-${userId}@no-email.local`;
}

// 使用 Clerk Backend REST API 更新用户 Metadata
// H2 修复: 失败时 throw 而非静默吞错,触发前端重试 capture
// (orders 表 UNIQUE 保证重试不会重复扣款;幂等路径会补跑权益授予)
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
    const errBody = await res.text();
    console.error('Clerk metadata update failed:', errBody);
    throw new Error(`Clerk metadata update failed: ${res.status}`);
  }
}

export async function POST(request: Request) {
  try {
    // 1. 从 Middleware 注入 of headers 中提取已鉴权的 userId
    //    （绕过 @clerk/nextjs/server 的 auth() 函数，该函数在 Cloudflare Edge Runtime 中会因 fs 模块缺失光崩溃）
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // H1 修复: 速率限制(防止循环调用耗尽 PayPal API 配额)
    // capture 限制较宽松(10次/10分钟),允许 metadata 失败后的重试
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
    // C8 修复: 校验 orderId 格式(PayPal 订单 ID 格式为 ORDER_ + 17 位大写字母数字)
    // 防止路径注入(如 orderId 含 ../ 改变 API URL 路径)
    if (!/^ORDER_[A-Z0-9]{17}$/.test(orderId)) {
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
    const preAmountValue = orderCheckData.purchase_units[0]?.amount?.value;
    const preCurrency = orderCheckData.purchase_units[0]?.amount?.currency_code;
    if (preCurrency !== 'USD') {
      return NextResponse.json({ error: 'Invalid currency' }, { status: 400 });
    }
    if (preAmountValue !== '1.99' && preAmountValue !== '4.99') {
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

    const amountValue = capture.amount.value;
    const amount = parseFloat(amountValue);
    const currency = capture.amount.currency_code;

    if (currency !== 'USD') {
      return NextResponse.json({ error: 'Invalid currency' }, { status: 400 });
    }

    // 8. 获取 Clerk 用户的邮箱（通过原生 REST API 调用，避免 createClerkClient 在 Edge 中崩溃）
    const clerkSecretKey = process.env.CLERK_SECRET_KEY || (globalThis as any).CLERK_SECRET_KEY || '';
    const email = await getClerkUserEmail(userId, clerkSecretKey);

    // 9. 严格校验支付金额并计算会员有效期时间戳
    //    仅接受 '1.99' (24小时 Day Pass) 或 '4.99' (30天 Monthly)
    let isDayPass: boolean;
    if (amountValue === '1.99') {
      isDayPass = true;
    } else if (amountValue === '4.99') {
      isDayPass = false;
    } else {
      return NextResponse.json({ error: 'Invalid payment amount' }, { status: 400 });
    }
    const nowSec = Math.floor(Date.now() / 1000);
    const premiumUntil = isDayPass
      ? nowSec + 24 * 60 * 60
      : nowSec + 30 * 24 * 60 * 60;

    // 10. 写入 Cloudflare D1 数据库（幂等控制）
    const db = await getD1Database();

    if (!db) {
      console.error('D1 Database binding (DB) is missing in RequestContext');
      return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
    }

    try {
      // 优先录入订单表（作为幂等锁：利用 UNIQUE 索引原子地阻止重复处理）
      await db.prepare(`
        INSERT INTO orders (id, user_id, amount, currency, status, created_at, updated_at)
        VALUES (?, ?, ?, ?, 'COMPLETED', strftime('%s', 'now'), strftime('%s', 'now'))
      `).bind(orderId, userId, amount, currency).run();
    } catch (err: any) {
      // 如果插入失败是因为主键冲突，说明订单已被成功处理过
      if (err?.message?.includes('UNIQUE') || err?.message?.includes('constraint')) {
        // C2 修复: 检查权益是否完整授予,补跑之前崩溃中断的步骤
        // 场景: 订单插入成功后、用户权益更新前 Worker 崩溃,重试时走到这里
        const userRow = await db.prepare(`
          SELECT is_premium FROM users WHERE id = ?
        `).bind(userId).first() as { is_premium: number } | null;

        if (!userRow || userRow.is_premium !== 1) {
          // 补跑 D1 用户权益更新(之前崩溃中断的步骤)
          await db.prepare(`
            INSERT INTO users (id, email, is_premium, premium_until, created_at)
            VALUES (?, ?, 1, ?, strftime('%s', 'now'))
            ON CONFLICT(id) DO UPDATE SET
              is_premium = 1,
              premium_until = ?
          `).bind(userId, email, premiumUntil, premiumUntil).run();
        }

        // 补跑 Clerk metadata(可能之前也失败了)
        // 幂等路径中 metadata 失败不 throw: D1 已是会员,返回 success
        // 用户若仍无法生成名字,可联系客服修复 Clerk metadata
        try {
          await updateClerkUserMetadata(userId, clerkSecretKey, {
            isPremium: true,
            premiumUntil: premiumUntil,
          });
        } catch (metadataErr) {
          console.error('Clerk metadata update failed during idempotent recovery:', metadataErr);
        }

        return NextResponse.json({
          success: true,
          tier: isDayPass ? 'day_pass' : 'monthly_premium',
          premiumUntil: premiumUntil,
          message: 'Order already processed (idempotent)'
        });
      }
      throw err;
    }

    // 订单记录插入成功，继续更新用户表为 VIP
    await db.prepare(`
      INSERT INTO users (id, email, is_premium, premium_until, created_at)
      VALUES (?, ?, 1, ?, strftime('%s', 'now'))
      ON CONFLICT(id) DO UPDATE SET
        is_premium = 1,
        premium_until = ?
    `).bind(userId, email, premiumUntil, premiumUntil).run();

    // 11. 同步更新 Clerk 用户的 Public Metadata 权限属性
    // H2 修复: metadata 更新失败时 throw,触发前端重试 capture
    // 重试时进入幂等路径,会补跑 D1(已成功则跳过)和 metadata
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
    return NextResponse.json({ error: 'Payment processing failed. Please try again.' }, { status: 500 });
  }
}
