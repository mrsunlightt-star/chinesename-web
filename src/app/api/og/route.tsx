import { ImageResponse } from 'next/og';
import { getD1Database } from '@/lib/cloudflare';

export const dynamic = 'force-dynamic';

/**
 * 动态 OG 图端点: /api/og?nameId=xxx
 *
 * 根据名字生成 1200×630 的 PNG,用于社交平台分享时的预览图。
 * - 中文名用书法风格大字展示
 * - 拼音 + 英文名作为副标题
 * - 站点品牌名 ChineseName
 *
 * 字体策略:
 * - 中文名「名」图标与大字: 用项目内置的 Zhi Mang Xing 子集字体(书法风格)
 * - 拉丁文本(品牌名/拼音/英文名/标语): 用项目内置的 Inter 合并子集
 *   inter-og.woff2 = inter-latin + inter-latin-ext 合并而成,
 *   基础拉丁 + Latin Extended-B(覆盖 ǎǐǒǔ 等拼音声调符号)全覆盖
 * - ⚠️ satori 没有逐字形回退: 指定字体缺少某个字形时会直接丢弃该文本,
 *   不报错、不回退。因此每个文本节点必须显式指定 fontFamily,
 *   不能只在根容器上设置(否则拉丁文本会被书法子集字体整段吞掉)
 *
 * 缓存策略: 名字数据不变,长期缓存(1 天 stale-while-revalidate)
 *
 * 兜底: 若 D1 不可用或 nameId 不存在,返回 302 重定向到静态 og-card.jpg
 */

import { supportsCalligraphy } from '@/lib/calligraphy';

// P2 修复: 书法字体模块级缓存
// Workers isolate 在处理多个请求时会复用此模块作用域,缓存字体 ArrayBuffer 避免每次 HTTP fetch
// 字体文件不变,缓存安全;加载失败不缓存,下次请求会重试
const fontCache = new Map<string, ArrayBuffer>();

async function loadFont(request: Request, path: string): Promise<ArrayBuffer | null> {
  const cached = fontCache.get(path);
  if (cached) return cached;
  try {
    const fontUrl = new URL(path, request.url);
    const fontRes = await fetch(fontUrl);
    if (fontRes.ok) {
      const data = await fontRes.arrayBuffer();
      fontCache.set(path, data);
      return data;
    }
  } catch (err) {
    console.error(`OG font load failed (${path}):`, err);
  }
  return null;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const nameId = url.searchParams.get('nameId');

  if (!nameId) {
    return redirectToFallback();
  }

  // M1 修复: 校验 nameId 长度,与 /api/names/[id] 保持一致,避免超长输入消耗查询/渲染资源
  if (nameId.length > 100) {
    return redirectToFallback();
  }

  let chineseName: string | null = null;
  let pinyin: string | null = null;
  let englishName: string | null = null;

  try {
    const db = await getD1Database();
    if (db) {
      const row = (await db
        .prepare(
          `SELECT chinese_name, pinyin, english_name FROM names WHERE name_id = ?`
        )
        .bind(nameId)
        .first()) as
        | { chinese_name: string; pinyin: string; english_name: string }
        | null;

      if (row) {
        chineseName = row.chinese_name;
        pinyin = row.pinyin;
        englishName = row.english_name;
      }
    }
  } catch (err) {
    // C9 修复: D1 不可用时记录日志,便于运维发现配置问题(原来 silent catch)
    console.error('OG D1 lookup failed:', err);
  }

  if (!chineseName || !pinyin) {
    return redirectToFallback();
  }

  // P2 修复: 字体二进制模块级缓存,避免每次 OG 请求都发起 HTTP fetch
  // Workers isolate 复用时可命中缓存,字体文件不变所以缓存安全
  // P0 修复: 拉丁文本必须配 Inter 子集;书法子集零拉丁字符,只用于中文节点
  const [calligraphyFontData, interFontData, serifFontData] = await Promise.all([
    loadFont(request, '/fonts/zhi-mang-xing.subset.woff2'),
    loadFont(request, '/fonts/inter-og.woff2'),
    loadFont(request, '/fonts/noto-serif-sc-og.woff2'),
  ]);

  const fonts: Array<{ name: string; data: ArrayBuffer; weight: 400; style: 'normal' }> = [];
  if (calligraphyFontData) {
    fonts.push({
      name: 'ZhiMangXing',
      data: calligraphyFontData,
      weight: 400,
      style: 'normal',
    });
  }
  if (interFontData) {
    fonts.push({
      name: 'Inter',
      data: interFontData,
      weight: 400,
      style: 'normal',
    });
  }
  // 书法字体缺失字（GB2312 之外）的降级宋体：satori 无逐字形回退，缺字形会直接丢字
  if (serifFontData) {
    fonts.push({
      name: 'NotoSerifSC',
      data: serifFontData,
      weight: 400,
      style: 'normal',
    });
  }

  try {
    const response = new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            padding: '60px 80px',
          }}
        >
          {/* 顶部: 站点品牌名(「名」用书法体,英文用 Inter) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 32,
              color: '#e94560',
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            <span style={{ marginRight: 12, fontFamily: 'ZhiMangXing' }}>名</span>
            <span style={{ fontFamily: 'Inter' }}>ChineseName</span>
          </div>

          {/* 中部: 中文名大字 + 拼音 */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 220,
                color: '#ffffff',
                lineHeight: 1.1,
                textAlign: 'center',
                textShadow: '0 4px 20px rgba(233, 69, 96, 0.4)',
                /* satori 无逐字形回退：含书法字体缺失字的名字整名切宋体，否则字形被直接丢弃 */
                fontFamily: supportsCalligraphy(chineseName) ? 'ZhiMangXing' : 'NotoSerifSC',
              }}
            >
              {chineseName}
            </div>
            <div
              style={{
                fontSize: 48,
                color: '#a8b2d1',
                marginTop: 24,
                letterSpacing: 4,
                fontFamily: 'Inter',
              }}
            >
              {pinyin}
            </div>
          </div>

          {/* 底部: 英文名 + 引导文案 */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              borderTop: '2px solid rgba(233, 69, 96, 0.3)',
              paddingTop: 24,
              width: '100%',
            }}
          >
              <div style={{ fontSize: 28, color: '#e94560', fontWeight: 600, fontFamily: 'Inter' }}>
                {englishName}
              </div>
              <div style={{ fontSize: 20, color: '#8892b0', marginTop: 8, fontFamily: 'Inter' }}>
                Discover Your Chinese Name · getyourchinesename.com
              </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts,
      }
    );
    // P1 修复: 名字数据不变,长期缓存以避免每次分享预览都触发 D1 查询 + 字体加载
    response.headers.set(
      'Cache-Control',
      'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400'
    );
    return response;
  } catch (err) {
    console.error('OG image generation failed:', err);
    return redirectToFallback();
  }
}

/**
 * 兜底: 重定向到静态 OG 图。
 * 爬虫会跟随 302 拿到 og-card.jpg。
 */
function redirectToFallback(): Response {
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/images/og-card.jpg',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
