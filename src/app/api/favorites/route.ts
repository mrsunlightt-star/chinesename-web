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
    const existing = await db
      .prepare(`SELECT 1 AS x FROM favorites WHERE user_id = ? AND name_id = ?`)
      .bind(userId, nameId)
      .first();

    if (existing) {
      await db
        .prepare(`DELETE FROM favorites WHERE user_id = ? AND name_id = ?`)
        .bind(userId, nameId)
        .run();
      return NextResponse.json({ favorited: false });
    }

    const nameRow = await db
      .prepare(`SELECT 1 AS x FROM names WHERE name_id = ?`)
      .bind(nameId)
      .first();
    if (!nameRow) {
      return NextResponse.json({ error: 'Name not found' }, { status: 404 });
    }

    await db
      .prepare(`INSERT INTO favorites (user_id, name_id) VALUES (?, ?)`)
      .bind(userId, nameId)
      .run();
    return NextResponse.json({ favorited: true });
  } catch (err) {
    console.error('Favorites POST failed:', err);
    return NextResponse.json({ error: 'Failed to update favorite' }, { status: 500 });
  }
}
