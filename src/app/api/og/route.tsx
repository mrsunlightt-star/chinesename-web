import { ImageResponse } from 'next/og';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { getD1Database } from '@/lib/cloudflare';
import { supportsCalligraphy } from '@/lib/calligraphy';

export const dynamic = 'force-dynamic';

/**
 * 动态 OG 图端点: /api/og?nameId=xxx
 *
 * 根据名字生成 1200×630 的 PNG,用于社交平台分享时的预览图。
 *
 * ── 字体策略（这里踩过两次坑，改之前先读完）────────────────────────────
 *
 * 1. **必须用 TTF，不能用 WOFF2**。
 *    浏览器侧用的是 WOFF2（体积小，正确），但 satori 的字体解析器只认
 *    TrueType(0x00010000) / OpenType('OTTO') / WOFF('wOFF') 三种签名。
 *    喂 WOFF2 会抛 `Unsupported OpenType signature wOF2`。
 *    因为 `ImageResponse` 是延迟渲染（响应体被读取时才跑 satori），这个异常
 *    发生在 HTTP 响应已经开始之后，路由里的 try/catch 根本抓不住 ——
 *    线上表现就是 `/api/og` 全线 500（error code 1101），连 302 兜底都走不到。
 *    OG 字体由 `scripts/build-og-fonts.py` 从同名 WOFF2 转出，见 `public/fonts/og-*.ttf`。
 *
 * 2. **satori 没有逐字形回退**。指定字体缺字时该字符被直接丢弃，不报错、
 *    不画豆腐块。所以每个文本节点都要显式写 fontFamily，且中文名要按
 *    `supportsCalligraphy()` 判断：书法子集缺字时整名切宋体。
 *
 * ── 渲染时机 ────────────────────────────────────────────────────────
 * 用 `await response.arrayBuffer()` 把渲染提前到 try/catch 内部，任何渲染期
 * 异常都能落到 302 兜底。直接 return ImageResponse 等于把异常丢给响应流。
 *
 * ── 兜底 ────────────────────────────────────────────────────────────
 * D1 不可用 / nameId 不存在 / 字体加载失败 / 渲染失败 → 302 到静态 og-card.jpg。
 */

/** 字体文件在 public/ 下的路径与 satori 里的 family 名 */
const FONT_CALLIGRAPHY = { path: '/fonts/og-calligraphy.ttf', family: 'ZhiMangXing' } as const;
const FONT_SERIF = { path: '/fonts/og-serif.ttf', family: 'NotoSerifSC' } as const;
const FONT_LATIN = { path: '/fonts/og-latin.ttf', family: 'Inter' } as const;
/** 品牌角标「名」的微子集（2.4KB），保证兜底宋体时品牌字仍是书法体 */
const FONT_BRAND = { path: '/fonts/og-brand.ttf', family: 'ZhiMangXingBrand' } as const;

/**
 * 字体二进制模块级缓存。
 * Workers isolate 在处理多个请求时会复用模块作用域，缓存后同一 isolate 内
 * 只做一次 subrequest。字体文件内容不变，缓存安全；加载失败不写缓存。
 */
const fontCache = new Map<string, ArrayBuffer>();

/** satori 只接受这几种字体容器签名 */
function isSupportedFontSignature(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 4) return false;
  const tag = new TextDecoder('latin1').decode(new Uint8Array(buffer, 0, 4));
  return tag === '\u0000\u0001\u0000\u0000' || tag === 'true' || tag === 'OTTO' || tag === 'wOFF';
}

/**
 * 读取 public/ 下的字体。
 *
 * 优先走 Workers Assets 绑定（`env.ASSETS.fetch`）：这是本进程内的直接读取，
 * 不发外部网络请求。线上踩过的坑是——用 `fetch(new URL(path, request.url))`
 * 让 Worker 反向请求自己的公网域名，这类请求会被 Cloudflare 边缘的
 * 机器人防护当成匿名子请求拦掉（本地 wrangler dev 里完全正常，所以测不出来），
 * 结果是所有字体都加载失败、OG 图静默退化成静态兜底图。
 */
async function loadFont(request: Request, path: string): Promise<ArrayBuffer | null> {
  const cached = fontCache.get(path);
  if (cached) return cached;

  try {
    let fontRes: Response | null = null;

    try {
      const assets = (getCloudflareContext().env as Record<string, unknown>).ASSETS as
        | { fetch: (input: Request) => Promise<Response> }
        | undefined;
      if (assets && typeof assets.fetch === 'function') {
        fontRes = await assets.fetch(new Request(new URL(path, request.url)));
      }
    } catch {
      // 没有 Cloudflare 上下文（node 运行时 / 单测），回退到网络请求
    }

    if (!fontRes) {
      fontRes = await fetch(new URL(path, request.url));
    }

    if (!fontRes.ok) {
      // 部署产物里缺字体文件时最常见的原因：public/ 下文件没进 assets
      console.error(`OG font ${path} returned ${fontRes.status}`);
      return null;
    }
    const data = await fontRes.arrayBuffer();
    if (!isSupportedFontSignature(data)) {
      // 明确区分「文件不存在」与「格式不被 satori 支持」，避免下次再误换成 WOFF2
      console.error(`OG font ${path} is not a TTF/OTF/WOFF container (satori cannot parse it)`);
      return null;
    }
    fontCache.set(path, data);
    return data;
  } catch (err) {
    console.error(`OG font load failed (${path}):`, err);
    return null;
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const nameId = url.searchParams.get('nameId');

  if (!nameId) {
    return redirectToFallback('missing-name-id');
  }

  // 校验 nameId 长度，与 /api/names/[id] 保持一致，避免超长输入消耗查询/渲染资源
  if (nameId.length > 100) {
    return redirectToFallback('name-id-too-long');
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
    // D1 不可用时记录日志，便于运维发现配置问题
    console.error('OG D1 lookup failed:', err);
  }

  if (!chineseName || !pinyin) {
    return redirectToFallback('name-not-found');
  }

  const useCalligraphy = supportsCalligraphy(chineseName);

  // 只加载这次真正要用的字体：书法体正常时不必拉 389KB 的宋体兜底；
  // 走宋体时书法全子集也不需要，只取 2.4KB 的品牌字微子集。
  const [latinFont, nameFont, brandFont] = await Promise.all([
    loadFont(request, FONT_LATIN.path),
    loadFont(request, (useCalligraphy ? FONT_CALLIGRAPHY : FONT_SERIF).path),
    loadFont(request, FONT_BRAND.path),
  ]);

  const fonts: Array<{
    name: string;
    data: ArrayBuffer;
    weight: 400;
    style: 'normal';
  }> = [];

  if (latinFont) {
    fonts.push({ name: FONT_LATIN.family, data: latinFont, weight: 400, style: 'normal' });
  }
  if (nameFont) {
    fonts.push({
      name: useCalligraphy ? FONT_CALLIGRAPHY.family : FONT_SERIF.family,
      data: nameFont,
      weight: 400,
      style: 'normal',
    });
  }
  if (brandFont) {
    fonts.push({ name: FONT_BRAND.family, data: brandFont, weight: 400, style: 'normal' });
  }

  // 没有可用字体时宁可回退静态图：satori 会把所有文字丢掉，产出一张只有背景色的废图
  if (fonts.length === 0) {
    console.error('OG aborted: no usable font could be loaded');
    return redirectToFallback('no-usable-font');
  }

  const nameFamily = useCalligraphy ? FONT_CALLIGRAPHY.family : FONT_SERIF.family;
  const latinFamily = FONT_LATIN.family;

  try {
    const imageResponse = new ImageResponse(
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
          {/* 顶部: 站点品牌名（「名」用书法体，英文用拉丁体） */}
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
            <span style={{ marginRight: 12, fontFamily: brandFont ? FONT_BRAND.family : nameFamily }}>
              名
            </span>
            <span style={{ fontFamily: latinFamily }}>ChineseName</span>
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
                fontFamily: nameFamily,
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
                fontFamily: latinFamily,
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
            <div style={{ fontSize: 28, color: '#e94560', fontWeight: 600, fontFamily: latinFamily }}>
              {englishName || 'ChineseName'}
            </div>
            <div style={{ fontSize: 20, color: '#8892b0', marginTop: 8, fontFamily: latinFamily }}>
              Discover Your Chinese Name · getyourchinesename.com
            </div>
          </div>
        </div>
      ),
      { width: 1200, height: 630, fonts }
    );

    // 关键：把渲染提前到这里。ImageResponse 是延迟渲染的，直接 return 等于把
    // satori 的异常推给响应流 —— 那时已经发不出 302，客户端只会拿到 500/1101。
    const png = await imageResponse.arrayBuffer();

    return new Response(png, {
      headers: {
        'Content-Type': 'image/png',
        // 名字数据不变，长期缓存
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      },
    });
  } catch (err) {
    console.error('OG image generation failed:', err);
    return redirectToFallback('render-error');
  }
}

/**
 * 兜底: 重定向到静态 OG 图。
 * 爬虫会跟随 302 拿到 og-card.jpg。
 *
 * `reason` 同时写进 `x-og-fallback` 响应头。线上排查这类"静默降级"时，
 * 日志要翻 Workers tail 才能看到，而响应头可以直接 curl 出来 ——
 * 这个端点此前长期 500、之后又长期静默 302，全靠猜。
 */
function redirectToFallback(reason: string): Response {
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/images/og-card.jpg',
      'Cache-Control': 'public, max-age=300',
      'x-og-fallback': reason,
    },
  });
}
