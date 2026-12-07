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

    // isOwner 让前端决定是否展示「删除此名字」——服务端 DELETE 仍会独立鉴权，
    // 这个字段只用于渲染，不构成访问控制。
    // 缓存策略不能依赖 `Vary: Authorization, Cookie`——Cloudflare 的边缘缓存
    // 默认不按这两个头分桶，同一个 URL 只有一份缓存。所以判据必须是
    // 「这条记录有没有私有数据」，而不是「这次请求是不是本人」：
    //
    // - 匿名记录（user_id 为 NULL）：没有 names_private 行，任何人拿到的
    //   响应完全一致，可以放心长缓存，这对 SEO/爬虫很关键；
    // - 有归属的记录：响应会随登录态变化（多一个 birthDate），一律不缓存。
    //   代价是这类页面每次回源，但它们是分享链接，量级远小于公开检索流量。
    const hasOwner = row.user_id !== null;
    return NextResponse.json({ success: true, data, isOwner }, {
      headers: {
        'Cache-Control': hasOwner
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

/**
 * DELETE /api/names/[id]
 *
 * 记录归属者本人的「单条删除」。
 *
 * 为什么必须有：结果页是公开可索引的（sitemap 会收录、Google 会抓），
 * 用户此前唯一的删除手段是注销整个账号——隐私政策里写了「可随时删除」，
 * 实际却做不到，这是合规缺口而不是功能缺失。
 *
 * 三张表一起清：names（公开数据）、names_private（生日）、favorites
 * （其他用户的收藏会指向一个不存在的名字，留下坏链接）。
 * 不删 orders：支付流水是财务记录，与名字页无关。
 */
export async function DELETE(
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

  const userId = await verifySessionUserId(request);
  if (!userId) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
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
      .prepare(`SELECT user_id FROM names WHERE name_id = ?`)
      .bind(nameId)
      .first()) as { user_id: string | null } | null;

    if (!row) {
      // 已经不存在也返回 204：删除是幂等操作，重试不该报错
      return new NextResponse(null, { status: 204 });
    }

    // 匿名生成的名字（user_id 为 null）不属于任何人，只有创建者本人
    // 手里那个 sessionStorage id 才「知道」它——但这种记录一旦删除，
    // 任何人都能凭猜测删他人分享页，所以只允许删除自己名下的记录。
    if (row.user_id !== userId) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    await db.batch([
      db.prepare(`DELETE FROM names_private WHERE name_id = ?`).bind(nameId),
      db.prepare(`DELETE FROM favorites WHERE name_id = ?`).bind(nameId),
      db.prepare(`DELETE FROM names WHERE name_id = ? AND user_id = ?`).bind(nameId, userId),
    ]);

    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error('Failed to delete name:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to delete name' },
      { status: 500 }
    );
  }
}
