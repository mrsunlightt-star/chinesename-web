# 付款链路复审报告 · 2026-12-10

- **审查对象**：`/Users/sunqiqi/Chinesename`（Next 16 App Router + OpenNext on Cloudflare Workers + D1 + Clerk + PayPal）
- **审查范围**：PayPal 建单 / 审批 / 捕获 / 发放 / webhook 补偿 / 幂等 / 会员状态读取 / 退款边界 / 前端支付交互
- **审查方式**：逐文件静态审查，逐条对照 `docs/CODE-REVIEW-2026-12-07.md`、`docs/FIX-PLAN-2026-12-07.md`、`docs/MANUAL-CHECKS-2026-12-08.md`；审阅两个支付测试脚本与 CI 门禁；对关键链路做手工状态机推演
- **本次是否改动源码**：**否**。本文件只是复审报告，没有修改任何业务代码
- **测试执行情况**：本会话的 Linux 沙箱仍在下载（Bash 返回 `Workspace still downloading`），`npm run test:payment` / `test:payment:sandbox` / `tsc` / `build` **没有实际执行**。下面把“代码能证明什么”和“必须由你在本机/生产验证什么”分开写，没有把静态推断冒充成测试结果

> 安全红线（沿用 AGENTS.md）：下面所有涉及生产密钥的操作都只能走 Cloudflare Dashboard 或 GitHub Actions 加密变量。**不要**用 `wrangler secret put` 把本地 `.env.local` 里的沙箱密钥写到生产；提交前检查 `git status`，确保 `.env*` 不进暂存区。

---

## 一、结论先看这里

如果只问“上一次那个 P0——付款成功后 metadata 写失败、用户重试永远 400、权益只能靠 webhook 兜底——还在不在”，答案是：**原始死路已经修掉了**。`COMPLETED` 订单现在会复用已有 capture 进入幂等授权，Clerk metadata 写失败也不再让整笔发放抛错，D1 成为发放的第一落点。`P1-5` 的重复建单也修了：幂等键不再带 `Date.now()`，前端加了两个同步锁。

但如果问“付了钱是否一定拿到会员/续费时长”，答案是：**还不能完全保证**。这次复审在同一个“付了钱没权益”大类里发现 3 条残留路径，另有 3 条补偿/可见性/体验缺口。最值得先修的是：

1. **幂等恢复分支会把“已有会员”误判成“已处理”**。订单插入成功、`users` 更新失败时，重试会跳过权益补写；对“未到期续费”和“已过期会员”都会造成 D1 里的时长少一段。见 §3 N1。
2. **两笔并发订单会互相覆盖 `premium_until`**，因为读基线、算新值、写回是两条独立 SQL。用户同时买日卡和月卡时，可能只得到其中一笔的时长。见 §3 N2。
3. **Clerk 邮箱接口网络异常会让整笔 grant 抛错**，尽管 D1 本身可用。这违背了“D1 是权威记录、Clerk 只是缓存”的设计目标。见 §3 N3。

另外，仓库文档记录 2026-12-08 生产 `orders` / `users` 都是 **0 行**。如果此后没有新增成功订单，说明这条链路在 live 环境**从未成功跑通过一次**。代码级修复和 sandbox 验证不能替代一次真实 live 支付；上线前必须完成 `docs/MANUAL-CHECKS-2026-12-08.md` 的 P0-2。

---

## 二、原始问题逐条核对

| 编号 | 原始问题 | 现状 | 核对依据 |
|---|---|---|---|
| P0-1 | metadata 写失败后，重试命中 `COMPLETED` 订单被 400 挡死 | **已修复** | `paypal-capture.ts:100-162`：`COMPLETED` 直接复用订单；`premium-grant.ts:134-148`：metadata 失败只返回 `metadataSynced=false`，不再 throw |
| P0-1b | 生产 D1 缺 `amount_cents` / `names_private` | **代码依赖已具备，生产需复核** | `premium-grant.ts:71` 写 `amount_cents`；`schema.sql` 有列。文档称 12-08 已补迁移，但本次无法连生产库，必须再跑一次 `PRAGMA` |
| P1-5 | 幂等键带 `Date.now()`；create 无幂等键；前端双击 | **已修复** | `checkout/route.ts:89`、`create/route.ts:55` 改为分钟桶；`PayPalV6Button.tsx:238-242, 259, 491-494` 有 `capturingRef` / `directLockRef` |
| P2-1 | PayPal 按钮 8 秒看门狗误判后无法恢复 | **部分修复** | 正常路径会 `setInitError(null)`（`PayPalV6Button.tsx:396-401`），但看门狗与 SDK 晚到的竞态还在，见 §3 N6 |
| P2-2 | 会员在定价页无法续费/换档 | **已修复** | `pricing/page.tsx:277-305, 368-393` 不再整体禁用，两档都可购买 |
| P2-3 | 订阅页价格硬编码；“永久会员”显示 Free | **已修复** | `subscription/page.tsx:60-63, 127-158, 206, 226` 用 `premiumUntil` 判断、用 `formatUsd` 取价 |
| P1-1 / P1-2 | 全站 canonical / hreflang 继承首页；博客 `/en` 前缀 | **代码层面已修复** | `src/lib/seo.ts` 的 `pageMetadata()` 被首页、about、blog、pricing、generate、privacy、terms、result 调用；`sitemap.ts:23` 有 `revalidate = 3600` |
| P1-3 | sitemap 构建期冻结 | **已修复（代码层面）** | `src/app/sitemap.ts:23` `export const revalidate = 3600` |
| P1-4 | 310 个扩展姓氏没有拼音 / “方 Mínghuá” | **已修复** | `src/data/surname-pinyin.ts` 实测 310 条；`name-generator.ts:205-220` 优先姓氏表；`pinyin.ts:656-677` 不再把汉字塞进拼音位 |
| P2-4 | 阴阳偏好约 3.3% 被静默忽略 | **已修复** | `name-generator.ts:88-113, 228-230, 272-275` 改为取最接近并透出 `yinyangSatisfied`；结果页 `:988-999` 有提示 |
| P2-5 | `nameStyles` 死代码 | **已修复** | `generate/route.ts:78-97` 白名单；`generate/page.tsx:279` 已发送；表单有多选 |
| P2-6 | 隐私政策未披露公开姓名页 / 无单条删除 | **已修复（代码层面）** | `privacy` 页有公开姓名页说明；`/api/names/[id]` 有 DELETE；结果页有删除入口 |

**一句话**：12-07 那轮列出的 P0/P1/P2 主项，代码层面基本都落地了；本次复审的重点是**修复本身是否还有边角漏洞**，而不是重复列旧账。

---

## 三、本次新发现（按严重度）

### N1（P1，资金/权益）幂等恢复分支对“已有会员”跳过补发，崩溃窗口下续费会丢失

**代码位置**：`src/lib/premium-grant.ts:52-61`（读当前有效期）、`:67-75`（插订单）、`:79-96`（恢复分支）、`:122-132`（写用户）、`:134-148`（写 metadata）。

订单插入和 `users` 更新是两条独立的 D1 语句。如果订单插入成功、`users` 更新失败（D1 瞬时错误、Worker 在两步之间结束、请求被取消），下一次重试会走恢复分支。恢复分支只判断：

```ts
if (!userRow || userRow.is_premium !== 1) {
  // 才补写 users
}
```

这带来了两个具体问题：

1. **未到期续费**：用户原本 `is_premium=1`、`premium_until` 还在未来。订单插入成功、用户更新失败后，重试进入恢复分支，看到 `is_premium=1` 就跳过更新。结果：**这笔续费的时长没有加到 D1**。恢复分支随后用新算出的 `premiumUntil` 写 Clerk metadata（`:102-105`），D1 和 Clerk 立刻分叉；一旦 metadata 写失败、被清理或过期，D1 兜底会按旧值判负，用户付了续费却回到旧到期时间。
2. **已过期会员**：`is_premium` 在代码里从来不会被复位为 0。过期用户的 `is_premium` 仍是 1，只是 `premium_until` 在过去。恢复分支同样跳过更新，D1 里永远停在过期状态。metadata 若写成功，用户暂时能靠 Clerk 访问；metadata 一旦出问题，就变成“付了钱没会员”。

这不是原始 P0 的那条 `COMPLETED → 400` 路径，但属于同一个结果：**钱已扣、D1 权益不完整、重试无法自愈**。当前生产 `orders` 为 0，所以还没有历史损失；第一次真实支付就可能命中这个窗口。

**建议修法**（与 N2 一起做）：

把“插订单 + 写用户”放进同一个 `db.batch`（D1 batch 是单事务，任一语句失败整批回滚），并把 `premium_until` 的叠加写成一条原子 SQL，而不是先 SELECT 再算再写。这样就不存在“订单已记、权益没发”的中间态。恢复分支只做保守修复：订单已存在且用户行存在时**不重新发权益**；只有用户行缺失（历史异常）时才按 `orders.created_at + 时长` 重建，而不是按 `now + 时长` 重新发一段。

```ts
const duration = PRICING[tier].durationSeconds;

const insertOrder = db.prepare(
  `INSERT INTO orders (id, user_id, amount, amount_cents, currency, status, created_at, updated_at)
   VALUES (?, ?, ?, ?, ?, 'COMPLETED', strftime('%s','now'), strftime('%s','now'))`
).bind(orderId, userId, amount, amountCents, currency);

// 原子叠加：已有到期时间与当前时间取较大者，再加本单时长。
// 并发两笔订单不会互相覆盖。
const upsertUser = db.prepare(
  `INSERT INTO users (id, email, is_premium, premium_until, created_at)
   VALUES (?, ?, 1, CAST(strftime('%s','now') AS INTEGER) + ?, strftime('%s','now'))
   ON CONFLICT(id) DO UPDATE SET
     is_premium = 1,
     premium_until = MAX(
       COALESCE(premium_until, 0),
       CAST(strftime('%s','now') AS INTEGER)
     ) + ?`
).bind(userId, email, duration, duration);

try {
  await db.batch([insertOrder, upsertUser]);
} catch (err) {
  if (isUniqueViolation(err)) {
    // 订单已存在。不要因为 is_premium=1 就假设“已处理”；
    // 先读用户行，只有用户行缺失才按订单创建时间重建。
    const order = await db.prepare(`SELECT created_at FROM orders WHERE id = ?`)
      .bind(orderId).first<{ created_at: number }>();
    const user = await db.prepare(`SELECT is_premium, premium_until FROM users WHERE id = ?`)
      .bind(userId).first<{ is_premium: number; premium_until: number | null }>();

    if (!user) {
      const base = order?.created_at ?? Math.floor(Date.now() / 1000);
      await db.prepare(
        `INSERT INTO users (id, email, is_premium, premium_until, created_at)
         VALUES (?, ?, 1, ?, strftime('%s','now'))`
      ).bind(userId, email, base + duration).run();
    }
    // user 存在：可能是已撤销/已处理，保持原值，不重复发放
  } else {
    throw err;
  }
}

// 以 D1 的最终值为准写 Clerk 缓存；不要用请求里算出的旧值。
const finalRow = await db.prepare(`SELECT premium_until FROM users WHERE id = ?`)
  .bind(userId).first<{ premium_until: number | null }>();
```

注意两个细节：

- `MAX(COALESCE(premium_until, 0), now)` 里的 `premium_until` 在 SQLite 的 `ON CONFLICT DO UPDATE` 中指向旧行；如果担心可读性，也可以显式写 `users.premium_until`（SQLite 支持）。
- `GrantResult.premiumUntil` 目前是 `number`。如果要支持“永久会员”（`premium_until = NULL`），应改成 `number | null`，并在 metadata 里省略 `premiumUntil`，不要把 `null` 写成一个有限时间。

**建议补的测试**（可直接加到 `scripts/test-premium-grant.mjs`）：

1. 预置 `users(is_premium=1, premium_until=now+1d)`，手工插入一条 `orders` 行（模拟订单写成功、用户更新失败），再调 `grantPremiumForOrder(orderId, USER, 'monthly_premium')`；期望 `premium_until` 变成 `old + 30d`。当前实现会保持不变。
2. 预置 `premium_until=now-1d`（过期），同样插入订单行后重试；期望 `now + 30d`。当前实现会跳过更新。
3. 两笔不同订单并发发放；期望最终时长是两笔之和。当前实现可能只保留一笔。

---

### N2（P1，资金/权益）并发的两笔订单会互相覆盖 `premium_until`

**代码位置**：`premium-grant.ts:52-61` 读基线、`:57-61` 算新值、`:123-132` 写回。

两个请求同时到达时，执行顺序可能是：

```text
A: SELECT premium_until = T
B: SELECT premium_until = T
A: 算出 T + 1 天，写入
B: 算出 T + 30 天，写入     ← 覆盖 A，A 的 1 天消失
```

用户同时买日卡和月卡，或者两个标签页各点一次，就可能只得到其中一笔的时长。`orders` 主键只保证同一张 PayPal 订单不重复发放，**不能保证不同订单之间的读-改-写是原子的**。

**修法**：就是 N1 里的 `MAX(...) + duration` 原子 upsert。这样两笔订单无论谁先谁后，最终都是 `max(T, now) + 1d + 30d`（按实际执行顺序累加）。同时，Clerk metadata 要用 batch 之后重新 SELECT 的最终值写，避免 metadata 用各自算出的旧值互相覆盖。

如果希望 metadata 也绝对一致，可以在写完 metadata 后再读一次 D1；若 D1 的值更大，再补写一次。更彻底的做法是按用户串行化（Durable Object 或 D1 的条件更新），但对这个体量不必要；D1 权威 + 下一次 `verifyUserIsPremium` 的 D1 回查已经能兜底，前提是把 §3 N5 的“D1 优先”落实。

---

### N3（P1，可用性）Clerk 邮箱请求网络异常会让整笔 grant 抛错

**代码位置**：`premium-grant.ts:63` 调用 `getClerkUserEmail()`；`clerk.ts:112-129` 里 `fetch` 没有 `try/catch`。

`getClerkUserEmail` 只在 `!res.ok` 时返回占位邮箱；如果 `fetch` 本身 reject（DNS、连接重置、超时、TLS 失败），异常会一路冒到 `grantPremiumForOrder` 的调用方。由于这行在插订单之前，结果是：

- 钱已经在 PayPal 扣了；
- D1 里订单和会员一条都没写；
- capture 返回 500，用户重试；
- 如果 Clerk 持续不可用，webhook 也一直失败，补偿发不出去。

这与“Clerk 只是缓存、D1 才是权威”的设计目标相反。邮箱只是对账用的附属信息，不应该阻断发放。

**修法**：

```ts
export async function getClerkUserEmail(userId: string, secretKey: string): Promise<string> {
  const placeholder = `unknown-${userId}@no-email.local`;
  try {
    const res = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
      headers: { Authorization: `Bearer ${secretKey}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) {
      console.error('Clerk user fetch failed:', await res.text());
      return placeholder;
    }
    const user = await res.json() as { email_addresses?: Array<{ email_address: string }> };
    return user.email_addresses?.[0]?.email_address || placeholder;
  } catch (err) {
    console.warn('Clerk user fetch threw; using placeholder email:', err);
    return placeholder;
  }
}
```

同时建议给所有 PayPal / Clerk 的 `fetch` 加 `AbortSignal.timeout(8_000~10_000)`，避免上游挂起把 Worker 拖到平台上限。

---

### N4（P1，补偿可靠性）webhook 把 PayPal 的瞬时失败/状态未就绪当成功，事件会被永久丢弃

**代码位置**：`src/app/api/paypal/webhook/route.ts:119-126`；`src/lib/premium-grant.ts:172-199`。

`fetchCapturedOrderSummary()` 在以下情况都返回 `null`：

- `GET /v2/checkout/orders/{id}` 返回 5xx / 429 / 404；
- 订单状态还不是 `COMPLETED`（PayPal 侧可能有几秒的最终一致性延迟）；
- token 获取失败会 throw，但 GET 失败不会。

webhook 收到 `null` 后直接 `return NextResponse.json({ received: true })`，也就是 **200 确认收到**。PayPal 不会重投，这笔补偿就永远丢了。补偿路径存在的意义，正是“用户付完款立刻关掉浏览器，同步 capture 没跑到”；如果这时 PayPal API 抖一下，用户就真的只能等人工。

**修法**：把“可重试”和“永久失败”分开。建议让 `fetchCapturedOrderSummary` 返回一个带 `retryable` 标记的结果，或在可重试场景抛出专用错误：

- `GET` 返回 5xx / 429 / 404、网络异常、token 瞬时失败 → 可重试；
- 订单状态是 `CREATED` / `APPROVED` / `SAVED` / `PAYER_ACTION_REQUIRED` → 可重试（PayPal 还没就绪）；
- 订单状态是 `VOIDED` / `PAYER_ACTION_REQUIRED` 的终态、`custom_id` 非法、金额不匹配 → 永久失败，返回 200；
- 可重试时 let webhook 返回 500，让 PayPal 按它的退避策略重投。

```ts
class RetryableOrderError extends Error {}

if (!res.ok) {
  if (res.status === 404 || res.status === 429 || res.status >= 500) {
    throw new RetryableOrderError(`PayPal order GET ${res.status}`);
  }
  return null;
}
if (order.status !== 'COMPLETED') {
  if (['CREATED', 'APPROVED', 'SAVED', 'PAYER_ACTION_REQUIRED'].includes(order.status)) {
    throw new RetryableOrderError(`Order not ready: ${order.status}`);
  }
  return null;
}
```

webhook 的 catch 里对 `RetryableOrderError` 返回 500，其余返回 200。这样既不会无限重投永久错误，也不会把瞬时错误吞掉。

---

### N5（P2，权益可见性）前端仍然只以 Clerk metadata 为准；metadata 同步失败后付费用户会被 UI 锁在免费态

**代码位置**：

- `pricing/page.tsx:129-134`
- `generate/page.tsx:183-186`
- `result/[nameId]/page.tsx:250-255`
- `account/subscription/page.tsx:60-63`
- `PayPalV6Button.tsx:262-288`（最多重试 3 次，约 1.5s / 3s）

原始 P0 修完后，D1 会在 metadata 写失败时保持会员，`verifyUserIsPremium` 也有 D1 回查。但**前端四个页面读的都是 `user.publicMetadata`**，没有一个页面在“metadata 说不是会员”时去问服务端 D1。后果是：

1. capture 返回 `metadataSynced: false`，前端重试 3 次仍失败（Clerk 429/5xx 持续超过约 5 秒，完全可能）；
2. `onSuccess` 仍然触发，2 秒后整页跳到 `/generate`；
3. 新页面加载的 Clerk user 仍然是旧的 `isPremium=false`；
4. 生成页因此把 `isPremium` 作为 false 发给 `/api/generate`，服务端不会走 `verifyUserIsPremium` 的 D1 回查，用户只能生成免费内容；
5. 结果页也只显示免费版；
6. 用户唯一能触发 D1 回查并补写 metadata 的入口是 `/api/account/summary`（账户资料页）或手动发一个 `isPremium:true` 的请求——普通用户不会这么做。

也就是说，**“D1 是权威”只在服务端成立，客户端仍然把缓存当权威**。这是原始 P0 的用户可见残留。

**修法**（推荐做一个小接口，而不是继续只重试 metadata）：

```ts
// GET /api/premium/status
// 返回 { isPremium, premiumUntil }
// 内部调用 verifyUserIsPremium(request)，命中 D1 时会顺手把 metadata 补回去。
```

然后在 `generate` / `result` / `pricing` 三个页面，当 `isLoaded && user && metadata 说不是会员` 时，挂载后请求一次这个接口；如果返回 `isPremium: true`，执行 `await user.reload()`，并用返回的 `premiumUntil` 立即更新本地状态。这样：

- Clerk 只是缓存，坏了也能在用户下一次打开页面时自愈；
- 不需要用户去账户页“碰运气”；
- 也顺带修复“metadata 的到期时间比 D1 小”的情况（见 N2 末尾）。

如果不想加新接口，也可以直接复用 `/api/account/summary`：给它补上 `premiumUntil` 字段，然后把上述三个页面的调用接上。`/api/account/summary` 已经走 `verifyUserIsPremium`，逻辑是现成的。

---

### N6（P2，体验）看门狗与 SDK 晚到的竞态还在，修复只覆盖了“正常渲染完成”这一条路

**代码位置**：`PayPalV6Button.tsx:328-337`（看门狗）、`:341-346`（SDK 加载后取容器）、`:396-401`（成功清理）、`:526`（`if (initError) return`）。

时序如下：

```text
t=0      init() 开始，await loadClassicSdk()
t=8s     看门狗触发：setInitError(...) + setIsLoading(false)
         React 重新渲染，主树（含 buttonsContainerRef）被卸载
t=8.1s   SDK resolve，init() 继续：
         const container = buttonsContainerRef.current;  // null
         if (!container) return;                          // 直接返回
         // 后面的 setInitError(null) 永远走不到
```

结果：SDK 明明已经可用，用户却被永久留在“跳转 PayPal”的兜底面板上，直到刷新页面。另一种更糟的时序是 React 还没提交这次重渲染，`container` 还是旧节点；`buttons.render(container)` 往已经要卸载的节点里画，随后 `setInitError(null)` 创建了一个新的空容器，主按钮区变成空白。

这不是支付安全问题，兜底按钮仍然可用，但它让 P2-1 的修复只完成了一半，也解释了为什么“弱网/企业代理”下仍可能看到不理想的按钮状态。

**修法**：不要在 `initError` 时提前 `return` 整个主树。把兜底面板作为**附加块**渲染，让 `buttonsContainerRef` 始终挂载：

```tsx
return (
  <div>
    {initError && <FallbackPanel ... />}
    <div style={{ display: initError ? 'none' : 'block' }}>
      {/* 原来的主树；容器始终存在 */}
      <div ref={buttonsContainerRef} />
      ...
    </div>
  </div>
);
```

或者保留提前返回，但加一个 `watchdogFiredRef`：SDK resolve 后如果 `watchdogFiredRef.current === true`，先 `setInitError(null)`，等一帧拿到新的 `buttonsContainerRef.current`，再 `buttons.render(liveContainer)`。前一种更简单、更不容易再出竞态。

---

### N7（P2，业务风险）退款/撤销没有处理，退款后会员仍然有效

**代码位置**：`src/app/api/paypal/webhook/route.ts:108-111` 只处理 `PAYMENT.CAPTURE.COMPLETED`。

目前没有处理 `PAYMENT.CAPTURE.REFUNDED` / `PAYMENT.CAPTURE.REVERSED` / `PAYMENT.CAPTURE.DENIED`。用户付 $4.99 买 30 天，申请退款后：

- PayPal 把钱退回去了；
- `orders.status` 仍是 `COMPLETED`；
- `users.premium_until` 仍是未来；
- webhook 收到退款事件也会走到 `event_type !== 'PAYMENT.CAPTURE.COMPLETED'` 的分支，直接 `received: true`。

这是明确的收入泄漏，也会让“退款测试”变成“免费续一个月”。对这个单价的产品，退款滥用不算高频，但应该至少做到“记录 + 撤销”。

**修法**：

1. 订阅并处理 `PAYMENT.CAPTURE.REFUNDED` / `PAYMENT.CAPTURE.REVERSED` / `PAYMENT.CAPTURE.DENIED`；
2. 需要能可靠地把退款事件映射回订单。当前 `orders` 只存了 PayPal order id，没有 capture id。建议在 `orders` 增加 `capture_id TEXT`（发放时从 `capture.id` 写入），退款事件用 `resource.supplementary_data.related_ids.capture_id` 或 order_id 反查；
3. 全额退款时：`orders.status = 'REFUNDED'`，从 `users.premium_until` 里扣掉这张订单对应的时长（可以简单地减 `durationSeconds`，再 clamp 到 `now`），同步 Clerk metadata；如果剩余时长 <= 0，把 `is_premium` 置 0；
4. 部分退款只记录，不撤销（或按产品策略处理）；
5. 增加一个对账脚本/日志，定期比对 PayPal 的退款列表和 `orders.status`。

如果暂时不想做自动撤销，至少要记录事件并发出告警，不能继续静默 200。

---

### N8（P3，幂等细节）幂等键的分钟边界和 checkout 的 locale 差异

**代码位置**：`checkout/route.ts:89`、`create/route.ts:55`。

- `Math.floor(Date.now() / 60_000)` 在 `12:00:59.9` 和 `12:01:00.1` 会得到两个不同的键，双击跨分钟仍可能建两张单。前端 `directLockRef` 已经挡住了同一帧的双击，所以实际风险低；如果要做服务端强幂等，需要把“用户 + tier 的待支付订单”持久化，而不是只靠时间桶。
- `checkout` 的请求体包含 `return_url`（返回语言），但幂等键不含 locale。同一用户在同一分钟内切换语言后再点，PayPal 可能因为“同一个 Request-Id、不同 body”返回 `DUPLICATE_REQUEST_ID`/422。建议把 locale 加进键：

```ts
`checkout-${userId}-${payload.tier}-${locale}-${bucket}`
```

`create` 的 body 不含 locale，不需要改。

---

### N9（P3，健壮性）金额用字符串精确比较；PayPal 返回 `1.990` 这类格式就会一直失败

**代码位置**：`src/lib/pricing.ts:75-81`、`paypal-capture.ts:194-204`。

```ts
if (PRICING[tier].amount === amountValue) return tier;
...
if (amountValue !== preAmountValue) return 400;
```

目前 PayPal 对 USD 一般返回 `"1.99"` / `"4.99"`，所以能跑；但这是把外部 API 的字符串格式当成协议。只要某次返回 `"1.990"`、`"1.9"` 或带空格，用户就会在**扣款之后**被判 `Invalid payment amount`，重试也一直是 400（webhook 的 `tierForPayment` 同样失败），又回到“付了钱没会员”。

**修法**：统一转成整数分再比较：

```ts
export function amountToCents(value: string): number | null {
  const n = Number(String(value).trim());
  return Number.isFinite(n) ? Math.round(n * 100) : null;
}

export function tierForPayment(amountValue: string, currency: string): PremiumTier | null {
  if (currency !== 'USD') return null;
  const cents = amountToCents(amountValue);
  if (cents === null) return null;
  return PREMIUM_TIERS.find((t) => PRICING[t].amountCents === cents) ?? null;
}
```

capture 里的金额一致性也改成比较 cents，并同时比较 `currency_code`。

---

### N10（P3，配置风险）构建期 PayPal client id 与运行时 `wrangler.toml` 可能不是同一个环境

**代码位置**：`.github/workflows/deploy.yml:66-77`、`wrangler.toml:35-41`、`PayPalV6Button.tsx:105-110`。

客户端 bundle 的 `NEXT_PUBLIC_PAYPAL_CLIENT_ID` 来自 GitHub Actions secret，在构建期内联；服务端 `getPayPalConfig()` 运行时读的是 Worker 的 `NEXT_PUBLIC_PAYPAL_CLIENT_ID`（`wrangler.toml [vars]` 或 Dashboard 变量）。两者必须是**同一个 live app 的 client id**。如果 GitHub secret 是 sandbox id，生产页面会用 sandbox SDK，而服务端用 live API，建出来的订单互不认，表现就是“按钮能点，付款后一直失败”。

另外，`NEXT_PUBLIC_PAYPAL_ENV` 只写在 `wrangler.toml [vars]`，而 `[vars]` 是运行时变量，不会在 `next build` 时自动变成 `process.env.NEXT_PUBLIC_PAYPAL_ENV`。客户端 `isSandboxClient()` 目前靠 client id 里是否包含 `sandbox`/`sb-` 来猜测。建议在 `deploy.yml` 的 Build 步骤显式加：

```yaml
NEXT_PUBLIC_PAYPAL_ENV: live
```

并在上线前人工核对三处一致：PayPal Live app 的 Client ID、`wrangler.toml` 的 `[vars]`、GitHub Actions 的 `NEXT_PUBLIC_PAYPAL_CLIENT_ID`。这是配置项，不是代码 bug，但一旦错了，所有代码级测试都绿也没用。

---

### N11（P3，性能/稳定性）没有超时和 token 缓存

`src/lib/paypal.ts:40-62` 每次 capture / create / webhook 都重新换 access token；`clerk.ts:112` 和 `premium-grant.ts` 的 fetch 也没有超时。PayPal token 通常有 9 小时有效期，可以在 Worker isolate 里做模块级缓存（注意多 isolate 各自缓存，不影响正确性）。超时问题见 N3。

### N12（P3，数据语义）`is_premium` 过期后不复位

`users.is_premium` 只在发放时置 1，过期后仍是 1；所有访问判断都看 `premium_until`，所以目前不构成越权。但任何只读 `is_premium` 的报表、后台或未来代码都会误判。可以考虑在读取时惰性修正，或用定时任务清理：

```sql
UPDATE users SET is_premium = 0
WHERE is_premium = 1 AND premium_until IS NOT NULL AND premium_until <= strftime('%s','now');
```

这不是付款链路的阻塞项，但建议在下次迁移时一起做。

---

## 四、测试执行情况与现有测试的边界

### 4.1 本次实际做了什么

- 逐文件阅读了 `paypal.ts`、`paypal-capture.ts`、`premium-grant.ts`、`premium-status.ts`、`clerk.ts`、`pricing.ts`、`rate-limit.ts`、`cloudflare.ts`、四个 `/api/paypal/*` 路由、`/api/orders`、`/api/account/summary`、`/api/webhooks/clerk`、`middleware.ts`、`next.config.ts`、`wrangler.toml`、CI workflow；
- 逐文件阅读了 `scripts/test-premium-grant.mjs`、`scripts/sandbox-payment-e2e.mjs`、`scripts/smoke.mjs`，核对它们断言了什么、没断言什么；
- 用手工状态机推演了 8 条路径：SDK 首次支付、SDK metadata 失败重试、`COMPLETED` 重试、直跳式 return、webhook 补偿、wrong user 捕获、续费叠加、并发续费；
- 对照了 `docs/CODE-REVIEW-2026-12-07.md`、`FIX-PLAN`、`MANUAL-CHECKS` 的验收记录。

### 4.2 未能执行的

本会话的 Linux 沙箱还在下载，`mcp__workspace__bash` 返回 `Workspace still downloading`，因此以下命令没有实际跑：

```bash
npm run test:payment
npm run test:payment:sandbox -- --mock-paypal
npx tsc --noEmit
npm run lint
npm run check:i18n
npm run build:worker
```

这不是代码失败，是环境限制。请在本机按 §6 执行；如果这些命令红了，以命令输出为准，不要以本报告的静态判断为准。

### 4.3 现有测试能证明什么、不能证明什么

**`npm run test:payment`（38 项断言，CI 已接入）**

证明：

- `premium-grant.ts` 的真实 SQL 在 `schema.sql` 上能写入；
- 首次发放写 `orders.amount_cents=199`、`users.is_premium=1`、`premium_until≈now+24h`；
- 同一订单重复处理不重复叠加；
- 未到期续费顺延；
- 已过期再购买从当下重算；
- Clerk metadata 失败时 D1 仍是会员、不抛错；
- `db.batch` 在缺表时整批回滚。

**不能证明**：

- 生产库的表结构与 `schema.sql` 一致（它用的是本地副本）；
- `captureOrderAndGrant` 的 PayPal 往返（由 e2e 覆盖）；
- 路由层鉴权、限流、幂等键、return 路由、webhook；
- N1 的“订单已存在但用户行未更新”恢复场景；
- N2 的并发读改写；
- N3 的 Clerk 网络异常；
- N7 的退款；
- 前端 metadata 同步失败后的可见性。

**`npm run test:payment:sandbox -- --mock-paypal`（32 项）/ 真 sandbox（35 项，CI 只跑 mock）**

证明：

- 加载的是真实的 `paypal-capture.ts`；
- 用别人的 userId 捕获同一张 APPROVED 订单会在扣款前被 403 拒绝；
- 捕获后重新 GET 订单，不会因为 capture 响应缺 `custom_id` 误判 403；
- 正主捕获后本地库写入 `amount_cents=199` / `users.is_premium=1`；
- 同一订单重复捕获走幂等分支、不重复记账。

不能证明：

- 路由层的 Clerk 鉴权、rate limit、`PayPal-Request-Id`；
- `/api/paypal/return` 的 302 落地；
- `/api/paypal/webhook` 的验签和补偿；
- live 账号能否收款；
- 并发、恢复、退款、前端。

**文档记录**：2026-12-08 的真 sandbox 首跑曾抓到“捕获响应不回显 `custom_id`”并修复，之后 35/35 通过。这段记录与当前代码一致，可信度较高。但它仍然是 sandbox，不是 live。

### 4.4 建议补的自动化用例

1. 续费崩溃恢复（N1）：预置有效会员 + 预先插入订单行，重试后时长应增加；预置过期会员同理。
2. 并发两笔订单（N2）：最终时长应为两笔之和，不是其中一笔。
3. Clerk 网络异常（N3）：把 `fetch` 对 `api.clerk.com` 改成 reject，`grantPremiumForOrder` 仍应成功写 D1。
4. 金额格式（N9）：`"1.990"`、`"1.9"` 应映射到 day_pass，不应 400。
5. webhook 瞬时失败（N4）：PayPal GET 返回 500 / 订单仍是 APPROVED 时，webhook 应返回 500，而不是 200。
6. 退款（N7）：全额退款后 `orders.status=REFUNDED`、会员到期时间被扣回。
7. 前端状态（N5）：模拟 metadata 未同步，打开 `/generate` 应能通过 `/api/premium/status` 自动恢复，而不是一直免费。

---

## 五、建议的修复顺序

1. **N1 + N2（同一个 PR，最高优先）**：`db.batch` 包住“插订单 + 写用户”，`premium_until` 用 `MAX(...) + duration` 原子叠加，恢复分支不再凭 `is_premium=1` 判断“已处理”。这一步直接消灭“付了钱 D1 少一段”的可能。
2. **N3**：`getClerkUserEmail` 加 try/catch + 超时，邮箱失败只降级为占位符。这一步让 D1 发放真正不依赖 Clerk。
3. **N4**：webhook 区分可重试/永久失败，瞬时错误返回 500。这一步保证“用户关掉浏览器”的补偿路径可靠。
4. **N5**：加 `/api/premium/status`（或扩展 `/api/account/summary`），让 generate/result/pricing 在 metadata 说“不是会员”时向 D1 要一次真相，并 `user.reload()`。这一步修复用户可见的“付了钱仍是免费”。
5. **N6**：PayPal 按钮不要在 `initError` 时卸载主容器；或加 `watchdogFiredRef` 重新渲染。低风险，纯前端。
6. **N7**：退款/撤销事件处理。需要给 `orders` 加 `capture_id`（可能还有 `refunded_at` / `refund_amount_cents`），属于一次小迁移；可以先做“记录 + 告警”，再做自动撤销。
7. **N8–N12**：幂等键 locale、金额 cents、构建期 env、超时/token 缓存、`is_premium` 复位，攒成一个清理 PR。

---

## 六、上线前验收清单

### 6.1 本机质量门

```bash
cd ~/Chinesename

npm run test:payment
npm run test:payment:sandbox -- --mock-paypal
npx tsc --noEmit
npm run lint
npm run check:i18n
npm run build:worker
```

期望：`test:payment` 38/38；mock e2e 32/32；其余 0 error。任何一项红，都不要继续部署。

### 6.2 真实 sandbox（可选，但建议）

按 `docs/MANUAL-CHECKS-2026-12-08.md` §P2-2：

```bash
# 新建 .env.paypal-sandbox.local（不进 git），只放 sandbox 凭据
npm run test:payment:sandbox
```

期望：35/35；订单 APPROVED → 捕获 → 本地 orders/users 写入；重复捕获幂等；用别人的 userId 捕获在扣款前 403。

### 6.3 生产 D1 表结构与数据

```bash
npx wrangler d1 execute chinesename_db --remote --json \
  --command "PRAGMA table_info(orders)"
npx wrangler d1 execute chinesename_db --remote --json \
  --command "PRAGMA table_info(names_private)"
npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT COUNT(*) AS n FROM orders"
npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT COUNT(*) AS n FROM users"
```

期望：`orders` 有 `amount_cents`；`names_private` 存在；如果 `orders` 仍为 0，说明还没有成功支付，P0-2 是首跑，不是回归。

### 6.4 生产密钥与 PayPal 配置

```bash
npx wrangler secret list
```

确认 `CLERK_SECRET_KEY`、`PAYPAL_CLIENT_SECRET`、`PAYPAL_WEBHOOK_ID`、`CLERK_WEBHOOK_SECRET` 都存在。再核对：

- PayPal Live app 的 Client ID 与 `wrangler.toml [vars]`、GitHub Actions `NEXT_PUBLIC_PAYPAL_CLIENT_ID` **三处一致**；
- PayPal Webhook 订阅 `PAYMENT.CAPTURE.COMPLETED`，URL 为 `https://getyourchinesename.com/api/paypal/webhook`，Webhook ID 与 `PAYPAL_WEBHOOK_ID` 一致；
- `PAYPAL_API_URL` 是 `https://api-m.paypal.com`；
- 生产构建显式设置 `NEXT_PUBLIC_PAYPAL_ENV=live`。

**不要**用 `wrangler secret put` 从本地 `.env.local` 推生产值（AGENTS.md 红线）；只在 Dashboard 或 GitHub Actions 加密变量里维护。

### 6.5 真实 live 支付（P0-2）

用 `$1.99` Day Pass，测试账号，无痕窗口：

1. 先验登录：注册 → `/account/favorites` 不应再显示 Sign in → 生成一个名字并收藏 → 查 D1 的 `generation_limits` 是否有 `user:` 前缀（证明 middleware 验签通过）。
2. 开 `npx wrangler tail chinesename-web --format pretty`。
3. 在 `/pricing` 点 Day Pass，完成 live 付款。
4. 期望落到 `?paypal=success`，2 秒后到 `/generate`；`/account/subscription` 显示已激活，到期约 24 小时后。
5. 查 D1：`orders` 一行、`amount_cents=199`、`status=COMPLETED`；`users` 一行、`is_premium=1`、`premium_until≈now+86400`。
6. 回 `/generate`，用会员字段（自定义姓氏、生日、nameStyles）生成，确认高级内容出现，姓氏拼音正确。
7. 在 PayPal 后台退款。**当前代码不会自动撤销**（N7）；这一步会验证 N7 是否存在，退款后会员仍然有效是预期中的已知缺陷，不是新 bug。
8. 如果第 4 步没到 success：看 `wrangler tail` 里 `/api/paypal/return` 的错误，以及 webhook 有没有收到 `PAYMENT.CAPTURE.COMPLETED`。权益由 webhook 补偿；到账但 return 失败，说明 return 端点有问题；两边都没到账，说明 `grantPremiumForOrder` 或 D1 表结构有问题。

### 6.6 建议加一条“强制 metadata 失败”的 sandbox 验收

在本地/sandbox 临时把 `updateClerkUserMetadata` 改成抛错（或加一个仅测试用的 env flag），走一遍：

- capture 应返回 200 + `metadataSynced:false`；
- D1 `orders`/`users` 已写入；
- 前端重试同一 orderId 应返回 200（`alreadyProcessed:true`），不是 400；
- 如果 Clerk 一直失败，N5 的 `/api/premium/status` 应让用户下次打开页面时恢复会员显示。

这条是原始 P0 的验收标准，修复后仍然值得保留为回归测试。

---

## 七、本次审查的边界

- 本次重点在付款链路；SEO / 可访问性 / 设计系统等非付款项只做了代码抽查（`seo.ts`、`sitemap.ts`、`surname-pinyin.ts` 等），没有重新跑 143 页构建产物核对。
- 没有连生产 D1 / PayPal / Clerk，也没有执行任何真实支付；所有“生产状态”结论都来自仓库文档，必须用 §6 的命令复核。
- 没有修改源码。如果确认要修 N1/N2，建议单独开一个 PR，先补 §4.4 的回归测试，再改 `premium-grant.ts`；这两项涉及钱，不能用“看起来对”代替测试。
- 本报告中的行号对应当前仓库状态；改动后请以实际代码为准。

---

*复审时间：2026-12-10*

---

## 八、2026-12-10 修复实施记录

按本报告 §5 的顺序，已完成以下修改（未改动数据库结构，不需要新迁移）：

| 编号 | 状态 | 改动 |
|---|---|---|
| N1 + N2 | 已修 | `src/lib/premium-grant.ts`：订单插入与用户权益写入放进同一个 `db.batch`（单事务）；`premium_until` 改为 `MAX(已有到期时间, now) + 本单时长` 的原子 SQL；恢复分支不再凭 `is_premium=1` 重复发放，只有用户行缺失时按 `orders.created_at + 时长` 重建 |
| N3 | 已修 | `src/lib/clerk.ts`：`getClerkUserEmail` 增加 try/catch + 5s 超时，网络异常降级为占位邮箱；metadata 更新加 8s 超时 |
| N4 | 已修 | `src/lib/premium-grant.ts` + `src/app/api/paypal/webhook/route.ts`：新增 `RetryablePayPalError`；PayPal 5xx/429/404、订单尚未 COMPLETED 时抛可重试错误，webhook 返回 500 让 PayPal 重投；永久校验失败仍返回 200 |
| N5 | 已修 | 新增 `src/app/api/premium/status/route.ts` 与 `src/lib/use-authoritative-premium.ts`；`src/lib/premium-status.ts` 改为 D1 优先、正向回写 metadata；generate / result / pricing / subscription 四个页面接入，metadata 落后时自动恢复会员态 |
| N6 | 已修 | `src/components/PayPalV6Button.tsx`：兜底面板改为附加块，不再提前 `return` 卸载主容器；看门狗晚触发后 SDK 仍能渲染并清掉 `initError` |
| N7 | 已修 | `src/lib/premium-grant.ts` 新增 `revokePremiumForRefund()`；webhook 处理 `PAYMENT.CAPTURE.REFUNDED` / `PAYMENT.CAPTURE.REVERSED`，全额退款标记 `REFUNDED` 并扣回时长、撤销会员；部分退款只记录 |
| N8 | 已修 | `src/app/api/paypal/checkout/route.ts`：`PayPal-Request-Id` 加入 locale，避免同键不同 body |
| N9 | 已修 | `src/lib/pricing.ts` 新增 `amountToCents()`；`tierForPayment` 与 capture 金额一致性改为按整数分 + 币种比较 |
| N10 | 已修 | `.github/workflows/deploy.yml`：构建期显式设置 `NEXT_PUBLIC_PAYPAL_ENV=live` |
| N11 | 部分 | `src/lib/paypal.ts` 增加 access token 模块级缓存 + 10s 超时；Clerk 请求已加超时。PayPal 订单 GET/capture 的逐请求超时未全部加，留到清理批次 |
| N12 | 未做 | `is_premium` 过期后不复位；当前所有访问判断都看 `premium_until`，不构成越权，留到下次迁移 |

**测试**：`scripts/test-premium-grant.mjs` 增加了 4 组用例：

- §9 Clerk 邮箱接口 reject 时，发放仍成功、邮箱降级为占位符；
- §10 订单存在但用户行缺失时，按订单创建时间重建，不按 now 重新发一段；
- §11 `"1.990"` / `"4.990"` 等金额写法按整数分正确映射；
- §12 全额退款扣回时长、撤销会员、重复退款幂等。

同时把 §4 的续费断言从“差 30 天”加强为“两笔订单累加为 24h + 30d”。

**2026-12-10 本地执行结果（用户机器）**：

```bash
npm run test:payment
npm run test:payment:sandbox -- --mock-paypal
npx tsc --noEmit
npm run lint
npm run build:worker
```

- `test:payment`：**59/59 通过**，新增的 §9–§12 全部通过；
- `test:payment:sandbox -- --mock-paypal`：**32/32 通过**；
- `npx tsc --noEmit`：无输出（通过）；随后 Next build 也显示 `Finished TypeScript`；
- `npm run lint`：**0 error / 15 warning**；其中 14 条是既有的 `<img>`、未使用变量、ref cleanup 告警，1 条是 `use-authoritative-premium.ts` 里多余的 eslint-disable，已删除；
- `npm run build:worker`：成功；构建路由表里能看到新增的 `ƒ /api/premium/status`。

测试脚本的 `MODULE_TYPELESS_PACKAGE_JSON` 警告是因为 `package.json` 没有 `"type": "module"`；测试仍正常通过，不建议为了消警告去改模块类型（会影响 Next/CommonJS 兼容）。

**上线前还要做两件配置动作**：

1. PayPal Dashboard → 该 Webhook → 订阅事件里补上 `PAYMENT.CAPTURE.REFUNDED` 与 `PAYMENT.CAPTURE.REVERSED`，否则 N7 的代码收不到事件；
2. 按 §6.4 核对 GitHub `NEXT_PUBLIC_PAYPAL_CLIENT_ID`、`wrangler.toml [vars]`、PayPal Live app 三处 client id 一致，并确认 `PAYPAL_WEBHOOK_ID` / `CLERK_WEBHOOK_SECRET` 仍是生产值。

*修复实施：2026-12-10*
