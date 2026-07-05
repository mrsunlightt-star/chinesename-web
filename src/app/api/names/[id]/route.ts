import { NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';

/**
 * GET /api/names/[id]
 * 根据 nameId 从 D1 读取持久化的 GeneratedName 数据。
 * 用于:
 *   - 用户重新打开分享链接(sessionStorage 已失效时兜底)
 *   - result 页面 server-side fetch (generateMetadata)
 *
 * 公开可读:名字数据本身不含敏感信息(用户 ID 不返回)。
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: nameId } = await params;

  if (!nameId || typeof nameId !== 'string' || nameId.length > 100) {
    return NextResponse.json(
      { success: false, error: 'Invalid name id' },
      { status: 400 }
    );
  }

  try {
    const db = await getD1Database();
    if (!db) {
      return NextResponse.json(
        { success: false, error: 'Database unavailable' },
        { status: 503 }
      );
    }

    const row = (await db
      .prepare(
        `SELECT data_json FROM names WHERE name_id = ?`
      )
      .bind(nameId)
      .first()) as { data_json: string } | null;

    if (!row || !row.data_json) {
      return NextResponse.json(
        { success: false, error: 'Name not found' },
        { status: 404 }
      );
    }

    const data = JSON.parse(row.data_json);
    return NextResponse.json({ success: true, data }, {
      headers: {
        // 名字数据不变,可长期缓存(用户分享链接被多次打开时不重复查 D1)
        'Cache-Control': 'public, max-age=86400, s-maxage=604800',
      },
    });
  } catch (err) {
    console.error('Failed to fetch name by id:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch name' },
      { status: 500 }
    );
  }
}
