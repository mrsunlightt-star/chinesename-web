import { NextRequest, NextResponse } from 'next/server';
import { checkTtsRateLimit, getClientIp, isValidIpKey } from '@/lib/rate-limit';

// TTS 文本长度上限:中文名通常 2-4 字,允许最长 50 字符(覆盖姓名+短语)
const MAX_TEXT_LENGTH = 50;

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

  // 字符白名单:中文/CJK、拉丁字母（含 pinyin 声调符号 \u00C0-\u024F）、
  // 数字、空格与常用标点。收紧原因:本端点本质是"把任意文本转发给第三方 TTS"
  // 的代理，只拒绝控制字符等于允许任意内容被代理，容易被当作免费中继滥用。
  const ALLOWED_TEXT = /^[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFFA-Za-z0-9\u00C0-\u024F\s·・、。，．,.!?！？'"’\-]+$/;
  if (!ALLOWED_TEXT.test(text)) {
    return NextResponse.json(
      { error: 'Text contains unsupported characters' },
      { status: 400 }
    );
  }

  // IP 限流(每 IP 每小时 120 次,D1 fail-closed)——窗口与计数见
  // rate-limit.ts 的 checkTtsRateLimit / TTS_HOURLY_LIMIT
  const ip = getClientIp(req);
  // 取不到来源 IP 就不放行：否则所有此类请求挤进同一个计数桶。
  const allowed = isValidIpKey(ip) ? await checkTtsRateLimit(ip) : false;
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
