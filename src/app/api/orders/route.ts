import { NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';
import { verifySessionUserId } from '@/lib/clerk';

interface OrderRow {
  id: string;
  amount: number | null;
  amount_cents: number | null;
  currency: string;
  status: string;
  created_at: number;
}

interface OrderItem {
  id: string;
  /** 金额（美元，两位小数）。由整数分还原，避免浮点累加误差 */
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
        `SELECT id, amount, amount_cents, currency, status, created_at
         FROM orders
         WHERE user_id = ?
         ORDER BY created_at DESC
         LIMIT 50`
      )
      .bind(userId)
      .all<OrderRow>();

    // amount_cents 是账务真值（整数分）；老数据没有该列时回退到 amount
    const items: OrderItem[] = (rows.results ?? []).map(row => ({
      id: row.id,
      amount:
        typeof row.amount_cents === 'number' ? row.amount_cents / 100 : Number(row.amount ?? 0),
      currency: row.currency,
      status: row.status,
      created_at: row.created_at,
    }));

    return NextResponse.json({ items });
  } catch (err) {
    console.error('Orders GET failed:', err);
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}
