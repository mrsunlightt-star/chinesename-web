import { NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';
import { verifySessionUserId } from '@/lib/clerk';
import { checkGenerationRateLimit } from '@/lib/rate-limit';
import { rejectCrossOrigin } from '@/lib/request-guard';

// name_id 格式约束(GeneratedName.id 为短随机串),防注入与超长存储
const NAME_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;

// 收藏切换每日上限(防止脚本刷库;正常用户远达不到)
const FAVORITE_DAILY_LIMIT = 200;

interface FavoriteItem {
  name_id: string;
  created_at: number;
  chinese_name: string | null;
  pinyin: string | null;
  english_name: string | null;
}

/**
 * GET /api/favorites                 → 当前用户收藏列表(按时间倒序)
 * GET /api/favorites?nameId=xxx       → 单个名字的收藏状态(结果页心形按钮初始化用)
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

  const nameId = new URL(request.url).searchParams.get('nameId');

  try {
    if (nameId) {
      if (!NAME_ID_RE.test(nameId)) {
        return NextResponse.json({ favorited: false });
      }
      const row = await db
        .prepare(`SELECT 1 AS x FROM favorites WHERE user_id = ? AND name_id = ?`)
        .bind(userId, nameId)
        .first();
      return NextResponse.json({ favorited: !!row });
    }

    const rows = await db
      .prepare(
        `SELECT f.name_id, f.created_at, n.chinese_name, n.pinyin, n.english_name
         FROM favorites f
         LEFT JOIN names n ON n.name_id = f.name_id
         WHERE f.user_id = ?
         ORDER BY f.created_at DESC
         LIMIT 200`
      )
      .bind(userId)
      .all<FavoriteItem>();

    return NextResponse.json({ items: rows.results ?? [] });
  } catch (err) {
    console.error('Favorites GET failed:', err);
    return NextResponse.json({ error: 'Failed to load favorites' }, { status: 500 });
  }
}

/**
 * POST /api/favorites { nameId } → 切换收藏状态(已收藏则取消,未收藏则加入)
 * 仅允许收藏 names 表中真实存在的名字,防止垃圾数据。
 */
export async function POST(request: Request) {
  const crossOriginRejected = rejectCrossOrigin(request);
  if (crossOriginRejected) return crossOriginRejected;

  const userId = await verifySessionUserId(request);
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let nameId = '';
  try {
    const body = await request.json() as { nameId?: unknown };
    if (typeof body.nameId === 'string') nameId = body.nameId;
  } catch {
    // body 解析失败走下方格式校验
  }
  if (!NAME_ID_RE.test(nameId)) {
    return NextResponse.json({ error: 'Invalid nameId' }, { status: 400 });
  }

  const db = await getD1Database();
  if (!db) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const dateKey = new Date().toISOString().slice(0, 10);
  const rl = await checkGenerationRateLimit(`fav:${userId}`, dateKey, FAVORITE_DAILY_LIMIT);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  try {
    // 收藏 = 切换。旧实现是「先 SELECT 看有没有，再 INSERT」，两个并发请求
    // （双击、或 React 严格模式下重复挂载）会同时读到「没有」，第二条
    // INSERT 撞 (user_id, name_id) 主键 → 500，而用户看到的是「点了没反应」。
    //
    // 现在先尝试插入并让主键自己裁决：changes > 0 说明这次真的插进去了，
    // 0 说明本来就有（或并发的另一条抢先插了）→ 按切换语义改为取消收藏。
    const nameRow = await db
      .prepare(`SELECT 1 AS x FROM names WHERE name_id = ?`)
      .bind(nameId)
      .first();
    if (!nameRow) {
      return NextResponse.json({ error: 'Name not found' }, { status: 404 });
    }

    const inserted = await db
      .prepare(
        `INSERT INTO favorites (user_id, name_id) VALUES (?, ?)
         ON CONFLICT(user_id, name_id) DO NOTHING`
      )
      .bind(userId, nameId)
      .run();

    if ((inserted.meta?.changes ?? 0) > 0) {
      return NextResponse.json({ favorited: true });
    }

    await db
      .prepare(`DELETE FROM favorites WHERE user_id = ? AND name_id = ?`)
      .bind(userId, nameId)
      .run();
    return NextResponse.json({ favorited: false });
  } catch (err) {
    console.error('Favorites POST failed:', err);
    return NextResponse.json({ error: 'Failed to update favorite' }, { status: 500 });
  }
}
