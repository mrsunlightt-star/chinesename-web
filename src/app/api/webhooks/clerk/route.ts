import { NextResponse } from 'next/server';
import { getEnv } from '@/lib/env';
import { getD1Database } from '@/lib/cloudflare';

/**
 * Clerk Webhook 端点 —— 用户注销账号后的 D1 个人数据清理。
 *
 * 处理 user.deleted 事件(Clerk Dashboard 的删除账号入口触发):
 * - favorites / names_private / users:直接删除(明确的个人数据)
 * - names.user_id 置 NULL(匿名化:公开分享页与 SEO 不受影响,但不再关联到该用户)
 * - orders 保留(财务/对账记录,仅含不透明的 PayPal 订单 ID 与金额)
 *
 * 为什么不删 names_history：全仓没有任何写入点，这张表是早期的扁平历史结构，
 * 线上库未必还存在。放进 db.batch 里一旦表缺失，整批一起失败 → 500 →
 * Clerk 按指数退避无限重投，而每轮真正要删的个人数据一条都没删掉。
 * 现在改为逐条执行：只有 users / names_private 这两张关键表失败才返回 500，
 * 其余失败只记告警并返回 200（避免重试风暴）。
 *
 * 安全设计:
 * - 不走 Clerk session 鉴权(由 Clerk 服务器调用),middleware 对 /api/* 已豁免;
 * - 每个事件必须通过 @clerk/backend 的 svix 验签(fail-closed);
 * - CLERK_WEBHOOK_SECRET 未配置时返回 503,Clerk 会自动重试投递。
 *
 * 接入: Clerk Dashboard → Webhooks → Add Endpoint
 *   URL: https://getyourchinesename.com/api/webhooks/clerk
 *   事件: user.deleted(仅需订阅该事件)
 */
export async function POST(request: Request) {
  const signingSecret = getEnv('CLERK_WEBHOOK_SECRET');
  if (!signingSecret) {
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  }

  let event: { type?: string; data?: { id?: string } };
  try {
    const { verifyWebhook } = await import('@clerk/backend/webhooks');
    event = await verifyWebhook(request, { signingSecret });
  } catch (err) {
    console.error('Clerk webhook verification failed:', err);
    return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 });
  }

  if (event.type === 'user.deleted') {
    const userId = event.data?.id;
    // Clerk userId 格式固定为 user_xxx,防止异常事件体注入任意 SQL 参数值
    if (!userId || !/^user_[A-Za-z0-9]+$/.test(userId)) {
      return NextResponse.json({ received: true });
    }

    const db = await getD1Database();
    if (!db) {
      // 返回 500 让 Clerk 重试,清理不能静默失败
      return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });
    }

    // 关键表：失败必须让 Clerk 重试（402 的用户记录留着 = 注销没生效）
    const critical: Array<[string, ReturnType<typeof db.prepare>]> = [
      [
        'names_private',
        db.prepare(`DELETE FROM names_private WHERE user_id = ?`).bind(userId),
      ],
      ['users', db.prepare(`DELETE FROM users WHERE id = ?`).bind(userId)],
    ];

    // 非关键表：失败只告警。删不掉收藏或匿名化失败不构成合规事故，
    // 但无限重试会持续消耗 Worker 调用并掩盖真正的失败原因。
    const bestEffort: Array<[string, ReturnType<typeof db.prepare>]> = [
      [
        'favorites',
        db.prepare(`DELETE FROM favorites WHERE user_id = ?`).bind(userId),
      ],
      [
        'names',
        db.prepare(`UPDATE names SET user_id = NULL WHERE user_id = ?`).bind(userId),
      ],
    ];

    // 顺序很重要：先跑尽力而为的部分，再跑关键表。关键表失败会返回 500
    // 触发重试，那时尽力而为的部分必然会被再跑一遍——反过来则不会。
    for (const [table, stmt] of bestEffort) {
      try {
        await stmt.run();
      } catch (err) {
        console.warn(`Clerk webhook cleanup skipped for ${table} (non-fatal):`, err);
      }
    }

    for (const [table, stmt] of critical) {
      try {
        await stmt.run();
      } catch (err) {
        console.error(`Clerk webhook cleanup failed on ${table}:`, err);
        return NextResponse.json({ error: 'Cleanup failed' }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}
