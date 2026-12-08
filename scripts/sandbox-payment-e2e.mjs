/**
 * PayPal 沙箱端到端支付验证。
 *
 * 目的：在**不花钱、不碰生产环境**的前提下，走一遍真实的
 *   建单 → 你在 sandbox 收银台点「确认付款」→ 捕获 → 发放会员
 * 全链路，并顺带验一次「别人的订单不能被别人捕获」。
 *
 * 与 npm run test:payment 的分工：
 *   test:payment        离线，验 SQL 语义（幂等、续费叠加、事务回滚）
 *   test:payment:sandbox 联网，验真实的 PayPal API 往返与发放入库
 *
 * 关键点（改这个脚本前先读）：
 * 1. 被验证的是**生产代码本身**：`src/lib/paypal-capture.ts` 的
 *    captureOrderAndGrant 与 `src/lib/premium-grant.ts` 原样加载，不复制
 *    任何一行业务逻辑。这里只负责「造订单」和「看结果」。
 * 2. D1 用一个临时 SQLite 文件 + 兼容层顶上（见 createD1），表结构来自
 *    src/db/schema.sql，所以能看出列漂移这类问题。
 * 3. 只 mock 一处网络：api.clerk.com。因为沙箱场景下没有真的 Clerk
 *    用户，metadata 同步必须打桩，否则会拿假密钥去真实接口。
 *    PayPal 的每一次调用都是**真请求**。
 * 4. 有硬闸门：PAYPAL_API_URL 不含 `sandbox` 就拒绝运行。绝不允许这个
 *    脚本对 live 端点建单——那是真的扣钱。
 *
 * 跑法：
 *   npm run test:payment:sandbox -- --check     只做离线自检，不联网
 *   npm run test:payment:sandbox                真跑（会打印一个 sandbox 付款链接）
 *
 * 需要的环境变量（放在 .env.paypal-sandbox.local，该文件已被 .gitignore 覆盖）：
 *   PAYPAL_SANDBOX_CLIENT_ID
 *   PAYPAL_SANDBOX_CLIENT_SECRET
 */
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { registerHooks } from 'node:module';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SCHEMA = readFileSync(join(ROOT, 'src/db/schema.sql'), 'utf8');
const ENV_FILE = join(ROOT, '.env.paypal-sandbox.local');
const DB_FILE = join(ROOT, 'scratch', 'sandbox-payment.sqlite');

const SANDBOX_API = 'https://api-m.sandbox.paypal.com';
const argv = process.argv.slice(2);
const CHECK_ONLY = argv.includes('--check');
const KEEP_DB = argv.includes('--keep-db');
// --mock-paypal：本机起一个假的 Orders v2 端点，不需要任何凭据就能把
// captureOrderAndGrant 的完整链路（归属校验 → 金额校验 → 捕获 → 发放 → 幂等）
// 跑一遍。验的是本项目自己的代码；真实 PayPal 往返只有真跑才行。
const MOCK_PAYPAL = argv.includes('--mock-paypal');
// --order=<orderId>：复用一张**已经批准过**的订单，跳过建单与人工点确认。
// 用途：上一次跑在后面的步骤失败（比如凭据没传进去），订单已经 APPROVED
// 但还没扣款，此时不想再去 PayPal 点一遍。
const REUSE_ORDER_ID = (argv.find((a) => a.startsWith('--order=')) || '').slice('--order='.length);

// ───────────────────────── 断言与报告 ─────────────────────────
let pass = 0;
const failures = [];

function ok(cond, label, detail = '') {
  if (cond) {
    pass += 1;
    console.log(`  ✓ ${label}`);
  } else {
    failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
    console.log(`  ✗ ${label}${detail ? `\n      ${detail}` : ''}`);
  }
}

function eq(actual, expected, label) {
  ok(
    actual === expected,
    label,
    actual === expected ? '' : `期望 ${JSON.stringify(expected)}，实际 ${JSON.stringify(actual)}`
  );
}

function section(title) {
  console.log(`\n${title}`);
}

function mask(s) {
  if (!s) return '(空)';
  if (s.length <= 10) return `${s.slice(0, 3)}…(${s.length})`;
  return `${s.slice(0, 6)}…${s.slice(-4)} (len=${s.length})`;
}

// ───────────────────────── 配置读取 ─────────────────────────
/**
 * 极简 .env 解析。只认 KEY=VALUE（可带引号），不展开变量、不处理 export。
 * 故意不用 dotenv：这个项目零额外依赖，脚本也不该为读两个变量引入包。
 */
function parseEnvFile(path) {
  if (!existsSync(path)) return {};
  const out = {};
  for (const raw of readFileSync(path, 'utf8').split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim().replace(/^export\s+/, '');
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

/**
 * PayPal 的 client id / secret 是 base64 字符集，清洗规则与
 * src/lib/paypal.ts 里 getPayPalConfig() 完全一致——那边会剔除非
 * [A-Za-z0-9.\-_+=] 的字符，这里如果不清洗，自检通过但真跑会 401。
 */
function sanitize(v) {
  return (v || '').replace(/[^a-zA-Z0-9.\-_+=]/g, '');
}

function loadConfig() {
  const fileEnv = parseEnvFile(ENV_FILE);
  const clientId = sanitize(process.env.PAYPAL_SANDBOX_CLIENT_ID || fileEnv.PAYPAL_SANDBOX_CLIENT_ID);
  const clientSecret = sanitize(
    process.env.PAYPAL_SANDBOX_CLIENT_SECRET || fileEnv.PAYPAL_SANDBOX_CLIENT_SECRET
  );
  const apiUrl = (process.env.PAYPAL_API_URL || SANDBOX_API).trim();

  return { clientId, clientSecret, apiUrl, envFileExists: existsSync(ENV_FILE) };
}

/**
 * 硬闸门：只允许打 sandbox。
 * 生产端点 https://api-m.paypal.com 一旦进来就是真扣钱，必须直接拒绝。
 */
function assertSandboxOnly(config, { checkOnly = false, mock = false } = {}) {
  const problems = [];
  if (mock) {
    // --mock-paypal 打的是本机 127.0.0.1 上的假端点，不可能扣钱。
    // 但仍然必须明确是 localhost，避免有人把 mock 标志配到真实域名上。
    if (!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(config.apiUrl)) {
      problems.push(`--mock-paypal 只允许打本机地址（当前 ${config.apiUrl}）`);
    }
    return problems;
  }
  if (!config.apiUrl.includes('sandbox')) {
    problems.push(`PAYPAL_API_URL 不是沙箱端点（当前 ${config.apiUrl}）——拒绝运行，避免真实扣款`);
  }
  // --check 不发网络请求，所以不要求凭据；真跑必须有
  if (!checkOnly && (!config.clientId || !config.clientSecret)) {
    problems.push(
      `缺少沙箱凭据：请把 PAYPAL_SANDBOX_CLIENT_ID / PAYPAL_SANDBOX_CLIENT_SECRET 写进 ${ENV_FILE.replace(ROOT, '.')}`
    );
  }
  return problems;
}

// ───────────────────────── D1 兼容层 ─────────────────────────
/** 判断一条 SQL 是否会返回行（决定走 .all() 还是 .run()） */
function returnsRows(sql) {
  const head = sql.trimStart().slice(0, 12).toUpperCase();
  if (head.startsWith('SELECT') || head.startsWith('PRAGMA') || head.startsWith('WITH')) return true;
  return /\bRETURNING\b/i.test(sql);
}

/**
 * 在 node:sqlite 上模拟 Cloudflare D1。
 * 与 scripts/test-premium-grant.mjs 里的同名函数保持一致——两处刻意重复，
 * 因为这里要跑真实网络、那里要保证纯离线，合并会让任一方都变难读。
 */
function createD1(sqlite) {
  class Stmt {
    constructor(sql, params = []) {
      this.sql = sql;
      this.params = params;
    }
    bind(...params) {
      return new Stmt(this.sql, params);
    }
    _all() {
      return sqlite.prepare(this.sql).all(...this.params);
    }
    async run() {
      if (returnsRows(this.sql)) {
        const rows = this._all();
        return { results: rows, success: true, meta: { changes: 0 } };
      }
      const r = sqlite.prepare(this.sql).run(...this.params);
      return {
        results: [],
        success: true,
        meta: { changes: Number(r.changes ?? 0), last_row_id: Number(r.lastInsertRowid ?? 0) },
      };
    }
    async first() {
      const rows = this._all();
      return rows.length > 0 ? rows[0] : null;
    }
    async all() {
      return { results: this._all(), success: true, meta: { changes: 0 } };
    }
  }

  return {
    prepare: (sql) => new Stmt(sql),
    async batch(statements) {
      sqlite.exec('BEGIN');
      try {
        const out = [];
        for (const s of statements) out.push(await s.run());
        sqlite.exec('COMMIT');
        return out;
      } catch (err) {
        sqlite.exec('ROLLBACK');
        throw err;
      }
    },
  };
}

function openDb() {
  if (!KEEP_DB) {
    try {
      rmSync(DB_FILE, { force: true });
      rmSync(`${DB_FILE}-wal`, { force: true });
      rmSync(`${DB_FILE}-shm`, { force: true });
    } catch {
      /* 首次运行本来就没有文件 */
    }
  }
  mkdirSync(dirname(DB_FILE), { recursive: true });
  const sqlite = new DatabaseSync(DB_FILE);
  sqlite.exec(SCHEMA);
  globalThis.DB = createD1(sqlite);
  return sqlite;
}

// ───────────────────────── 网络 mock（只拦 Clerk）─────────────────────────
let realFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = String(input);
  // 只接管 Clerk：沙箱测试里没有真实用户，metadata 同步必须打桩。
  // PayPal / 其他一切一律透传真实网络。
  if (url.includes('api.clerk.com')) {
    if (url.endsWith('/metadata') && (init?.method || 'GET') === 'PATCH') {
      return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return new Response(
      JSON.stringify({ email_addresses: [{ email_address: 'sandbox-buyer@example.com' }] }),
      { status: 200, headers: { 'content-type': 'application/json' } }
    );
  }
  return realFetch(input, init);
};

// ───────────────────────── 加载真实生产代码 ─────────────────────────
/**
 * 两个解析钩子，让 Node 直接 import 仓库里的 .ts：
 *   `@/...`                  → <repo>/src/...（补 .ts / .tsx / /index.ts）
 *   `@opennextjs/cloudflare` → 桩，getCloudflareContext() 抛错，
 *                              于是 getD1Database() 走它自带的 globalThis.DB 兜底
 */
function installHooks() {
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier === '@opennextjs/cloudflare') {
        return {
          url: new URL(
            `data:text/javascript,${encodeURIComponent(
              'export function getCloudflareContext() { throw new Error("no cloudflare context in sandbox e2e"); }'
            )}`
          ).href,
          shortCircuit: true,
          format: 'module',
        };
      }
      if (specifier.startsWith('@/')) {
        const base = join(ROOT, 'src', specifier.slice(2));
        for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')]) {
          try {
            readFileSync(candidate);
            return nextResolve(`file://${candidate}`, context);
          } catch {
            /* 继续试下一个 */
          }
        }
      }
      return nextResolve(specifier, context);
    },
  });
}

async function loadProduction() {
  installHooks();
  const capture = await import(`file://${join(ROOT, 'src/lib/paypal-capture.ts')}`);
  const pricing = await import(`file://${join(ROOT, 'src/lib/pricing.ts')}`);
  const paypal = await import(`file://${join(ROOT, 'src/lib/paypal.ts')}`);
  return {
    captureOrderAndGrant: capture.captureOrderAndGrant,
    PRICING: pricing.PRICING,
    // 只用来断言「生产代码看到的环境变量和本脚本一致」，不参与业务流程
    getPayPalConfig: paypal.getPayPalConfig,
  };
}

// ───────────────────────── PayPal 小工具（只用于「造订单」和「看状态」）─────────────────────────
async function getAccessToken(config) {
  const auth = Buffer.from(`${config.clientId}:${config.clientSecret}`).toString('base64');
  const res = await realFetch(`${config.apiUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) {
    throw new Error(`获取沙箱 access token 失败（${res.status}）：${await res.text()}`);
  }
  const data = await res.json();
  return data.access_token;
}

/**
 * 建一张**故意带指定 custom_id** 的订单。
 *
 * 注意这里没用 src/app/api/paypal/create 的代码：那个路由要先过 middleware
 * 的 Clerk 鉴权，脚本里没有浏览器会话。金额仍然从 PRICING 取，
 * 保证和被验证的链路看到的是同一份定价。
 */
async function createOrder(config, token, { tier, customId, amount, currency, description }) {
  const res = await realFetch(`${config.apiUrl}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'PayPal-Request-Id': `sandbox-e2e-${customId}-${tier}-${Date.now()}`,
    },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [
        { amount: { currency_code: currency, value: amount }, description, custom_id: customId },
      ],
      application_context: {
        brand_name: 'ChineseName',
        shipping_preference: 'NO_SHIPPING',
        user_action: 'PAY_NOW',
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`沙箱建单失败（${res.status}）：${await res.text()}`);
  }
  return res.json();
}

async function getOrder(config, token, orderId) {
  const res = await realFetch(`${config.apiUrl}/v2/checkout/orders/${orderId}`, {
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`查询订单失败（${res.status}）：${await res.text()}`);
  return res.json();
}

/** 轮询到订单被买家批准（APPROVED）或超时 */
async function waitForApproval(config, token, orderId, timeoutMs = 15 * 60 * 1000) {
  const deadline = Date.now() + timeoutMs;
  let last = '';
  while (Date.now() < deadline) {
    const order = await getOrder(config, token, orderId);
    if (order.status !== last) {
      last = order.status;
      process.stdout.write(`\r  订单状态：${order.status.padEnd(20)}`);
    }
    if (order.status === 'APPROVED') {
      process.stdout.write('\n');
      return order;
    }
    if (order.status === 'COMPLETED') {
      process.stdout.write('\n');
      return order;
    }
    if (['VOIDED', 'PAYER_ACTION_REQUIRED'].includes(order.status)) {
      process.stdout.write('\n');
      throw new Error(`订单进入 ${order.status}，无法继续`);
    }
    await new Promise((r) => setTimeout(r, 3000));
  }
  process.stdout.write('\n');
  throw new Error(`等待批准超时（${Math.round(timeoutMs / 60000)} 分钟）`);
}

function approveUrl(order) {
  const link = (order.links || []).find((l) => l.rel === 'approve' || l.rel === 'payer-action');
  return link ? link.href : `https://www.sandbox.paypal.com/checkoutnow?token=${order.id}`;
}

// ───────────────────────── 本地假 PayPal（--mock-paypal）─────────────────────────
/**
 * 一个只实现 Orders v2 最小子集的本地服务。
 *
 * 存在的意义：Sandbox 需要你先去 developer.paypal.com 建 app、拿 client id/secret、
 * 再建一个买家测试账号。如果那一步卡住，这个假端点能让**本项目自己的代码**
 * （归属校验、金额校验、捕获、发放、幂等）先跑通并被断言，代价是绕过 PayPal。
 *
 * 它刻意复刻了几条真实语义，否则测试会假绿：
 *   - capture 只接受 APPROVED；CREATED 直接 422
 *   - 同一张订单重复 capture 返回 422（真实 PayPal 也是这样）
 *   - GET 返回 purchase_units[0].amount 与 custom_id，捕获后附 payments.captures
 */
async function startMockPayPal() {
  const { createServer } = await import('node:http');
  const orders = new Map();
  const calls = [];
  let seq = 0;

  const json = (res, status, body) => {
    const payload = JSON.stringify(body);
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(payload);
  };

  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    const path = url.pathname;
    calls.push(`${req.method} ${path}`);

    if (path === '/v1/oauth2/token' && req.method === 'POST') {
      return json(res, 200, { access_token: 'mock-access-token', expires_in: 32400 });
    }

    if (path === '/v2/checkout/orders' && req.method === 'POST') {
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        const parsed = JSON.parse(body || '{}');
        const unit = parsed.purchase_units?.[0] || {};
        seq += 1;
        const id = `MOCKORDER${String(seq).padStart(9, '0')}`;
        orders.set(id, {
          id,
          status: 'CREATED',
          intent: 'CAPTURE',
          purchase_units: [
            {
              custom_id: unit.custom_id,
              amount: unit.amount,
              description: unit.description,
            },
          ],
        });
        json(res, 201, {
          ...orders.get(id),
          links: [
            { rel: 'approve', href: `${url.origin}/mock-checkout?token=${id}` },
            { rel: 'self', href: `${url.origin}/v2/checkout/orders/${id}` },
          ],
        });
      });
      return;
    }

    // 模拟买家在收银台上点了「确认付款」
    if (path === '/mock-checkout' && req.method === 'GET') {
      const id = url.searchParams.get('token');
      const order = orders.get(id);
      if (!order) return json(res, 404, { error: 'order not found' });
      if (order.status === 'CREATED') order.status = 'APPROVED';
      return json(res, 200, { status: order.status, id });
    }

    const m = path.match(/^\/v2\/checkout\/orders\/([^/]+)(\/capture)?$/);
    if (m) {
      const order = orders.get(m[1]);
      if (!order) return json(res, 404, { name: 'RESOURCE_NOT_FOUND', message: 'Order not found' });

      if (!m[2] && req.method === 'GET') {
        return json(res, 200, {
          ...order,
          links: [{ rel: 'self', href: `${url.origin}/v2/checkout/orders/${order.id}` }],
        });
      }

      if (m[2] && req.method === 'POST') {
        if (order.status === 'COMPLETED') {
          return json(res, 422, { name: 'ORDER_ALREADY_CAPTURED', message: 'Order already captured' });
        }
        if (order.status !== 'APPROVED') {
          return json(res, 422, {
            name: 'ORDER_NOT_APPROVED',
            message: `Order must be approved before capturing (status=${order.status})`,
          });
        }
        const unit = order.purchase_units[0];
        order.status = 'COMPLETED';
        unit.payments = {
          captures: [
            {
              id: `MOCKCAP${String(seq).padStart(9, '0')}`,
              status: 'COMPLETED',
              amount: unit.amount,
            },
          ],
        };
        // 刻意复刻真实 PayPal 沙箱的行为：POST /capture 的响应体**不**回显
        // purchase_units[0].custom_id（2026-12-08 用 order 0G562808GK1240406
        // 实测）。不这么写，mock 会替生产代码把 bug 藏起来 ——
        // 这正是「捕获后归属校验」漏到线上的原因。
        const captureEcho = {
          id: order.id,
          status: order.status,
          purchase_units: [{ payments: unit.payments }],
        };
        return json(res, 201, captureEcho);
      }
    }

    return json(res, 404, { error: `no mock route for ${req.method} ${path}` });
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    apiUrl: `http://127.0.0.1:${port}`,
    calls,
    orders,
    close: () => new Promise((r) => server.close(r)),
  };
}

// ───────────────────────── 主流程 ─────────────────────────
const USER_RIGHT = 'user_sandboxtest0001';
const USER_WRONG = 'user_sandboxtest9999';

async function main() {
  let config = loadConfig();
  let mockCtl = null;

  if (MOCK_PAYPAL) {
    // 先起假端点，再把它的地址塞进 process.env —— 因为被测的
    // src/lib/paypal.ts 是通过 getEnv() 读 process.env 的，
    // 它必须看到同一个地址，否则就是在打两个不同的"PayPal"。
    mockCtl = await startMockPayPal();
    config = {
      ...config,
      apiUrl: mockCtl.apiUrl,
      clientId: 'mock-client-id',
      clientSecret: 'mock-client-secret',
    };
  }

  /**
   * 把配置写进 process.env —— **两种模式都必须做**。
   *
   * 被测的生产代码走 getEnv() → process.env，它只认 NEXT_PUBLIC_PAYPAL_CLIENT_ID
   * 与 PAYPAL_CLIENT_SECRET 这两个名字；本脚本的 .env 文件用的是
   * PAYPAL_SANDBOX_* 前缀（刻意的：避免和 .env.local 里的 live 值混淆）。
   * 不在这一步做映射，生产代码就永远读到空串，返回
   * 「PayPal Credentials missing」。
   *
   * 曾经的 bug：这段只在 --mock-paypal 分支里，于是 CI（用 mock）全绿、
   * 本地真跑全红。别把它再挪回分支里面。
   */
  process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID = config.clientId;
  process.env.PAYPAL_CLIENT_SECRET = config.clientSecret;
  process.env.PAYPAL_API_URL = config.apiUrl;

  console.log('=== PayPal 沙箱端到端验证 ===');
  if (MOCK_PAYPAL) {
    console.log('  模式        --mock-paypal（本机假 PayPal，不联网到 PayPal，不需要凭据）');
  } else {
    console.log(`  凭据文件    ${config.envFileExists ? ENV_FILE.replace(ROOT, '.') : '（未找到，用环境变量）'}`);
    console.log(`  client_id   ${mask(config.clientId)}`);
  }
  console.log(`  API 端点    ${config.apiUrl}`);

  const problems = assertSandboxOnly(config, { checkOnly: CHECK_ONLY, mock: MOCK_PAYPAL });
  if (problems.length > 0) {
    console.log('');
    for (const p of problems) console.log(`  ✗ ${p}`);
    console.log('\n=== 前置检查未通过，未发出任何网络请求 ===');
    if (mockCtl) await mockCtl.close();
    process.exitCode = 1;
    return;
  }

  // ── 0. 离线自检：把不依赖网络的部分先验一遍 ──
  section('0. 自检（不联网）');
  ok(true, MOCK_PAYPAL ? '端点是本机假 PayPal（不可能扣钱）' : 'API 端点已确认是沙箱');
  const sqlite = openDb();
  const cols = sqlite.prepare('PRAGMA table_info(orders)').all().map((c) => c.name);
  ok(
    cols.includes('amount_cents'),
    '本地库的 orders 有 amount_cents 列（历史故障点）',
    `实际列：${cols.join(',')}`
  );
  ok(
    sqlite
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='names_private'")
      .get(),
    '本地库的 names_private 表存在'
  );

  const { captureOrderAndGrant, PRICING, getPayPalConfig } = await loadProduction();
  ok(typeof captureOrderAndGrant === 'function', '成功加载真实的 paypal-capture.ts');
  eq(PRICING.day_pass.amountCents, 199, '定价表 day_pass = 199 分');
  eq(PRICING.monthly_premium.amountCents, 499, '定价表 monthly_premium = 499 分');

  // 这一条专门守着那个曾经让本地真跑全红的 bug：本脚本读的是
  // PAYPAL_SANDBOX_*，被测生产代码读的是 NEXT_PUBLIC_PAYPAL_CLIENT_ID /
  // PAYPAL_CLIENT_SECRET。中间的映射一旦挪进 --mock-paypal 分支，
  // 这里立刻红，而不是等到第 5 步才发现。
  if (!MOCK_PAYPAL && !CHECK_ONLY) {
    const seen = getPayPalConfig();
    eq(seen.clientId, config.clientId, '生产代码能读到 client id（env 映射生效）');
    eq(seen.clientSecret, config.clientSecret, '生产代码能读到 client secret');
    eq(seen.apiUrl, config.apiUrl, '生产代码能读到沙箱端点');
  }

  if (CHECK_ONLY) {
    section('结果');
    console.log(`  --check 模式：自检完成，未发起任何 PayPal 请求`);
    console.log(`\n=== ${pass} 项自检通过，${failures.length} 失败 ===`);
    sqlite.close();
    if (mockCtl) await mockCtl.close();
    if (failures.length > 0) process.exitCode = 1;
    return;
  }

  // ── 1. 拿 token ──
  section(
    MOCK_PAYPAL
      ? '1. 从本机假 PayPal 换 access token'
      : '1. 用沙箱凭据换 access token（真实请求）'
  );
  const token = await getAccessToken(config);
  ok(typeof token === 'string' && token.length > 10, `拿到 access token（${mask(token)}）`);

  // ── 2. 建单（或用 --order= 复用已批准的订单）──
  const tier = 'day_pass';
  const pricing = PRICING[tier];
  let order;

  if (REUSE_ORDER_ID) {
    section(`2. 复用已有订单 ${REUSE_ORDER_ID}（跳过建单）`);
    order = await getOrder(config, token, REUSE_ORDER_ID);
    ok(true, `订单存在，当前状态 ${order.status}`);
    const customId = order.purchase_units?.[0]?.custom_id;
    eq(customId, USER_RIGHT, `订单归属确实是 ${USER_RIGHT}`, `实际 ${customId}`);
    ok(
      order.status === 'APPROVED' || order.status === 'COMPLETED',
      '订单处于可处理状态（APPROVED / COMPLETED）',
      `实际 ${order.status}`
    );
  } else {
    section(
      MOCK_PAYPAL ? '2. 建一张 day_pass 订单（本机假 PayPal）' : '2. 建一张 day_pass 订单（真实请求）'
    );
    order = await createOrder(config, token, {
      tier,
      customId: USER_RIGHT,
      amount: pricing.amount,
      currency: pricing.currency,
      description: pricing.description,
    });
    ok(/^[A-Z0-9]{10,30}$/.test(order.id), `订单已创建：${order.id}`, `实际 id：${order.id}`);
    eq(order.status, 'CREATED', '订单初始状态 = CREATED');
  }

  // ── 3. 批准 ──
  if (order.status === 'APPROVED' || order.status === 'COMPLETED') {
    section('3. 订单已批准过，跳过人工确认');
  } else if (MOCK_PAYPAL) {
    section('3. 模拟买家在收银台点「确认付款」');
    const res = await realFetch(`${config.apiUrl}/mock-checkout?token=${order.id}`);
    ok(res.ok, '假收银台接受了这次点击');
  } else {
    section('3. 需要你操作：在沙箱收银台点确认');
    console.log('');
    console.log('  用「沙箱买家账号」（不是你的真实 PayPal 账号）打开这个链接：');
    console.log('');
    console.log(`    ${approveUrl(order)}`);
    console.log('');
    console.log('  登录后点「确认/Continue」，页面显示付款成功后回到这里，脚本会自动继续。');
    console.log('  脚本每 3 秒查一次订单状态，最多等 15 分钟。');
    console.log('');
  }

  const approved = await waitForApproval(config, token, order.id);
  ok(true, `订单状态已变为 ${approved.status}`);

  // ── 4. 归属校验：别人的订单不能被当前用户捕获 ──
  //
  // 必须在「正确的用户」捕获之前跑：此时订单还是 APPROVED，如果代码漏了
  // custom_id 校验，这一调用就会把钱扣掉——那正是要防的事。
  section('4. 安全：用别的 userId 捕获同一张订单（应在扣款前被拒）');
  const wrongOutcome = await captureOrderAndGrant(order.id, USER_WRONG);
  eq(wrongOutcome.ok, false, '被别人捕获：返回失败');
  eq(wrongOutcome.ok === false ? wrongOutcome.status : null, 403, '状态码 403（归属不符）');
  eq(
    sqlite.prepare('SELECT COUNT(*) AS n FROM orders').get().n,
    0,
    '本地 orders 表没有写入（被拒的请求不留账）'
  );
  // 只有「进来时还没扣款」的订单才谈得上「没被提前扣款」。
  // --order= 复用的订单可能本来就是 COMPLETED（上一次跑扣过了），此时
  // 这条断言不适用，硬写 APPROVED 会假红。
  const stillApproved = await getOrder(config, token, order.id);
  if (approved.status === 'APPROVED') {
    eq(stillApproved.status, 'APPROVED', 'PayPal 侧订单仍是 APPROVED（没有被提前扣款）');
  } else {
    eq(stillApproved.status, 'COMPLETED', '订单本来就是 COMPLETED，重复捕获没有产生新扣款');
  }

  // ── 5. 正主捕获 + 发放 ──
  section(
    MOCK_PAYPAL
      ? '5. 订单归属者捕获并发放会员（真实业务代码 + 真实写入）'
      : '5. 订单归属者捕获并发放会员（真实 API + 真实写入）'
  );
  const before = Math.floor(Date.now() / 1000);
  const outcome = await captureOrderAndGrant(order.id, USER_RIGHT);
  eq(outcome.ok, true, '捕获成功', outcome.ok === false ? `失败原因：${outcome.error}` : '');
  if (outcome.ok) {
    eq(outcome.tier, 'day_pass', 'tier = day_pass');
    eq(outcome.alreadyProcessed, false, '首次发放：alreadyProcessed = false');
    eq(outcome.metadataSynced, true, 'Clerk metadata 同步成功（已打桩）');

    const orderRow = sqlite.prepare('SELECT * FROM orders WHERE id = ?').get(order.id);
    ok(orderRow, 'orders 表写入 1 行');
    if (orderRow) {
      eq(orderRow.amount_cents, 199, 'orders.amount_cents = 199');
      eq(orderRow.amount, 1.99, 'orders.amount = 1.99');
      eq(orderRow.status, 'COMPLETED', 'orders.status = COMPLETED');
      eq(orderRow.user_id, USER_RIGHT, 'orders.user_id = 购买者');
    }

    const userRow = sqlite.prepare('SELECT * FROM users WHERE id = ?').get(USER_RIGHT);
    ok(userRow, 'users 表写入 1 行');
    if (userRow) {
      eq(userRow.is_premium, 1, 'users.is_premium = 1');
      ok(
        Math.abs(userRow.premium_until - (before + 86400)) <= 120,
        'premium_until ≈ 现在 + 24 小时',
        `实际 ${userRow.premium_until}，期望约 ${before + 86400}`
      );
    }
  }

  // ── 6. 幂等：同一个订单再打一次（PayPal 重投 / 用户刷新页面）──
  section('6. 幂等：同一订单重复捕获');
  const second = await captureOrderAndGrant(order.id, USER_RIGHT);
  eq(second.ok, true, '重复捕获仍返回成功（PayPal 会停止重投）');
  if (second.ok) {
    eq(second.alreadyProcessed, true, 'alreadyProcessed = true（走了恢复分支）');
  }
  eq(
    sqlite.prepare('SELECT COUNT(*) AS n FROM orders').get().n,
    1,
    '订单没有重复插入（仍是 1 行）'
  );
  // 前面若已经失败（比如凭据没传进去），users 表是空的，这里不能直接解引用——
  // 否则脚本会在最后一步崩掉，把真正的失败原因淹在堆栈里。
  const userAfter = sqlite.prepare('SELECT premium_until FROM users WHERE id = ?').get(USER_RIGHT);
  ok(userAfter, 'users 表里有这一行');
  if (userAfter) {
    ok(
      Math.abs(userAfter.premium_until - (before + 86400)) <= 120,
      '有效期没有被叠加第二次',
      `实际 ${userAfter.premium_until}`
    );
  }

  // ── 汇总 ──
  console.log(
    `\n=== ${pass + failures.length} 项断言：${pass} 通过，${failures.length} 失败 ===`
  );
  console.log(`\n本次使用的订单：${order.id}`);
  console.log(`本地库（可用 --keep-db 复用）：${DB_FILE.replace(ROOT, '.')}`);
  if (MOCK_PAYPAL) {
    console.log('\n提醒：本模式用的是本机假 PayPal。它验的是本项目自己的业务代码，');
    console.log('      不构成「PayPal 真实往返已验证」。真跑请去掉 --mock-paypal 并配好凭据。');
  }
  if (failures.length > 0) {
    console.log('\n失败项：');
    for (const f of failures) console.log(`  - ${f}`);
    process.exitCode = 1;
  }
  sqlite.close();
  if (mockCtl) await mockCtl.close();
}

main().catch((err) => {
  console.error('\n脚本执行失败：', err.message || err);
  process.exitCode = 1;
});
