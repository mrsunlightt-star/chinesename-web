/**
 * 本地支付发放集成测试。
 *
 * 目的：在不花钱、不连生产库的前提下，验证 src/lib/premium-grant.ts 里
 * 那段**逐字相同**的 SQL 在「修好之后」的表结构上真的能写入、且幂等语义正确。
 *
 * 为什么不写单测而是集成测试：这个项目零测试基线，而历史上出问题的地方
 * 恰恰是「SQL 与真实表结构对不上」（orders 缺 amount_cents、names_private
 * 不存在）。mock 掉 D1 就测不出这类问题，所以这里用一个跑在 node:sqlite
 * 上的 D1 兼容层，真正执行 SQL、真正建表。
 *
 * 关键设计：
 * 1. 直接加载真实的 src/lib/premium-grant.ts，不复制它的 SQL。
 *    代码改了，测试自动跟着变。靠 Node 22 内置的 TypeScript 类型擦除加载
 *    .ts（不需要 esbuild/tsx/ts-node 等任何额外依赖）。
 * 2. 两个解析钩子：`@/` 映射到 src/，`@opennextjs/cloudflare` 换成桩，
 *    让 getD1Database() 走 globalThis.DB 兜底分支——那是生产代码里本来
 *    就有的路径，不是为测试新加的。
 * 3. Clerk 的 REST 调用用 fetch mock 接管，不联网。
 *
 * 跑法：npm run test:payment
 */
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { registerHooks } from 'node:module';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SCHEMA = readFileSync(join(ROOT, 'src/db/schema.sql'), 'utf8');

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

// ───────────────────────── D1 兼容层 ─────────────────────────
/** 判断一条 SQL 是否会返回行（决定走 .all() 还是 .run()） */
function returnsRows(sql) {
  const head = sql.trimStart().slice(0, 12).toUpperCase();
  if (head.startsWith('SELECT') || head.startsWith('PRAGMA') || head.startsWith('WITH')) return true;
  return /\bRETURNING\b/i.test(sql);
}

/**
 * 在 node:sqlite 上模拟 Cloudflare D1 的 prepare/bind/run/first/all/batch。
 *
 * 刻意复刻的两处 D1 语义：
 * - run() 返回 meta.changes，代码靠它区分 INSERT OR IGNORE 是插入还是被挡；
 * - batch() 是单事务，任一语句失败整批回滚（生产 bug #4 的成因）。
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

/** 建一个干净库。withDrift=true 时复刻生产坏掉的样子（缺 amount_cents、缺 names_private） */
function freshDb({ drift = false } = {}) {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(SCHEMA);
  if (drift) {
    sqlite.exec('DROP TABLE IF EXISTS names_private');
    sqlite.exec('DROP INDEX IF EXISTS idx_names_private_user');
    // SQLite 不支持 DROP COLUMN 的旧版本，用重建表模拟生产那个 7 列的 orders
    sqlite.exec(`
      CREATE TABLE orders_drifted (
        id TEXT PRIMARY KEY, user_id TEXT NOT NULL, amount REAL NOT NULL,
        currency TEXT NOT NULL, status TEXT NOT NULL,
        created_at INTEGER DEFAULT (strftime('%s','now')),
        updated_at INTEGER DEFAULT (strftime('%s','now'))
      );
      DROP TABLE orders;
      ALTER TABLE orders_drifted RENAME TO orders;
    `);
  }
  globalThis.DB = createD1(sqlite);
  return sqlite;
}

// ───────────────────────── Clerk / 网络 mock ─────────────────────────
let metadataShouldFail = false;
let emailShouldThrow = false;

globalThis.fetch = async (input, init = {}) => {
  const url = String(input);
  if (url.includes('api.clerk.com') && url.endsWith('/metadata') && init.method === 'PATCH') {
    if (metadataShouldFail) {
      return new Response('boom', { status: 500 });
    }
    return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } });
  }
  if (emailShouldThrow) {
    // 模拟 DNS / 连接重置：fetch 本身 reject，而不是返回非 2xx
    throw new TypeError('network down');
  }
  if (url.includes('api.clerk.com')) {
    return new Response(
      JSON.stringify({ email_addresses: [{ email_address: 'test@example.com' }] }),
      { status: 200, headers: { 'content-type': 'application/json' } }
    );
  }
  throw new Error(`测试不应发起真实网络请求: ${url}`);
};

// ───────────────────────── 加载真实被测代码 ─────────────────────────
/**
 * 用 Node 内置的模块钩子做两件事，从而可以**零依赖**直接 import 真实的 .ts：
 *   1. `@/...` → `<repo>/src/...`（与 tsconfig 的 paths 对齐）
 *   2. `@opennextjs/cloudflare` → 一个桩，其 getCloudflareContext() 直接抛错，
 *      于是 getD1Database() 走它自己的 globalThis.DB 兜底分支。
 *
 * Node 22 自带 TypeScript 类型擦除，所以 .ts 不需要任何转译工具。
 */
function installHooks() {
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier === '@opennextjs/cloudflare') {
        return { url: new URL(`data:text/javascript,${encodeURIComponent(
          'export function getCloudflareContext() { throw new Error("no cloudflare context in test"); }'
        )}`).href, shortCircuit: true, format: 'module' };
      }
      if (specifier.startsWith('@/')) {
        // 源码里的 import 不带扩展名（tsconfig 的 moduleResolution 帮忙补），
        // Node 不做这一步，所以这里显式补 .ts / .tsx / /index.ts
        const base = join(ROOT, 'src', specifier.slice(2));
        for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')]) {
          try {
            readFileSync(candidate);
            return nextResolve(`file://${candidate}`, context);
          } catch {
            // 继续试下一个
          }
        }
      }
      return nextResolve(specifier, context);
    },
  });
}

async function loadPremiumGrant() {
  installHooks();
  return import(`file://${join(ROOT, 'src/lib/premium-grant.ts')}`);
}

// ───────────────────────── 场景 ─────────────────────────
const USER = 'user_testabc123';
const DAY = 24 * 60 * 60;

function userRow(sqlite) {
  return sqlite.prepare('SELECT * FROM users WHERE id = ?').get(USER);
}
function orderRows(sqlite) {
  return sqlite.prepare('SELECT * FROM orders ORDER BY created_at').all();
}

async function main() {
  const { grantPremiumForOrder, revokePremiumForRefund, tierForPayment } = await loadPremiumGrant();

  // ── 1. 回归：坏掉的生产结构上必然失败（证明它测的是真问题）──
  section('1. 回归：缺失 amount_cents / names_private 时（生产修复前的状态）');
  {
    const sqlite = freshDb({ drift: true });
    let threw = null;
    try {
      await grantPremiumForOrder('ORDER7XK9QW2LM4NPZ8R', USER, 'day_pass');
    } catch (err) {
      threw = err;
    }
    ok(threw, '写订单抛错（这正是「付了钱没会员」的成因）');
    ok(
      threw && /amount_cents/.test(String(threw.message)),
      '错误信息指向 amount_cents',
      threw ? `实际: ${threw.message}` : ''
    );
    eq(orderRows(sqlite).length, 0, '订单表仍为空');
    eq(userRow(sqlite), undefined, 'users 表也没有写入（订单插入在前）');
    sqlite.close();
  }

  // ── 2. 首次发放 ──
  section('2. 首次发放 Day Pass（修复后的表结构）');
  const sqlite = freshDb();
  const before = Math.floor(Date.now() / 1000);
  const first = await grantPremiumForOrder('ORDER7XK9QW2LM4NPZ8R', USER, 'day_pass');
  {
    eq(first.alreadyProcessed, false, 'alreadyProcessed = false');
    eq(first.metadataSynced, true, 'Clerk metadata 同步成功');
    eq(first.tier, 'day_pass', 'tier = day_pass');

    const orders = orderRows(sqlite);
    eq(orders.length, 1, '订单表写入 1 行');
    eq(orders[0].id, 'ORDER7XK9QW2LM4NPZ8R', 'orders.id = PayPal orderId');
    eq(orders[0].status, 'COMPLETED', 'orders.status = COMPLETED');
    eq(orders[0].amount_cents, 199, 'orders.amount_cents = 199（账务以分为准）');
    eq(orders[0].amount, 1.99, 'orders.amount = 1.99（历史列兼容）');
    eq(orders[0].currency, 'USD', 'orders.currency = USD');

    const u = userRow(sqlite);
    ok(u, 'users 表写入 1 行');
    eq(u.is_premium, 1, 'users.is_premium = 1');
    eq(u.email, 'test@example.com', '邮箱从 Clerk 取到');
    ok(
      Math.abs(u.premium_until - (before + DAY)) <= 5,
      'premium_until ≈ 现在 + 24h',
      `实际 ${u.premium_until}，期望约 ${before + DAY}`
    );
    sqlite.close();
  }

  // ── 3. 幂等重入：同一个订单号再打一次（PayPal 重投 / 用户刷新）──
  section('3. 幂等重入：同一订单号重复处理');
  {
    const s = freshDb();
    const t0 = Math.floor(Date.now() / 1000);
    await grantPremiumForOrder('ORDER7XK9QW2LM4NPZ8R', USER, 'day_pass');
    const afterFirst = userRow(s).premium_until;
    const second = await grantPremiumForOrder('ORDER7XK9QW2LM4NPZ8R', USER, 'day_pass');

    eq(second.alreadyProcessed, true, 'alreadyProcessed = true（走了幂等恢复分支）');
    eq(second.metadataSynced, true, '恢复分支仍补写 Clerk metadata');
    eq(orderRows(s).length, 1, '订单没重复插入');
    eq(userRow(s).premium_until, afterFirst, '有效期没有被叠加第二次');
    ok(afterFirst - (t0 + DAY) <= 5, '有效期仍是首次的 now + 24h');
    s.close();
  }

  // ── 4. 续费叠加 ──
  section('4. 未到期续费：新订单应在剩余有效期上顺延');
  {
    const s = freshDb();
    const t0 = Math.floor(Date.now() / 1000);
    await grantPremiumForOrder('ORDER7XK9QW2LM4NPZ8R', USER, 'day_pass');
    const afterDay = userRow(s).premium_until;
    await grantPremiumForOrder('ORDERAAAA1111BBBB2', USER, 'monthly_premium');
    const afterMonth = userRow(s).premium_until;

    eq(orderRows(s).length, 2, '两笔订单都在');
    ok(
      orderRows(s).some((o) => o.amount_cents === 499),
      'monthly_premium 的 amount_cents = 499'
    );
    eq(
      afterMonth - afterDay,
      30 * DAY,
      '新到期时间 = 原到期 + 30 天（不吞掉剩余天数）'
    );
    ok(
      Math.abs(afterMonth - (t0 + 31 * DAY)) <= 5,
      '两笔不同订单应累加为 24h + 30d（不是覆盖成其中一笔）'
    );
    s.close();
  }

  // ── 5. 已过期再购买：不能把过去的日期当基准 ──
  section('5. 会员已过期后再买：从当下重算而不是从过期日累加');
  {
    const s = freshDb();
    const past = Math.floor(Date.now() / 1000) - 10 * DAY;
    s.prepare('INSERT INTO users (id,email,is_premium,premium_until) VALUES (?,?,?,?)').run(
      USER,
      'old@example.com',
      1,
      past
    );
    const nowBefore = Math.floor(Date.now() / 1000);
    await grantPremiumForOrder('ORDERCCCC2222DDDD3', USER, 'day_pass');
    const until = userRow(s).premium_until;
    ok(
      Math.abs(until - (nowBefore + DAY)) <= 5,
      'premium_until ≈ 现在 + 24h（不是过期日 + 24h）',
      `实际 ${until}，期望约 ${nowBefore + DAY}`
    );
    s.close();
  }

  // ── 6. Clerk metadata 写失败不能让用户「付了钱没会员」──
  section('6. Clerk metadata 失败：D1 仍须是会员，且不抛错');
  {
    const s = freshDb();
    metadataShouldFail = true;
    let threw = null;
    let res = null;
    try {
      res = await grantPremiumForOrder('ORDEREEEE3333FFFF4', USER, 'day_pass');
    } catch (err) {
      threw = err;
    }
    metadataShouldFail = false;

    ok(!threw, '没有抛错（否则前端会看到 500 并反复重试）');
    eq(res && res.metadataSynced, false, 'metadataSynced = false，调用方据此重试');
    eq(userRow(s).is_premium, 1, 'D1 里已经是会员（权威记录）');
    eq(orderRows(s).length, 1, '订单已落库');
    s.close();
  }

  // ── 7. 幂等分支里补写 metadata 失败，也要返回成功 ──
  section('7. 幂等重入时 metadata 失败：仍返回成功让 PayPal 停止重投');
  {
    const s = freshDb();
    await grantPremiumForOrder('ORDERGGGG4444HHHH5', USER, 'day_pass');
    metadataShouldFail = true;
    const res = await grantPremiumForOrder('ORDERGGGG4444HHHH5', USER, 'day_pass');
    metadataShouldFail = false;
    eq(res.alreadyProcessed, true, 'alreadyProcessed = true');
    eq(res.metadataSynced, false, 'metadataSynced = false');
    eq(userRow(s).is_premium, 1, '会员资格仍在');
    s.close();
  }

  // ── 8. D1 batch 事务性：这就是生产 bug #4 的机制 ──
  section('8. D1 batch 是单事务：names 与 names_private 必须一起成功或一起回滚');
  {
    // 迁移里 generate 用的两条语句，逐字来自 src/app/api/generate/route.ts
    const INSERT_NAME = `INSERT OR IGNORE INTO names (name_id, user_id, english_name, chinese_name, pinyin, data_json)
       VALUES (?, ?, ?, ?, ?, ?)`;
    const INSERT_PRIVATE = `INSERT OR REPLACE INTO names_private (name_id, user_id, birth_date, created_at)
       VALUES (?, ?, ?, strftime('%s', 'now'))`;

    // 8a. 缺表：整批回滚（复刻修复前的生产行为）
    {
      const s = freshDb({ drift: true });
      const db = globalThis.DB;
      let batchThrew = null;
      try {
        await db.batch([
          db.prepare(INSERT_NAME).bind('abc123', USER, 'Ann', '安', 'An', '{}'),
          db.prepare(INSERT_PRIVATE).bind('abc123', USER, '1990-01-01'),
        ]);
      } catch (err) {
        batchThrew = err;
      }
      ok(batchThrew, '缺 names_private 时 batch 抛错');
      eq(
        s.prepare('SELECT COUNT(*) AS n FROM names').get().n,
        0,
        'names 的插入被一起回滚了（所以修复前会员生成的名字会凭空消失）'
      );
      s.close();
    }

    // 8b. 表结构正常：两行都写入
    {
      const s = freshDb();
      const db = globalThis.DB;
      await db.batch([
        db.prepare(INSERT_NAME).bind('abc123', USER, 'Ann', '安', 'An', '{}'),
        db.prepare(INSERT_PRIVATE).bind('abc123', USER, '1990-01-01'),
      ]);
      eq(s.prepare('SELECT COUNT(*) AS n FROM names').get().n, 1, 'names 写入 1 行');
      eq(
        s.prepare('SELECT birth_date FROM names_private WHERE name_id = ?').get('abc123').birth_date,
        '1990-01-01',
        'names_private 写入生日'
      );
      eq(
        s.prepare('SELECT user_id FROM names WHERE name_id = ?').get('abc123').user_id,
        USER,
        'names.user_id 记住了归属者'
      );
      s.close();
    }
  }

  // ── 9. Clerk 邮箱接口网络异常 ──
  section('9. Clerk 邮箱接口网络异常：发放不能被阻断');
  {
    const s = freshDb();
    emailShouldThrow = true;
    let threw = null;
    let res = null;
    try {
      res = await grantPremiumForOrder('ORDERKKKK5555LLLL6', USER, 'day_pass');
    } catch (err) {
      threw = err;
    }
    emailShouldThrow = false;

    ok(!threw, '没有抛错（邮箱只是对账字段）', threw ? String(threw) : '');
    eq(res && res.metadataSynced, true, 'metadata 仍同步成功');

    const u = userRow(s);
    ok(u, 'users 表仍写入 1 行');
    if (u) {
      eq(u.is_premium, 1, 'D1 仍是会员');
      eq(u.email, `unknown-${USER}@no-email.local`, '邮箱降级为占位符');
    }
    s.close();
  }

  // ── 10. 订单存在但用户行缺失 ──
  section('10. 恢复：订单存在但用户行缺失时，按订单创建时间重建');
  {
    const s = freshDb();
    const oldCreatedAt = Math.floor(Date.now() / 1000) - 10 * DAY;
    s.prepare(
      `INSERT INTO orders (id, user_id, amount, amount_cents, currency, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run('ORDERMMMM6666NNNN7', USER, 1.99, 199, 'USD', 'COMPLETED', oldCreatedAt, oldCreatedAt);

    const res = await grantPremiumForOrder('ORDERMMMM6666NNNN7', USER, 'day_pass');
    eq(res.alreadyProcessed, true, '走幂等恢复分支');

    const u = userRow(s);
    ok(u, '用户行被重建');
    if (u) {
      eq(u.is_premium, 1, '重建后是会员');
      ok(
        Math.abs(u.premium_until - (oldCreatedAt + DAY)) <= 5,
        '到期时间 = 订单创建时间 + 24h，而不是 now + 24h',
        `实际 ${u.premium_until}`
      );
    }
    s.close();
  }

  // ── 11. 金额格式 ──
  section('11. 金额按整数分比较，不依赖 PayPal 的字符串写法');
  {
    eq(tierForPayment('1.99', 'USD'), 'day_pass', '1.99 → day_pass');
    eq(tierForPayment('1.990', 'USD'), 'day_pass', '1.990 → day_pass');
    eq(tierForPayment('4.990', 'USD'), 'monthly_premium', '4.990 → monthly_premium');
    eq(tierForPayment('1.9', 'USD'), null, '1.90 不是 1.99');
    eq(tierForPayment('1.99', 'EUR'), null, '币种必须是 USD');
  }

  // ── 12. 退款撤销 ──
  section('12. 全额退款：扣回时长、撤销会员，重复退款幂等');
  {
    const s = freshDb();
    const orderId = 'ORDERPPPP7777QQQQ8';
    await grantPremiumForOrder(orderId, USER, 'day_pass');
    const refund = await revokePremiumForRefund(orderId, 199);
    eq(refund.ok, true, '退款处理成功');
    eq(refund.reason, 'refunded', 'reason = refunded');
    eq(orderRows(s)[0].status, 'REFUNDED', '订单标记 REFUNDED');

    const u = userRow(s);
    ok(u && u.is_premium === 0, '会员被撤销');
    if (u) {
      ok(
        Math.abs(u.premium_until - Math.floor(Date.now() / 1000)) <= 5,
        '到期时间夹到当下',
        `实际 ${u.premium_until}`
      );
    }

    const again = await revokePremiumForRefund(orderId, 199);
    eq(again.reason, 'already_refunded', '重复退款幂等');
    s.close();
  }

  // ── 汇总 ──
  console.log(
    `\n=== ${pass + failures.length} 项断言：${pass} 通过，${failures.length} 失败 ===`
  );
  if (failures.length > 0) {
    console.log('\n失败项：');
    for (const f of failures) console.log(`  - ${f}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('测试自身崩溃:', err);
  process.exitCode = 1;
});
