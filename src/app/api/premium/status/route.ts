import { NextResponse } from 'next/server';
import { verifyUserIsPremium } from '@/lib/premium-status';

/**
 * GET /api/premium/status
 *
 * 前端在 Clerk Public Metadata 说“不是会员”时向这里确认一次。
 * D1 是权威记录；命中 D1 会员时 verifyUserIsPremium 会顺手把 metadata 补写回去。
 *
 * 返回 { isPremium, premiumUntil }，其中 premiumUntil 为秒级时间戳，
 * null 表示永久或未开通。
 */
export async function GET(request: Request) {
  const { isPremium, userId, premiumUntil } = await verifyUserIsPremium(request);

  if (!userId) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401, headers: { 'Cache-Control': 'private, no-store' } }
    );
  }

  return NextResponse.json(
    { isPremium, premiumUntil },
    { headers: { 'Cache-Control': 'private, no-store' } }
  );
}
