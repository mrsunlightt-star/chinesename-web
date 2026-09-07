import { NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';
import { verifySessionUserId } from '@/lib/clerk';

interface OrderItem {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: number;
}

/**
 * GET /api/orders → 当前用户已完成的历史订单(订阅页「支付历史」数据源)。
 * 固定 LIMIT,不接收分页参数,防止全表拖库。
 */
export async function GET(request: Request) {
  const userId = await verifySessionUserId(request);
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = await getD1Database();
  if (!db) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    const rows = await db
      .prepare(
        `SELECT id, amount, currency, status, created_at
         FROM orders
         WHERE user_id = ?
         ORDER BY created_at DESC
         LIMIT 50`
      )
      .bind(userId)
      .all<OrderItem>();

    return NextResponse.json({ items: rows.results ?? [] });
  } catch (err) {
    console.error('Orders GET failed:', err);
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}
