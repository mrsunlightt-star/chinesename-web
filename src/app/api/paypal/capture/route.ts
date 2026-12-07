import { NextResponse } from 'next/server';
import { isValidPayPalOrderId } from '@/lib/paypal';
import { checkPayPalRateLimit } from '@/lib/rate-limit';
import { captureOrderAndGrant } from '@/lib/paypal-capture';

/**
 * SDK 路径的捕获端点：PayPal 弹窗审批完，前端把 orderId 发回来。
 *
 * 全部业务校验已收敛到 `src/lib/paypal-capture.ts`（与直跳式收银台
 * 的 /api/paypal/return 共用）。这里只做鉴权、限流、入参校验。
 */
export async function POST(request: Request) {
  try {
    // 1. 从 Middleware 注入的 headers 中提取已鉴权的 userId
    //    （绕过 @clerk/nextjs/server 的 auth() 函数，该函数在 Cloudflare Edge Runtime 中会因 fs 模块缺失而崩溃）
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. 先解析请求体：畸形 JSON 必须返回 400，且不能消耗限流配额
    let orderId: string | undefined;
    try {
      ({ orderId } = (await request.json()) as { orderId?: string });
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }
    if (!orderId) {
      return NextResponse.json({ error: 'Missing PayPal order ID' }, { status: 400 });
    }
    // 校验 orderId 格式：PayPal Orders v2 在 LIVE 返回 17 位大写字母数字
    // （`3GG254305T330884W`），旧版/v6 文档示例才带 `ORDER_` 前缀，两种都接受。
    // 只允许大写字母数字（可带前缀）仍然足以防止路径注入（如 `../` 改写 API 路径）。
    if (!isValidPayPalOrderId(orderId)) {
      return NextResponse.json({ error: 'Invalid order ID format' }, { status: 400 });
    }

    // 速率限制:宽松(20次/10分钟),允许 metadata 失败后的幂等重试
    // 放在入参校验之后：畸形请求不占用配额，也不因 request.json() 抛错变成 500
    const allowed = await checkPayPalRateLimit(userId, 'capture');
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const outcome = await captureOrderAndGrant(orderId, userId);

    if (!outcome.ok) {
      return NextResponse.json({ error: outcome.error }, { status: outcome.status });
    }

    if (outcome.alreadyProcessed) {
      return NextResponse.json({
        success: true,
        tier: outcome.tier,
        premiumUntil: outcome.premiumUntil,
        metadataSynced: outcome.metadataSynced,
        message: 'Order already processed (idempotent)',
      });
    }

    return NextResponse.json({
      success: true,
      tier: outcome.tier,
      premiumUntil: outcome.premiumUntil,
      metadataSynced: outcome.metadataSynced,
    });
  } catch (error) {
    console.error('Error in /api/paypal/capture:', error);
    return NextResponse.json(
      { error: 'Payment processing failed. Please try again.' },
      { status: 500 }
    );
  }
}
