import { ImageResponse } from 'next/og';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { getD1Database } from '@/lib/cloudflare';
import { supportsCalligraphy } from '@/lib/calligraphy';

/** 与 /api/names/[id] 完全一致的 name_id 白名单（16 位十六进制或老 base64 派生串） */
const NAME_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;

export const dynamic = 'force-dynamic';

/**
 * 动态 OG 图端点: /api/og?nameId=xxx
 *
 * 根据名字生成 1200×630 的 PNG，用于社交平台分享预览。
 *
 * ── 字体策略（这里连续踩过四个坑，改之前先读完）──────────────────────
 *
 * 1. **必须用 TTF，不能用 WOFF2**。satori 的字体解析器只认
 *    TrueType / OpenType / WOFF 三种签名，WOFF2 直接抛
 *    `Unsupported OpenType signature wOF2`。浏览器继续用 WOFF2（体积小），
 *    OG 用 `scripts/build-og-fonts.py` 转出的 TTF。
 *
 * 2. **可变字体要固化字重**。带 fvar/gvar 的字体在 satori 里解析崩溃
 *    （TypeError: reading '265'），症状同样是静默 302。
 *
 * 3. **体积直接决定请求成败**。Cloudflare Workers 有 CPU/内存硬限额，
 *    字体解析 + 光栅化都算在里面。早期把浏览器用的完整书法子集（2038 字形）
 *    整包喂给 satori，本地正常、线上偶发 503 `error code: 1102`（资源超限）。
 *    现在只用「名字真正可能出现的字」的子集（约 273KB）。
 *
 * 4. **缺字靠 font-family 栈逐字回退，不能整名切换**。satori 没有自动字形
 *    回退，但会按 font-family 列表逐字符找第一个拥有该字形的字体。
 *    所以名字节点写 `ZhiMangXing, NotoSerifSC`：书法体有的字用书法，
 *    缺的字（当前只有「洺」）自动落到 2KB 的宋体子集上。
 *    早期实现是「整名切宋体」，一个生僻字会把整个名字的书法感打掉。
 *
 * 5. **只加载这次真的会用到的字体**。satori 会把每个 font 解析成字形表，
 *    内存开销远大于文件体积。无条件加载四份字体时，线上仍会偶发 503
 *    （CPU/内存临界，重试即成功）。现在只按名字实际需要挑选：
 *    常规名字 = 拉丁 + 书法（2 份），只有含生僻字时才多带 2KB 的宋体子集，
 *    品牌角标直接复用名字字体栈。
 *
 * ── 渲染时机 ────────────────────────────────────────────────────────
 * `await imageResponse.arrayBuffer()` 把渲染提前到 try 内：ImageResponse 是
 * 延迟渲染的，直接 return 等于把 satori 异常推给响应流，那时已经发不出 302。
 *
 * ── 兜底 ────────────────────────────────────────────────────────────
 * 任何一步失败都 302 到静态 og-card.jpg，并通过 `x-og-fallback` 响应头
 * 说明原因（这类静默降级以前只能翻 Workers tail 才能看到）。
 */

/** 字体分片清单（由 scripts/build-og-fonts.py 生成）：码位 → 分片文件 */
interface FontManifest {
  chunkSize: number;
  chunks: Array<{ file: string; codepoints: number[] }>;
}

const FONT_FALLBACK = { path: '/fonts/og-fallback.ttf', family: 'NotoSerifSC' } as const;
const FONT_LATIN = { path: '/fonts/og-latin.ttf', family: 'Inter' } as const;
const FONT_MANIFEST_PATH = '/fonts/og-manifest.json';

/** 书法体分片在 satori 里的 family 前缀，实际用 `${prefix}-${index}` */
const CALLIGRAPHY_FAMILY_PREFIX = 'ZhiMangXing';

/** OG 图里写死的中文文案（品牌角标），需要和名字一起参与分片选择 */
const BRAND_CHARS = ['名'];

/**
 * 字体二进制模块级缓存。
 * Workers isolate 复用模块作用域，同一 isolate 内只做一次读取。
 * 字体文件内容不变，缓存安全；加载失败不写缓存。
 */
const fontCache = new Map<string, ArrayBuffer>();

/** 字体分片清单模块级缓存（同一 isolate 只解析一次） */
let manifestCache: FontManifest | null = null;

/** satori 只接受这几种字体容器签名 */
function isSupportedFontSignature(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 4) return false;
  const tag = new TextDecoder('latin1').decode(new Uint8Array(buffer, 0, 4));
  return tag === '\u0000\u0001\u0000\u0000' || tag === 'true' || tag === 'OTTO' || tag === 'wOFF';
}

/**
 * 读取 public/ 下的静态资源。
 *
 * 优先走 Workers Assets 绑定（`env.ASSETS.fetch`）—— 进程内直读，不发外部请求。
 * 线上踩过的坑：用 `fetch(new URL(path, request.url))` 让 Worker 反向请求自己的
 * 公网域名，会被 Cloudflare 边缘的机器人防护拦掉。本地 wrangler dev 没有这层
 * 防护，所以完全测不出来，只有线上表现为「字体全加载失败 → 静默退静态图」。
 */
async function fetchAsset(request: Request, path: string): Promise<Response | null> {
  try {
    const assets = (getCloudflareContext().env as Record<string, unknown>).ASSETS as
      | { fetch: (input: Request) => Promise<Response> }
      | undefined;
    if (assets && typeof assets.fetch === 'function') {
      return await assets.fetch(new Request(new URL(path, request.url)));
    }
  } catch {
    // 没有 Cloudflare 上下文（node 运行时 / 单测），回退到网络请求
  }
  try {
    return await fetch(new URL(path, request.url));
  } catch (err) {
    console.error(`OG asset fetch failed (${path}):`, err);
    return null;
  }
}

/** 读取字体二进制（带 isolate 内缓存 + 容器签名校验） */
async function loadFont(request: Request, path: string): Promise<ArrayBuffer | null> {
  const cached = fontCache.get(path);
  if (cached) return cached;

  const res = await fetchAsset(request, path);
  if (!res?.ok) {
    console.error(`OG font ${path} returned ${res?.status ?? 'no-response'}`);
    return null;
  }

  const data = await res.arrayBuffer();
  if (!isSupportedFontSignature(data)) {
    // 明确区分「文件不存在」与「格式不被 satori 支持」，避免下次再误换成 WOFF2
    console.error(`OG font ${path} is not a TTF/OTF/WOFF container (satori cannot parse it)`);
    return null;
  }
  fontCache.set(path, data);
  return data;
}

/** 读取字体分片清单 */
async function loadManifest(request: Request): Promise<FontManifest | null> {
  if (manifestCache) return manifestCache;
  try {
    const res = await fetchAsset(request, FONT_MANIFEST_PATH);
    if (!res?.ok) {
      console.error(`OG manifest ${FONT_MANIFEST_PATH} returned ${res?.status ?? 'no-response'}`);
      return null;
    }
    manifestCache = (await res.json()) as FontManifest;
    return manifestCache;
  } catch (err) {
    console.error('OG manifest load failed:', err);
    return null;
  }
}

/**
 * 选出这个名字需要加载的书法分片。
 *
 * satori 的内存/CPU 开销与「字体里的字形数量」成正比，与文件体积关系不大。
 * 整包 493 字形时，冷 isolate 上的渲染会偶发撞上 Workers 的硬限额
 * （503 / error code 1102）；只加载名字实际用到的 1–2 片就稳了。
 */
function pickChunks(manifest: FontManifest, chars: string[]): number[] {
  const codepoints = new Set(chars.map((c) => c.codePointAt(0) ?? 0));
  const picked = new Set<number>();
  manifest.chunks.forEach((chunk, index) => {
    if (chunk.codepoints.some((cp) => codepoints.has(cp))) picked.add(index);
  });
  return [...picked];
}

/**
 * Cloudflare 的 Cache API。
 *
 * 光靠 `Cache-Control: s-maxage` 不会让 Worker 的响应进入边缘缓存 ——
 * 那只是告诉下游 CDN「可以缓存」，而 Workers 响应默认不进 CDN 缓存层。
 * 结果就是每次社交平台抓分享卡片、每个用户打开结果页的 og:image，
 * 都在冷渲染一遍 PNG，这正是 503（1102）偶发的根源。
 *
 * 用 Cache API 显式存取：命中直接返回，不打 satori。
 * 注意 key 要包含 nameId，且只在运行时存在（node 环境下没有 caches）。
 */
function getCache(): Cache | null {
  try {
    // Workers 在 globalThis.caches 上提供 CacheStorage，`default` 是它的默认桶；
    // DOM 类型里没有这个属性，故用 unknown 收窄而不是 any 绕类型。
    const store = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    return store?.default ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const nameId = url.searchParams.get('nameId');

  if (!nameId) {
    return redirectToFallback('missing-name-id');
  }

  // 与 /api/names/[id] 使用同一条格式约束（16 位十六进制，或老记录的
  // base64 派生串）。之前只截了长度，任意 100 字符以内的字符串都会走到
  // D1 查询，等于给 OG 图端点留了一个无成本的存在性探测接口。
  if (!NAME_ID_RE.test(nameId)) {
    return redirectToFallback('bad-name-id');
  }

  let chineseName: string | null = null;
  let pinyin: string | null = null;
  let englishName: string | null = null;

  try {
    const db = await getD1Database();
    if (db) {
      const row = (await db
        .prepare(`SELECT chinese_name, pinyin, english_name FROM names WHERE name_id = ?`)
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
    console.error('OG D1 lookup failed:', err);
  }

  if (!chineseName || !pinyin) {
    return redirectToFallback('name-not-found');
  }

  // 缓存键只含 nameId（忽略其他 query，避免 ?utm= 之类打散缓存）
  const cache = getCache();
  const cacheKey = new Request(`https://og-cache.local/${encodeURIComponent(nameId)}`, {
    method: 'GET',
  });

  if (cache) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) {
        const cachedBody = await hit.arrayBuffer();
        return new Response(cachedBody, {
          headers: {
            'Content-Type': 'image/png',
            'Cache-Control':
              'public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800, stale-if-error=86400',
            'x-og-cache': 'hit',
          },
        });
      }
    } catch (err) {
      // 缓存读失败不影响主流程，继续渲染
      console.warn('OG cache read failed:', err);
    }
  }

  // 名字里任一字不在书法覆盖表内 → 整名统一走宋体，避免单字混排
  const nameUsesCalligraphy = supportsCalligraphy(chineseName);
  const needsFallback = !nameUsesCalligraphy;

  const manifest = await loadManifest(request);
  if (!manifest) {
    return redirectToFallback('no-font-manifest');
  }

  // 只加载名字里每个字所在的那 1–2 个分片
  const chunkIndexes = pickChunks(manifest, [...chineseName, ...BRAND_CHARS]);
  const [latinFont, fallbackFont, ...chunkData] = await Promise.all([
    loadFont(request, FONT_LATIN.path),
    needsFallback ? loadFont(request, FONT_FALLBACK.path) : Promise.resolve(null),
    ...chunkIndexes.map((index) => loadFont(request, `/fonts/${manifest.chunks[index].file}`)),
  ]);

  const fonts: Array<{ name: string; data: ArrayBuffer; weight: 400; style: 'normal' }> = [];
  const addFont = (family: string, data: ArrayBuffer | null) => {
    if (data) fonts.push({ name: family, data, weight: 400, style: 'normal' });
  };

  addFont(FONT_LATIN.family, latinFont as ArrayBuffer | null);
  // 分片各自注册为独立 family，名字节点把它们按顺序列进 font-family 栈
  const chunkFamilies: string[] = [];
  chunkIndexes.forEach((index, position) => {
    const family = `${CALLIGRAPHY_FAMILY_PREFIX}-${index}`;
    addFont(family, (chunkData[position] as ArrayBuffer | null) ?? null);
    if (chunkData[position]) chunkFamilies.push(family);
  });
  addFont(FONT_FALLBACK.family, fallbackFont as ArrayBuffer | null);

  // 没有中文字体时宁可回退静态图：satori 会把所有汉字丢掉，产出一张只有背景色的废图
  if (chunkFamilies.length === 0 && !fallbackFont) {
    console.error('OG aborted: no Chinese font could be loaded');
    return redirectToFallback('no-cjk-font');
  }

  const latinFamily = FONT_LATIN.family;
  // 整名有缺字时不拼接书法分片，整名落宋体，避免同名字符混排
  const nameFamily = nameUsesCalligraphy
    ? [...chunkFamilies, FONT_FALLBACK.family].join(', ')
    : FONT_FALLBACK.family;
  // 品牌角标「名」始终用书法分片
  const brandFamily = [...chunkFamilies, FONT_FALLBACK.family].join(', ');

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
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            <span style={{ marginRight: 12, fontFamily: brandFamily }}>名</span>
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
                fontSize: 200,
                color: '#ffffff',
                lineHeight: 1.1,
                textAlign: 'center',
                // 曾经的 `textShadow: '0 4px 20px ...'` 是这台机器的性能杀手：
                // satori 对 220px 汉字做 20px 半径模糊，等于对每个字形的位图
                // 区域再算一遍高斯，是 /api/og 偶发 503（1102）的主要来源。
                // 换成固定色描边感的 1px 偏移（不触发模糊路径）。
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

    // 关键：把渲染提前到这里。ImageResponse 延迟渲染，直接 return 会让
    // satori 的异常发生在响应流已开始之后，那时发不出 302，只能 500/1102。
    const png = await imageResponse.arrayBuffer();

    // 写回边缘缓存（失败不影响响应）
    if (cache) {
      try {
        await cache.put(
          cacheKey,
          new Response(png, {
            headers: {
              'Content-Type': 'image/png',
              'Cache-Control': 'public, max-age=604800',
            },
          })
        );
      } catch (err) {
        console.warn('OG cache write failed:', err);
      }
    }

    return new Response(png, {
      headers: {
        'Content-Type': 'image/png',
        // 名字数据不变，长期缓存（边缘 + 浏览器）。
        // 渲染一次成本不低，s-maxage 让 Cloudflare 边缘接住重复请求，
        // stale-while-revalidate 保证缓存过期时先返回旧图、后台再生成，
        // 用户不会因为后台渲染排队而看到 503。
        'Cache-Control':
          'public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800, stale-if-error=86400',
        'x-og-cache': 'miss',
      },
    });
  } catch (err) {
    console.error('OG image generation failed:', err);
    return redirectToFallback('render-error');
  }
}

/**
 * 兜底: 重定向到静态 OG 图（爬虫会跟随 302 拿到 og-card.jpg）。
 *
 * `reason` 同时写进 `x-og-fallback`。这类静默降级以前只能翻 Workers tail
 * 才能发现，而这个端点先长期 500、之后又长期静默 302，全靠猜。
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
