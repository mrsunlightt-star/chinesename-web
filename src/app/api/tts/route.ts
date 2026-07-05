import { NextRequest, NextResponse } from 'next/server';
import { getD1Database } from '@/lib/cloudflare';

export const runtime = 'edge';

// TTS 文本长度上限:中文名通常 2-4 字,允许最长 50 字符(覆盖姓名+短语)
const MAX_TEXT_LENGTH = 50;
// 每 IP 每分钟最多 20 次 TTS 请求,防滥用与 Google 端点限流
const RATE_LIMIT_PER_MIN = 20;

function getClientIp(request: Request): string {
  const headers = request.headers;
  if (process.env.NODE_ENV === 'production') {
    return headers.get('CF-Connecting-IP') || 'unknown';
  }
  return (
    headers.get('CF-Connecting-IP') ||
    headers.get('X-Forwarded-For')?.split(',')[0].trim() ||
    headers.get('X-Real-IP') ||
    'unknown'
  );
}

/**
 * IP 维度限流(每分钟窗口)。
 * D1 用 (ip, minute_key) 元组记录,过期待 GC。
 * fail-closed:D1 不可用或异常时拒绝请求。
 */
async function checkTtsRateLimit(ip: string): Promise<boolean> {
  const db = await getD1Database();
  if (!db) {
    console.error('TTS rate limit denied: D1 unavailable');
    return false;
  }

  const now = new Date();
  // 分钟级时间键:YYYY-MM-DD-HH-MM (UTC)
  const minuteKey = now.toISOString().slice(0, 16);

  try {
    const result = (await db
      .prepare(
        `INSERT INTO tts_limits (ip, minute_key, count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip, minute_key) DO UPDATE SET count = count + 1
         RETURNING count`
      )
      .bind(ip, minuteKey)
      .first()) as { count: number } | null;

    return (result?.count ?? RATE_LIMIT_PER_MIN + 1) <= RATE_LIMIT_PER_MIN;
  } catch (err) {
    console.error('TTS rate limit check failed:', err);
    return false;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const text = searchParams.get('text');

  if (!text) {
    return NextResponse.json({ error: 'Text parameter is required' }, { status: 400 });
  }

  // 长度校验:拒绝超长文本(防止消耗过多 CPU/带宽)
  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json(
      { error: `Text too long (max ${MAX_TEXT_LENGTH} characters)` },
      { status: 400 }
    );
  }

  // 字符校验:拒绝控制字符(防止注入/异常行为)
  // 允许:字母、数字、中文、CJK、常用标点、空格
  if (/[\x00-\x1F\x7F]/.test(text)) {
    return NextResponse.json(
      { error: 'Text contains invalid characters' },
      { status: 400 }
    );
  }

  // IP 限流
  const ip = getClientIp(req);
  const allowed = await checkTtsRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  const googleEndpoint = `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=${encodeURIComponent(text)}`;

  try {
    const response = await fetch(googleEndpoint, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });

    if (!response.ok) {
      // 上游失败时返回通用错误,不暴露内部端点细节
      console.error(`TTS upstream returned ${response.status}`);
      return NextResponse.json(
        { error: 'TTS service unavailable' },
        { status: 503 }
      );
    }

    const audioBuffer = await response.arrayBuffer();

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        // 名字数据不变,可长缓存(避免重复请求 Google 端点)
        'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
      },
    });
  } catch (error) {
    // 任何异常返回通用错误,不泄露内部信息(如端点 URL、网络错误细节)
    console.error('TTS fetch failed:', error);
    return NextResponse.json(
      { error: 'TTS service unavailable' },
      { status: 503 }
    );
  }
}
