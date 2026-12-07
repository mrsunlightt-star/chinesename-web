import { NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';
import { verifyUserIsPremium } from '@/lib/premium-status';

// 与 generate 路由的免费额度保持一致
const FREE_DAILY_LIMIT = 1;

/**
 * GET /api/account/summary → 账号页聚合信息(会员状态 + 今日生成额度)。
 * 会员状态走 Clerk REST 真实校验,防止伪造 publicMetadata 显示错误额度。
 */
export async function GET(request: Request) {
  const { isPremium, userId } = await verifyUserIsPremium(request);
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // 会员不限流,无需查计数
  if (isPremium) {
    return NextResponse.json({ isPremium: true, todayUsed: 0, dailyLimit: null });
  }

  const db = await getD1Database();
  if (!db) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    // 非会员今日已用额度(登录态按 userId 计数,与 generate 路由的 key 约定一致)
    const dateKey = new Date().toISOString().slice(0, 10);
    const row = await db
      .prepare(`SELECT count FROM generation_limits WHERE ip = ? AND date_key = ?`)
      .bind(`user:${userId}`, dateKey)
      .first<{ count: number }>();

    return NextResponse.json({
      isPremium: false,
      todayUsed: row?.count ?? 0,
      dailyLimit: FREE_DAILY_LIMIT,
    });
  } catch (err) {
    console.error('Account summary GET failed:', err);
    return NextResponse.json({ error: 'Failed to load summary' }, { status: 500 });
  }
}
