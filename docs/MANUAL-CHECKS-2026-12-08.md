# 上线后人工验收清单（2026-12-08）

第一轮修复已于 2026-12-08 部署到生产（commit `d4d31ca`）。代码门禁、构建产物、
线上 SEO/缓存/接口层面的验证已全部完成并通过。

本文件只列**必须由你本人完成**的部分——它们都需要登录态、真实支付、或者
Cloudflare / Clerk / PayPal 后台权限，任何自动化脚本都打不了。

按顺序做。P0 做完才算「这次发布安全」，P1 是发布后一周内该补的，P2 可以慢慢来。

---

## 0. 准备（一次性）

```bash
cd ~/Chinesename
npx wrangler login          # 浏览器授权，只需一次
npx wrangler whoami         # 确认账号正确，且能看到 chinesename_db
```

`whoami` 里如果看不到 D1 权限，后面的 `--remote` 查询会失败，那时在
Cloudflare Dashboard 建一个带 D1 Edit + Workers Edit 的 API Token 再
`export CLOUDFLARE_API_TOKEN=...`。

**红线提醒（AGENTS.md）**：全程不要用 `wrangler secret put` 往生产写任何值。
下面所有操作只读或只动数据，不碰 secret。

---

## P0-1　核对生产 D1 表结构（✅ 2026-12-08 已执行，**发现问题并修复**）

> **执行结果：生产库没跑过 `2026-10-25` 那次迁移。**
> `orders` 只有 7 列（缺 `amount_cents`），`names_private` 表不存在。
> 本地库有这两样，所以是 `--remote` 那条漏了。
>
> 直接后果（四条链路挂掉，都不是降级）：
> 1. 付款写订单 `no such column: amount_cents` → 500 → 用户付了钱没会员；
>    webhook 补偿走同一个 `grantPremiumForOrder`，同样失败 → PayPal 无限重投。
> 2. 注销账号：`names_private` 的 DELETE 在 `critical` 数组里 → 500 → Clerk 无限重试。
> 3. 单条删名：`db.batch` 含 `DELETE FROM names_private` → 整批失败 → 500。
> 4. 会员带生日生成：`generate` 把 `names` 和 `names_private` 放同一个
>    `db.batch`（单事务），后者失败会回滚前者 → 名字不落库 → 分享页和
>    sitemap 都收不到，且只有一行 `console.error`。
>
> 修复方式：建 `names_private`、回填历史 `birthDate`、给 `orders` 补
> `amount_cents` 并回填。三段 SQL 见下，已按幂等性分开。

下面保留原始核对方法，便于以后复查。

为什么必须先做这个：`src/lib/premium-grant.ts` 里写订单是

```sql
INSERT INTO orders (id, user_id, amount, amount_cents, currency, status, ...)
```

`amount_cents` 是 2026-10-25 那次迁移加的列，迁移脚本在
`src/db/migrations/2026-10-25-privacy.sql`。**如果生产库没执行过这个迁移，
付款成功后写订单会报 `no such column: amount_cents`，用户钱付了、会员没到账。**
这条路径 smoke 测不出来，只有真实支付才触发。

```bash
npx wrangler d1 execute chinesename_db --remote --json \
  --command "PRAGMA table_info(orders)"

npx wrangler d1 execute chinesename_db --remote --json \
  --command "PRAGMA table_info(names_private)"

npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
```

**期望**：`orders` 的列里出现 `amount_cents`；`names_private` 表存在；
表清单里有 `users / orders / names / names_private / favorites /
generation_limits / tts_limits`（`names_history` 有没有都行，代码已不依赖它）。

**修复用的三段 SQL**（已实际执行过；用 heredoc 写文件再 `--file`，避免
shell 吃掉 `$.birthDate` 和引号）：

仓库根目录已有三份现成文件（`fix-a.sql` / `fix-b.sql` / `fix-c.sql`，跑完可删）：

```bash
cd ~/Chinesename
npx wrangler d1 execute chinesename_db --remote --file=fix-a.sql
npx wrangler d1 execute chinesename_db --remote --file=fix-b.sql
npx wrangler d1 execute chinesename_db --remote --file=fix-c.sql
```

A 建 `names_private` 表与索引；B 先把历史 `birthDate` 搬进私有表、再从
公开 JSON 剥离（顺序不能反）；C 给 `orders` 补 `amount_cents` 并回填。

A、B 幂等可重跑；C 的 `ALTER TABLE` 重跑会报 `duplicate column name`，
那说明已经加过了，跳过即可。建表和加列之后 Worker 的预编译语句缓存
会失效几秒，无所谓。

**已在本地用「生产形态」副本演练过**（删掉 `names_private`、重建无
`amount_cents` 的 `orders`）：建表成功、索引建立、2 条有 owner 的记录
birthDate 正确搬入、匿名记录按设计丢弃不回填但同样从 JSON 剥离、
`1.99 → 199` / `4.99 → 499` 回填正确、重跑 A/B 无副作用。

**同类隐患的排查结论**：`2026-10-25-privacy.sql` 是仓库里唯一的迁移文件，
它包含的三件事（建 `names_private`、剥离 `birthDate`、加 `amount_cents`）
生产上**一件都没做**。也就是说那次迁移整体漏执行，不存在「做了前两件漏了第三件」
的半完成状态。以后再改表结构，务必在本地 `--remote` 跑完立刻 `PRAGMA` 复核，
不要只看 `--local` 通过。

### P0-1b　全表结构复核（✅ 2026-12-08 已执行，无其它漂移）

修复后把六张业务表逐一比对 `src/db/schema.sql`，列数全部一致：

| 表 | 列数 | 表 | 列数 |
|---|---|---|---|
| `users` | 5 ✅ | `names_private` | 4 ✅ |
| `names` | 7 ✅ | `generation_limits` | 3 ✅ |
| `favorites` | 3 ✅ | `tts_limits` | 3 ✅ |
| `orders` | 8 ✅ | `names_history` | 8（代码已无写入点，闲置） |

`names_history` 与 `schema.sql` 声明也一致，但全仓无任何写入点，属于早期扁平
历史结构，代码不再依赖。

**复核时踩到的两个坑**（以后再查表结构会用到）：

1. **D1 把复合 SELECT 的 UNION 项数限制为 5**，写 7 个会报
   `too many terms in compound SELECT: SQLITE_ERROR [code: 7500]`。
   标准 SQLite 默认允许 500。超过 5 张表就拆成多条命令，或者用 `;` 分隔的
   多语句（多语句不受复合 SELECT 限制）。
2. **`rows_written` 不能用来推断表里有几行数据。** D1 这个计数器把内部结构
   写入也算进去：`ALTER TABLE` 改 `sqlite_schema` 里的表定义就记 1 次写，
   与表内是否有数据无关；`CREATE TABLE` + `CREATE INDEX` 合计 4 次。
   要数行数必须直接 `SELECT COUNT(*)`，不要看统计行。
   （`fix-c` 显示「1 written」时曾据此误判「生产库里已有一笔订单」，实为 `ALTER` 的记数。）

### P0-1c　历史数据现状（✅ 2026-12-08 已执行）

生产库 `orders` = **0 行**，`users` = **0 行**。`users` 只在
`grantPremiumForOrder` 里、订单插入成功之后才写入，所以两者为空是同一个事实：
**收款链路至今零成功**。

由此得出两个结论：

- 「历史上有人付了钱没到账、需要手工补授权」这个风险**不存在**，无需任何数据补救。
- 反过来说，P0-2 不是回归验证，而是这条链路**第一次被真实跑通**。
  测试时若没跳到 `?paypal=success`，不要当小瑕疵处理——它可能从来没工作过。

全表计数（2026-12-08 实测）：

| 表 | 行数 | 读法 |
|---|---|---|
| `names` | 18（其中 `user_id` 非空 **0**） | 18 个名字全是匿名生成的 |
| `favorites` | 0 | 没人收藏过 |
| `names_private` | 0 | 没有会员带生日生成过 |
| `users` | 0 | **没有过任何登录态写入** |
| `orders` | 0 | 没有过任何成功订单 |
| `generation_limits` | 25 | 主要是 `ip:` 键（匿名）与 `paypal:` 键 |
| `tts_limits` | 32 | TTS 有真实调用 |

`names` 有 18 行而 `users` 有 0 行并不矛盾：`generate` 对匿名请求也落库（`user_id` 写 NULL），
这样分享链接和 sitemap 才收得到。所以**要判断「有没有人登录用过」，看 `names.user_id`
不准，要看 `generation_limits` 的主键前缀**——已登录走 `user:{userId}`、匿名走
`ip:{ip}`、PayPal 走 `paypal:{action}:{userId}`（见 `src/lib/rate-limit.ts`）。
只要出现一条 `user:` 或 `paypal:` 键，就证明服务端验签成功过。

```bash
npx wrangler d1 execute chinesename_db --remote --json --command "
SELECT substr(ip, 1, 6) AS prefix, COUNT(*) AS n, SUM(count) AS hits
FROM generation_limits GROUP BY prefix ORDER BY n DESC"
```

这条也能顺带回答另一个问题：**这个站到底有没有真人流量**。如果只有 `ip:` 和
`paypal:` 没有 `user:`，说明一直有人在匿名生成/TTS，但从来没人注册登录。

---

## P0-2　真实支付全链路（20 分钟 + 退款）

这是唯一一条「钱真的动了」才能验的路径。用 `$1.99` 的 Day Pass 测最省钱，
测完在 PayPal 后台退款。

> **付款前先跑本地发放测试**（`npm run test:payment`，已在 CI 门禁里）：
> 38 项断言，不需要 secret、不联网、不花钱，验证的是 `premium-grant.ts` 里
> **逐字相同**的那段 SQL 打在 `schema.sql` 上能否写入、幂等重入会不会重复
> 叠加有效期、续费是否顺延、Clerk metadata 失败时 D1 是否仍是会员。
> 它全绿说明「代码 + 表结构」这一半没问题，剩下的不确定性只在 PayPal 的
> 真实对接上。它红了就别去付款——那是白花钱。

> **注意这不是回归验证，而是首跑。** 2026-12-08 查库确认生产 `orders` 与
> `users` 都是 0 行（见 P0-1c），也就是说这条链路历史上从未成功过一次。
> 所以这一步失败不等于「改坏了」，而是「本来就没有过」。任何一步不对都
> 直接查日志，别用「重试一下看看」放过。

**准备**：无痕窗口（避免已有登录态干扰），登录一个**可以删掉的测试账号**
（比如用 Gmail 的 `你的邮箱+test1@gmail.com` 这种别名注册）。

> **先花 2 分钟验登录本身。** 生产上从没有过任何登录态写入（见 P0-1c），
> 所以「注册登录 + 服务端验签」这一步也是首跑。它坏了，付款只会得到 401，
> 而 401 会被误读成「PayPal 有问题」。先确认这一环：
>
> 1. 无痕窗口打开 https://getyourchinesename.com/sign-up ，用临时邮箱注册；
> 2. 登录后进 `/account/favorites`，**不应该**再看到「Sign in」引导卡片；
> 3. 回 `/generate` 生成一个名字（免费额度 1 个），然后去该结果页点收藏；
> 4. 立刻查库看服务端有没有认到你的账号：
>
> ```bash
> npx wrangler d1 execute chinesename_db --remote --json --command "
> SELECT 'users' t, COUNT(*) n FROM users
> UNION ALL SELECT 'favorites', COUNT(*) FROM favorites
> UNION ALL SELECT 'names_with_owner', COUNT(*) FROM names WHERE user_id IS NOT NULL
> UNION ALL SELECT 'user_keys', COUNT(*) FROM generation_limits WHERE ip LIKE 'user:%'"
> ```
>
> **期望**：`user_keys ≥ 1`（证明 middleware 验签通过并把 `x-clerk-user-id`
> 传下去了），`favorites ≥ 1`，`names_with_owner ≥ 1`，`users` 仍可能是 0
> （`users` 只在付款成功后写，生成和收藏都不写它，这是正常的）。
>
> **如果 `user_keys = 0`**：说明服务端没认到登录态。此时不要继续测付款，
> 先查 `wrangler tail` 里有没有 `Clerk token verification failed`——那是
> `CLERK_SECRET_KEY` 的问题；没有这条日志则多半是 middleware 没注入请求头。
> 这一步的失败会让后面的付款必然 401，白花钱。

**正式付款**：

1. 打开 https://getyourchinesename.com/pricing ，确认两张卡片显示 `$1.99` / `$4.99`。
2. 点 Day Pass 的 PayPal 按钮，在 PayPal 页面用真实卡付款。
3. 观察付款后的落点：应该是 `…/pricing?paypal=success`，页面顶部出现
   成功提示条，URL 里的 `?paypal=` 参数被自动清掉。
4. 进 `/account/subscription`，确认显示「已激活」且到期时间是 24 小时后。
5. 回 `/generate`，用会员字段生成一个名字：填**自定义姓氏**（如「解」）、
   **生日**、选 **nameStyles**。结果页应显示高级内容（书法卡下载、五行分析）。
   顺便验一下 P1-4：姓氏拼音要显示 `Xiè` 而不是汉字，也不该是空的。
6. 退款：PayPal → Activity → 找到这笔 → Refund。

**然后查库核对**：

```bash
npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT id, user_id, amount_cents, currency, status, created_at FROM orders ORDER BY created_at DESC LIMIT 5"

npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT id, email, is_premium, premium_until FROM users ORDER BY created_at DESC LIMIT 5"
```

**期望**：`orders.amount_cents = 199`、`status = 'COMPLETED'`；
`users.premium_until ≈ 现在 + 86400`。

**顺手验幂等**：在定价页对同一个按钮**快速连点两次**。付款页里只应出现
一个订单；PayPal Activity 里也只应有一条。服务端幂等键是
`checkout-{userId}-{tier}-{分钟}`，同一分钟内重复请求复用同一张单。

**如果第 3 步没跳到 success**：说明 `/api/paypal/return` 的 capture 失败了。
此时权益本该由 webhook 补偿发放——去 `/account/subscription` 刷新看有没有到账。
到账了说明兜底生效，但 return 端点本身有病，把日志发我。

付款**之前**先开一个终端，让它一直挂着，付款过程中它会实时刷日志：

```bash
cd ~/Chinesename
npx wrangler tail chinesename-web --format pretty
```

只看支付相关的两行（`wrangler tail` 是流式的，不用等）：

```
/api/paypal/return   ← 同步发放路径，失败会 console.error('Error in /api/paypal/return:')
/api/paypal/webhook  ← 兜底路径，看它有没有收到 PAYMENT.CAPTURE.COMPLETED
```

另一条排查路线不依赖日志：直接查 PayPal 订单本身有没有变成 `COMPLETED`。
如果 PayPal 那边是 COMPLETED、库这边订单还是 0 行，那问题一定在
`grantPremiumForOrder`（订单插入）而不是在 PayPal 收款。这一步能立刻把
「钱没收到」和「收到钱没发权益」分开——前者是 PayPal 配置问题，后者是我们的代码。

---

## P0-3　注销账号 → D1 清理（10 分钟）

就在 P0-2 那个测试账号上做，顺序别反。

1. 先在这个账号下**收藏一个名字**（结果页点收藏），并确保它名下至少有 1 个生成的名字。
2. 进 `/account/profile`，拉到最底下 Clerk 的账户面板，点 **Delete account**，
   按提示确认。
3. 回 Clerk Dashboard → Users，确认该用户已消失。
4. 查库：

```bash
npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT COUNT(*) AS n FROM users WHERE id = 'user_XXXX'"

npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT COUNT(*) AS n FROM names_private WHERE user_id = 'user_XXXX'"

npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT COUNT(*) AS n FROM favorites WHERE user_id = 'user_XXXX'"

npx wrangler d1 execute chinesename_db --remote --json \
  --command "SELECT COUNT(*) AS n FROM names WHERE user_id = 'user_XXXX'"
```

（`user_XXXX` 换成真实 id，从 Clerk Dashboard 或 P0-2 的 `users` 查询里拿。）

**期望**：前三个都是 `0`。第四个也是 `0`——因为代码是把 `names.user_id`
置 NULL（匿名化）而不是删行，所以该用户的**名字页仍然公开可访问**，
但页面上不再出现「删除这个名字」按钮（`isOwner` 由服务端判定）。

一次问完更省事（多语句在同一个事务里跑，只是查询没风险）：

```bash
npx wrangler d1 execute chinesename_db --remote --json --command "
SELECT 'users' t, COUNT(*) n FROM users WHERE id = 'user_XXXX'
UNION ALL SELECT 'names_private', COUNT(*) FROM names_private WHERE user_id = 'user_XXXX'
UNION ALL SELECT 'favorites', COUNT(*) FROM favorites WHERE user_id = 'user_XXXX'
UNION ALL SELECT 'names', COUNT(*) FROM names WHERE user_id = 'user_XXXX'"
```

（4 项 UNION，没有超过 D1 的 5 项上限。）

**如果四个都不是 0**：Clerk 的 webhook 没发出来或者没订阅 `user.deleted`。
去 Clerk Dashboard → Webhooks → 你的 endpoint → 确认 Events 里勾了
`user.deleted`，并且 Recent Deliveries 里有这条投递、响应是 200。
注意：生产上 `CLERK_WEBHOOK_SECRET` 是**已配置**的（smoke 实测返回 400
而不是 503），所以缺的只可能是订阅事件或 endpoint URL。

---

## P0-4　确认四个密钥是生产值（3 分钟，只读不要改）

Cloudflare Dashboard → Workers & Pages → `chinesename-web` → Settings →
Variables and Secrets，逐个确认存在且是 **Encrypted** 类型：

`CLERK_SECRET_KEY`、`PAYPAL_CLIENT_SECRET`、`PAYPAL_WEBHOOK_ID`、`CLERK_WEBHOOK_SECRET`。

再核一下 PayPal / Clerk 后台：

- PayPal Developer → Apps & Credentials → **Live** 那个 app 的 Client ID
  必须等于仓库 `wrangler.toml` `[vars]` 里那个 `AdllCds…`（生产构建已把
  这个值打进客户端 chunk，我核过了）；Secret 与上面的 `PAYPAL_CLIENT_SECRET` 同源。
- PayPal 那个 app 的 Webhook 要订阅 `PAYMENT.CAPTURE.COMPLETED`，
  URL 是 `https://getyourchinesename.com/api/paypal/webhook`，
  Webhook ID 要等于 `PAYPAL_WEBHOOK_ID`。

**为什么只要「看一眼」**：`deploy.yml` 的密钥来源只有 GitHub 加密变量，
不会读本地 `.env.local`，所以只要 GitHub Secrets 里存的是生产值就是安全的。
你不需要把值贴给任何人，也不需要重新上传。

---

## P1-1　Cloudflare Web Analytics 目前是**关的**（我发现的一个缺口）

生产 HTML 里完全没有 `static.cloudflareinsights.com/beacon.min.js`，
17 个客户端 chunk 里也搜不到这个字符串——说明
`NEXT_PUBLIC_CF_ANALYTICS_TOKEN` 在构建时是空的（GitHub Secrets 里没配）。
代码是「token 为空就不注入脚本」，所以站点没坏，只是**没有访问统计**。

这不是这次改动引入的，是之前就缺的。想补：

1. Cloudflare Dashboard → Analytics & Logs → Web Analytics → Add a site，
   填 `getyourchinesename.com`，拿到 beacon token；
2. GitHub → 仓库 Settings → Secrets and variables → Actions → 新建
   `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`，填那个 token；
3. 触发一次部署让它生效（这个值在**构建时**内联，改 secret 不会自动重发）。

---

## P1-2　观察 24 小时的运行时健康度

```bash
npx wrangler tail chinesename-web --format pretty
```

一边开着一边把站点点一遍（首页、生成、结果页、定价、账户、11 个语种各开一个）。
**要盯的**：`outcome` 是不是 `ok`、有没有 `exceededCpu`、有没有
`error code: 1102`、有没有裸的 `Internal Server Error`。

也可以直接看 Dashboard → Workers & Pages → `chinesename-web` → Logs
（`observability.logs.persist = true`，历史可查）。重点看 CPU p99 和 5xx 比例。
压测参照值：修复前 p50 已到 13.3ms、p99 942ms、3 天 107 次 exceededResources；
修复后应该显著低于这个数。

---

## P1-3　搜索引擎侧（发布后一周内）

1. Google Search Console → 站点 `getyourchinesename.com` →
   Sitemaps → 提交 `sitemap.xml`，状态应为 Success 且发现 **341** 条 URL
   （143 条静态 + 198 条名字页；D1 里名字变多，这个数会涨）。
2. URL Inspection 抽查一个名字页 `https://getyourchinesename.com/result/<某个id>`，
   确认「已编入索引」且 canonical 指向自身。
3. Search Console → 页面体验 / 国际定位，确认 11 个语种的 hreflang 没有报错。
4. Bing Webmaster Tools：IndexNow 已经在每次生成后自动 ping
   （`src/lib/indexnow.ts`，key 文件 `public/indexnow-key.txt` 线上可访问，
   我核过内容一致），过几天看「已发现 URL」有没有增长。

---

## P2-1　多语种与移动端视觉抽查（15 分钟）

自动化只能验 HTML，验不了「字有没有被字体吃掉」。重点看这三类：

- `/lo`、`/th`、`/ms`：老挝文 / 泰文 / 马来文有没有豆腐块或断行错乱
  （`public/fonts` 里有 noto-sans-lao / noto-sans-thai 的 400/700 两套）；
- 结果页的书法大字：找一个名字截图，确认笔画完整（字体栈缺字会逐字回退到宋体）；
- iPhone Safari 上走一遍：首页 → 生成 → 结果页 → 定价。重点看 PayPal 按钮
  和「下载书法卡」在 iOS 上能不能真的存图。

---

## P2-2　沙箱环境验证支付链路（不想花真钱 / 无法真付款时）

**红线**：沙箱密钥只能放本地，绝不能进 Cloudflare / GitHub。
`.gitignore` 的 `.env*` 已经覆盖，但每次 `git add` 前仍要 `git status` 确认。

### 先分清三层，别把它们的结论混起来

| 做法 | 需要什么 | 能证明什么 | 不能证明什么 |
|---|---|---|---|
| `npm run test:payment` | 什么都不需要 | SQL 语义：幂等、续费叠加、事务回滚 | 不碰网络，不碰 PayPal |
| `npm run test:payment:sandbox -- --mock-paypal` | 什么都不需要 | 本项目全部业务代码：归属校验、金额校验、捕获、发放、幂等 | 不是真 PayPal，PayPal 那侧的报文格式没验 |
| `npm run test:payment:sandbox` | sandbox client id + secret | 真实 PayPal 往返 + 上面全部 | 真钱不会到账；live 账号配置对不对没验 |

前两层随 CI / 本地随时可跑，第三层要你去 PayPal 后台拿两个值。

### 第三层怎么跑

1. 打开 https://developer.paypal.com/ → Apps & Credentials → 切到 **Sandbox** →
   建一个 app（类型选 Merchant）→ 复制 **Client ID** 和 **Secret**。
2. 在同一页 Sandbox → Accounts 里，PayPal 已经预建了一个 `sb-xxx@personal.example.com`
   的**买家**账号，点开能看到邮箱密码。付款时用它，不要用你的真实 PayPal 账号。
3. 新建 `~/Chinesename/.env.paypal-sandbox.local`（不进 git），内容：

```
PAYPAL_SANDBOX_CLIENT_ID=sb-...
PAYPAL_SANDBOX_CLIENT_SECRET=...
```

4. `cd ~/Chinesename && npm run test:payment:sandbox`

脚本会建一张 $1.99 的 sandbox 订单，把付款链接打印出来，你去点确认，
它自动查状态、捕获、写入本地库、然后把结果一条条打出来。**不需要启动 dev server，
不需要 ngrok，不碰生产库。**

### 脚本跑了什么（32 / 35 项断言）

自检（表结构、定价、env 映射）；换 token；建单；等批准；**用别人的 userId 去捕获
同一张订单，必须在扣款前被拒（403）且 PayPal 侧仍是 APPROVED**；正主捕获后本地库
写入 `orders.amount_cents=199` / `users.is_premium=1` / `premium_until≈now+24h`；
同一订单重复捕获走幂等分支、不重复记账、不叠有效期。

mock 模式 32 项（不联网），真实沙箱多出 3 项 env 映射断言，共 35 项。

第 4 步那条是最值钱的：它对应「拿到别人的 orderId 就能触发扣款」这个资金损失风险，
而且验证时机刻意放在真实扣款之前。

`--order=<订单号>` 可以复用一张**已经批准/已扣款**的订单，跳过建单和人工点确认。
上一次跑挂在半路、订单已 APPROVED 但不想再点一遍时用它。

### 真跑一次沙箱，抓到了什么（2026-12-08）

第一次真跑，第 4 步通过、第 5 步报 `Post-capture ownership mismatch: custom_id=undefined`，
用户侧会看到「订单不属于当前账号」。但钱**已经扣了**（订单当时已 COMPLETED）。

根因：`POST /v2/checkout/orders/{id}/capture` 的响应体**不保证**回显
`purchase_units[0].custom_id`。实测沙箱返回里没有这个字段，而
`captureOrderAndGrant` 的「捕获后归属校验」正是读它 —— 于是每一笔**首次**付款
都会在扣款之后被判成归属不符。只有用户手动重试，走 `COMPLETED` 分支（GET 响应
完整）才成功。

这是一个 mock 永远测不出来的 bug：假端点会把订单原样回显，恰好把缺失字段补上了。
所以现在 mock 也刻意复刻了「捕获响应不含 custom_id」，并用变异测试确认它守得住
（把修复退回旧写法，mock 模式立刻红 2 项）。

修复：捕获后重新 `GET` 一次订单，以 GET 结果为唯一事实来源；GET 失败返回 5xx 而
不是 403（403 会把用户指向「账号不对」这条错路），重试时订单已 COMPLETED，
走恢复分支成功授权，webhook 也有兜底。见 `src/lib/paypal-capture.ts` 第二步。

**教训**：`--mock-paypal` 全绿不等于链路通。mock 只会复刻你以为的语义，
真实 API 的响应形状要拿一笔真订单逐字段核对。

**修复后复验（同一轮，全新订单 4657534542246533P）**：订单从 APPROVED 开始，
走「首次扣款」那条路径，35/35 全过。PayPal 侧
`status=COMPLETED`、`capture 17E733474K748120S` 金额 `1.99 USD`；
本地 `orders` 一行（`amount_cents=199`、`status=COMPLETED`）、
`users` 一行（`is_premium=1`、`premium_until` = 当下 + 24h）。
即「点了付款就当场开通」，不再需要用户手动重试。

### 硬闸门

脚本里 `assertSandboxOnly()` 会在任何网络请求之前检查端点：只要
`PAYPAL_API_URL` 不含 `sandbox` 就直接拒绝运行。**这个脚本不可能对 live 建单。**
`--mock-paypal` 模式则只允许 `http://127.0.0.1:<port>`。

### 关于 `/api/paypal/return` 的真实回调

`checkout/route.ts` 里 return_url 是用请求自带的 `Origin` 头拼的绝对地址，
所以本地 `npm run dev` 时它就是 `http://localhost:3000/api/paypal/return`，
浏览器从 sandbox 收银台 302 回来是能落到的 —— 这一点比本文件早先版本写的
「只有生产能验」要乐观。但**不建议**为了这一跳去搭公网隧道：
上面第三层已经把「捕获 + 发放」验透了，剩下的只是「302 的 Location 拼得对不对」，
用 `npm run dev` + 本地 sandbox 配置手工点一次即可，风险和成本都更低。

### 沙箱**不能**替代的东西

真实的 live 账号能不能收款（账号状态、币种、地区限制）、真实金额到账、
`PAYPAL_WEBHOOK_ID` 配的是不是 live 那一个 —— 这三件事只有生产能验，
见 P0-2。


---

## P2-3　验收通过后打新退路 tag

现在唯一的退路是 `pre-fix-2026-12-07`（指向 `1ed9e3c`，修复前的状态）。
P0 全部通过后，把当前这个已知良好版本的退路补上：

```bash
cd ~/Chinesename
git status                      # 必须干净，且看不到 .env.local
git tag -a post-fix-2026-12-08 -m "第一轮修复验收通过（含真实支付与注销链路）"
git push origin post-fix-2026-12-08
```

以后再出问题，回滚两条路：Cloudflare Dashboard → Deployments → 选上一个
Worker version 回滚（秒级，最快）；或者 `git revert` 后走 CI。旧 tag
`pre-fix-2026-12-07` 建议再留两周，稳定后再删。

---

## P2-4　本地支付发放集成测试（✅ 已加，随 CI 每跑）

`scripts/test-premium-grant.mjs`，通过 `npm run test:payment` 运行，已接入
`.github/workflows/deploy.yml` 的质量门（在 `tsc` 之后、构建之前）。

**它证明什么**：38 项断言覆盖首次发放、幂等重入、续费叠加、过期重购、
Clerk metadata 失败降级、D1 batch 事务回滚。

**它不证明什么**（别误读）：
- 不证明 PayPal 真的能收到钱——那只能靠 P0-2。
- 不证明生产库的表结构与 `schema.sql` 一致——那要靠 P0-1 的 `PRAGMA` 核对。
  测试用的是仓库里的 `schema.sql`，生产库漂移它看不出来。
- 不覆盖 `/api/paypal/*` 路由层的鉴权、限流、幂等键，只覆盖发放函数本身。

**做法**：Node 22 自带的 TypeScript 类型擦除直接加载真实的
`src/lib/premium-grant.ts`，两个模块解析钩子把 `@/` 映射到 `src/`、把
`@opennextjs/cloudflare` 换成桩（于是 `getD1Database()` 走它自己已有的
`globalThis.DB` 兜底分支）。D1 用 `node:sqlite` 模拟，**零新增依赖**，
`unshare -rn` 断网下实测仍 38 项全绿。

**验证过它自己有效**：把 `pricing.ts` 的 `amountCents: 199` 改成 `197`，
测试立刻红 1 项；把幂等分支的 `alreadyProcessed: true` 改成 `false`，
立刻红 2 项。两次改动都已还原（`git diff` 干净）。

**它的补充（覆盖路由层之外的另一半）**：`scripts/sandbox-payment-e2e.mjs`，
`npm run test:payment:sandbox`，31 项断言。它把
`src/lib/paypal-capture.ts` 的 `captureOrderAndGrant` 原样加载起来跑，
所以覆盖到了上面说的「路由层 / 捕获层」——归属校验、金额校验、捕获时机、
发放入库、幂等重放。不带参数时打真实 PayPal sandbox（需要凭据），
带 `--mock-paypal` 时打本机假端点（不需要任何凭据，随 CI 可跑）。详见 P2-2。

---

## 对照表：哪些已经验完，不用重复做

以下都是我在生产上实测过的，你不需要再跑一遍：
canonical 自指（首页/about/privacy/terms/pricing 及 de/es/pt-BR/lo/th/ms 各页）、
og:url 与 canonical 一致、每页 12 条 hreflang、`/en/*` 单跳 307、`/account` noindex、
`x-nextjs-cache: HIT`（R2 缓存真的在用）、sitemap 从 143 涨到 341 条且含 198 条
`/result/`、结果页 OG 图返回 1200×630 PNG（连打 5 次全 200，无 1102）、
`/api/og` 非法 id 重定向到静态兜底图、两个 webhook 已配置（400 而非 503）、
跨站 POST 被 403、TTS 正常且拒绝脚本字符、`npm run smoke` 20 项 19 通过 1 警告 0 失败。
