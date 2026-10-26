import { NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';
import { verifySessionUserId } from '@/lib/clerk';

/** name_id 格式约束:新记录为 16 位十六进制随机串，老记录为 base64(姓名派生)，均在白名单内 */
const NAME_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;

/**
 * GET /api/names/[id]
 * 根据 nameId 从 D1 读取持久化的 GeneratedName 数据。
 * 用于:
 *   - 用户重新打开分享链接(sessionStorage 已失效时兜底)
 *   - result 页面 server-side fetch (generateMetadata)
 *
 * 公开可读,但**出生日期不公开**:
 * names.data_json 已剔除 birthDate,生日存放在 names_private,
 * 只有记录归属者本人(携带有效 Clerk session)才会合并返回。
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: nameId } = await params;

  if (!nameId || !NAME_ID_RE.test(nameId)) {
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
        `SELECT user_id, data_json FROM names WHERE name_id = ?`
      )
      .bind(nameId)
      .first()) as { user_id: string | null; data_json: string } | null;

    if (!row || !row.data_json) {
      return NextResponse.json(
        { success: false, error: 'Name not found' },
        { status: 404 }
      );
    }

    const data = JSON.parse(row.data_json) as Record<string, unknown>;

    // 仅归属者本人可读取生日；未登录/非本人拿到的是无生日版本
    let isOwner = false;
    if (row.user_id) {
      const viewerId = await verifySessionUserId(request);
      if (viewerId && viewerId === row.user_id) {
        isOwner = true;
        try {
          const priv = (await db
            .prepare(`SELECT birth_date FROM names_private WHERE name_id = ?`)
            .bind(nameId)
            .first()) as { birth_date: string } | null;
          if (priv?.birth_date) data.birthDate = priv.birth_date;
        } catch {
          // names_private 尚未迁移时优雅降级:不返回生日,不影响主流程
        }
      }
    }

    return NextResponse.json({ success: true, data }, {
      headers: {
        // 含个人数据的响应禁止公共缓存；公开版本可长缓存
        'Cache-Control': isOwner
          ? 'private, no-store'
          : 'public, max-age=86400, s-maxage=604800',
        Vary: 'Authorization, Cookie',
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
