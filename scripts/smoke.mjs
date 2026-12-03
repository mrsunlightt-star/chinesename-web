#!/usr/bin/env node
/**
 * 部署后 smoke 检查。
 *
 * 为什么需要它：这个项目 push main 就直接改生产，没有 staging、没有 canary、
 * 没有自动回滚，CI 里也只有 lint + tsc 两道门。构建通过但运行时报错时，
 * 唯一能发现问题的就是在真实域名上打一遍关键路径。
 *
 * 用法：
 *   node scripts/smoke.mjs                      # 打生产域名
 *   node scripts/smoke.mjs http://localhost:8788 # 打本地 wrangler dev
 *
 * 退出码：0 = 全部通过（warn 不影响）；1 = 有 fail。
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const BASE = (process.argv[2] || 'https://getyourchinesename.com').replace(/\/$/, '');

/**
 * 博客 slug 从语言包读，不在脚本里再抄一份。
 * 历史上 sitemap 与路由各存一份 slug 清单，新增文章时漏改一处就丢一个长尾入口；
 * smoke 如果也抄一份，就变成了第三个会漂移的副本。
 */
const EXPECTED_SLUGS = Object.keys(
  JSON.parse(readFileSync(join(ROOT, 'messages', 'en.json'), 'utf8')).blog.posts
);

/** 超过这个时间算失败（Workers 冷启动 + D1 首次查询留余量） */
const TIMEOUT_MS = 30_000;

const results = [];

/**
 * 全局看门狗。单个请求有自己的 AbortController，但如果某个 await 卡在
 * 更底层（DNS / TLS 握手），abort 不一定能挽回。CI 里宁可显式失败，
 * 也不要挂到 job 超时（那样没有任何诊断信息）。
 */
setTimeout(() => {
  console.error('\n[smoke] 超时：90s 内未完成，强制退出');
  process.exit(1);
}, 90_000).unref();

/**
 * 边缘防护判定。
 *
 * GitHub Actions 的机房 IP 会被 Cloudflare 的机器人防护直接 403（连首页都是），
 * 这时 smoke 拿到的全是 403 —— 它说明的是「runner 被拦了」，不是「部署坏了」。
 * 早先把这批 403 当失败，导致部署明明成功、CI 却全红，反而淹没真正的问题。
 * 现在只要首页被判定为边缘拦截，就整体标记 skipped 而不是 fail。
 */
let edgeBlocked = false;

function looksLikeEdgeBlock(status, headers, body) {
  if (status !== 403 && status !== 503) return false;
  const mitigated = (headers.get('cf-mitigated') || '').toLowerCase();
  if (mitigated.includes('challenge') || mitigated.includes('block')) return true;
  // 没有 cf-mitigated 时退一步看特征：Cloudflare 的拦截页会自带 cf-ray 与品牌文案
  const hasCfRay = Boolean(headers.get('cf-ray'));
  const isChallengePage =
    body.includes('cf-error-details') ||
    body.includes('Attention Required') ||
    body.includes('Just a moment') ||
    body.includes('Enable JavaScript and cookies');
  return hasCfRay && isChallengePage;
}

function record(level, name, detail) {
  results.push({ level, name, detail });
  const icon = level === 'pass' ? '✓' : level === 'warn' ? '!' : '✗';
  const color = level === 'pass' ? '\x1b[32m' : level === 'warn' ? '\x1b[33m' : '\x1b[31m';
  console.log(`${color}${icon}\x1b[0m ${name}${detail ? ` — ${detail}` : ''}`);
}

async function fetchText(path, init = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE}${path}`, {
      redirect: 'manual',
      signal: controller.signal,
      ...init,
    });
    const body = await res.text();
    return { res, body };
  } finally {
    clearTimeout(timer);
  }
}

/** 断言 HTTP 状态码 + 可选的正文/头包含关系 */
async function expectOk(name, path, opts = {}) {
  const { status = 200, contains = [], headers = [], init } = opts;
  try {
    const { res, body } = await fetchText(path, init);
    if (looksLikeEdgeBlock(res.status, res.headers, body)) {
      edgeBlocked = true;
      record('warn', name, `HTTP ${res.status} —— 边缘拦截（cf-ray 存在），不是部署问题`);
      return null;
    }
    const problems = [];
    if (res.status !== status) problems.push(`状态码 ${res.status}，期望 ${status}`);
    for (const needle of contains) {
      if (!body.includes(needle)) problems.push(`正文缺 "${needle}"`);
    }
    for (const h of headers) {
      if (!(res.headers.get(h) || '').length) problems.push(`缺响应头 ${h}`);
    }
    if (problems.length) {
      record('fail', name, `${BASE}${path} → ${problems.join('；')}`);
      return null;
    }
    record('pass', name);
    return { res, body };
  } catch (err) {
    record('fail', name, `${BASE}${path} 请求失败: ${err.message}`);
    return null;
  }
}

/** 只警告不算失败的检查（例如依赖外部配置的 webhook） */
async function expectAnyStatus(name, path, allowed, init) {
  try {
    const { res, body } = await fetchText(path, init);
    if (looksLikeEdgeBlock(res.status, res.headers, body)) {
      edgeBlocked = true;
      record('warn', name, `HTTP ${res.status} —— 边缘拦截，跳过判定`);
      return null;
    }
    if (allowed.includes(res.status)) {
      record('pass', name, `HTTP ${res.status}`);
    } else {
      record('warn', name, `HTTP ${res.status}，期望 ${allowed.join('/')}`);
    }
    return res.status;
  } catch (err) {
    record('warn', name, `请求失败: ${err.message}`);
    return null;
  }
}

async function main() {
  console.log(`\n=== smoke @ ${BASE} ===\n`);

  // ── 1. 页面可用性 ────────────────────────────────────────────────
  const home = await expectOk('首页 /', '/', {
    headers: ['content-security-policy', 'strict-transport-security'],
  });

  // CSP 是新旧构建的指纹：object-src / frame-ancestors 这批收紧只有较新的
  // 构建才有。缺失通常意味着「构建成功但部署的是旧产物」。
  if (home) {
    const csp = home.res.headers.get('content-security-policy') || '';
    const missing = ["object-src 'none'", "base-uri 'self'", "frame-ancestors"]
      .filter((d) => !csp.includes(d));
    if (missing.length) {
      record('fail', 'CSP 完整性', `缺少 ${missing.join(' / ')} —— 线上疑似旧构建`);
    } else {
      record('pass', 'CSP 完整性');
    }
    const pp = home.res.headers.get('permissions-policy') || '';
    if (!pp.includes('payment=')) {
      record('warn', 'Permissions-Policy', '缺少 payment= 指令（旧构建）');
    } else {
      record('pass', 'Permissions-Policy');
    }
  }

  await expectOk('生成页 /generate', '/generate');
  await expectOk('定价页 /pricing', '/pricing');
  await expectOk('博客列表 /blog', '/blog');
  await expectOk('多语言首页 /de', '/de');

  // ── 2. SEO 装置 ─────────────────────────────────────────────────
  await expectOk('robots.txt', '/robots.txt', { contains: ['Sitemap:'] });

  const sitemap = await expectOk('sitemap.xml', '/sitemap.xml', { contains: ['<urlset'] });
  let knownNameId = null;
  if (sitemap) {
    // blog slug 与语言包必须一致：历史上新增文章时漏改 sitemap，白丢一个长尾入口
    const missing = EXPECTED_SLUGS.filter((s) => !sitemap.body.includes(`/blog/${s}`));
    if (missing.length) {
      record('fail', 'sitemap 收录博客', `缺少 ${missing.join(', ')}`);
    } else {
      record('pass', 'sitemap 收录博客', `${EXPECTED_SLUGS.length} 篇全部在列`);
    }

    const ids = [...sitemap.body.matchAll(/\/result\/([A-Za-z0-9_-]{6,64})/g)].map((m) => m[1]);
    knownNameId = ids[0] || null;
    if (!knownNameId) {
      record('warn', 'sitemap 收录名字页', '没有 result 条目（D1 可能为空）');
    } else {
      record('pass', 'sitemap 收录名字页', `首个 id ${knownNameId}`);
    }
  }

  // ── 3. 名字结果页与 API ──────────────────────────────────────────
  if (knownNameId) {
    await expectOk('结果页 /result/[id]', `/result/${knownNameId}`);
    const api = await expectOk('API /api/names/[id]', `/api/names/${knownNameId}`, {
      contains: ['"success":true'],
    });
    if (api && api.body.includes('birthDate')) {
      record('warn', '隐私：公开响应含 birthDate', '生日不应出现在公开命中的响应里');
    }

    // ── 4. OG 图（曾经全线 500：satori 无法解析 WOFF2 且异常发生在响应流里）──
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      const res = await fetch(`${BASE}/api/og?nameId=${knownNameId}`, {
        redirect: 'manual',
        signal: controller.signal,
      });
      clearTimeout(timer);
      const type = res.headers.get('content-type') || '';
      if (res.status === 200 && type.startsWith('image/png')) {
        record('pass', 'OG 动态图 /api/og', `image/png ${res.headers.get('content-length') || '?'}B`);
      } else if (res.status === 302) {
        record('warn', 'OG 动态图 /api/og', '302 回退到静态图（可用但非动态生成）');
      } else {
        record('fail', 'OG 动态图 /api/og', `HTTP ${res.status} ${type}`);
      }
    } catch (err) {
      record('fail', 'OG 动态图 /api/og', `请求失败: ${err.message}`);
    }
  }

  // ── 5. soft 404：不存在的名字页必须 noindex ──────────────────────
  const soft404 = await expectOk('不存在的名字页可访问', '/result/smoke-test-no-such-id', {
    contains: ['noindex'],
  });
  if (soft404) record('pass', 'soft 404 已标记 noindex');

  // ── 6. 鉴权边界 ─────────────────────────────────────────────────
  await expectOk('未登录不可下单', '/api/paypal/create', {
    status: 401,
    init: { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"tier":"day_pass"}' },
  });
  await expectOk('未登录不可读收藏', '/api/favorites', { status: 401 });

  // ── 7. 两个 webhook（503 = 密钥没配，补偿授权与注销清理会静默失效）──
  const paypalWebhook = await expectAnyStatus(
    'PayPal webhook 已配置',
    '/api/paypal/webhook',
    [400],
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }
  );
  if (paypalWebhook === 503) {
    record('warn', 'PayPal webhook', '503 = PAYPAL_WEBHOOK_ID 未上传，支付补偿授权不可用');
  }

  const clerkWebhook = await expectAnyStatus(
    'Clerk webhook 已配置',
    '/api/webhooks/clerk',
    [400],
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }
  );
  if (clerkWebhook === 503) {
    record('warn', 'Clerk webhook', '503 = CLERK_WEBHOOK_SECRET 未上传，注销清理不可用');
  }

  // ── 8. 跨站写接口防护 ───────────────────────────────────────────
  const crossOrigin = await expectAnyStatus(
    '跨站 POST /api/generate 被拒',
    '/api/generate',
    [403],
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' },
      body: '{"englishName":"x","gender":"neutral","categories":[]}',
    }
  );
  if (crossOrigin === 429) {
    record('warn', '跨站写防护', '返回 429（额度耗尽先于同源校验），未能确认 request-guard 生效');
  }

  // ── 9. TTS 代理白名单 ───────────────────────────────────────────
  await expectAnyStatus('TTS 正常朗读', '/api/tts?text=%E6%9D%8E', [200]);
  const ttsInjection = await expectAnyStatus(
    'TTS 拒绝脚本字符',
    '/api/tts?text=%3Cscript%3Ealert(1)%3C%2Fscript%3E',
    [400]
  );
  if (ttsInjection === 200) {
    record('fail', 'TTS 字符白名单', '<script> 被接受并转发给上游，旧构建未修');
  }

  // ── 汇总 ────────────────────────────────────────────────────────
  const fails = results.filter((r) => r.level === 'fail');
  const warns = results.filter((r) => r.level === 'warn');

  if (edgeBlocked) {
    // 被拦时所有断言都不可信，不要用它判断部署成败
    console.log(
      `\n=== 边缘防护拦截了本机，本次 smoke 无效（${results.length} 项）===\n` +
        'Cloudflare 对机房 IP（GitHub Actions）返回 403，无法从 CI 侧观测真实响应。\n' +
        '请在本地/白名单出口执行 `npm run smoke` 作为发布验收。\n'
    );
    process.exit(0);
  }

  console.log(`\n=== ${results.length} 项：${results.length - fails.length - warns.length} 通过，${warns.length} 警告，${fails.length} 失败 ===\n`);

  if (fails.length) {
    console.log('失败项：');
    for (const f of fails) console.log(`  ✗ ${f.name} — ${f.detail}`);
    process.exit(1);
  }

  // Node 的 fetch 会保留 keep-alive 连接，事件循环不会自然退出 ——
  // 不显式 exit 的话，CI 里这步会一直挂到 job 超时（本地表现为「跑完了但不返回」）。
  process.exit(0);
}

main().catch((err) => {
  console.error('smoke 脚本自身异常：', err);
  process.exit(1);
});
