# 代码审查报告 · ChineseName（getyourchinesename.com）

- **审查对象**：`/Users/sunqiqi/Chinesename`（Next 16 App Router + OpenNext on Cloudflare Workers + D1 + Clerk + PayPal）
- **审查维度**：安全（认证/支付/输入校验/密钥/限流/隐私）、UI 与可访问性、设计系统一致性
- **审查方式**：全量静态审查 + `tsc --noEmit` + `eslint`（0 error / 23 warning）
- **结论**：工程底子不差——支付捕获链路做了归属核验、金额二次校验、幂等锁和 webhook 兜底，CSP/HSTS 等安全头也配了。但存在 **2 个 P0**（一个可被用来打挂 Worker 并污染域名 SEO，一个是付费用户生日可被公开推算读取），以及一批系统性的暗色模式与可访问性缺陷。

> 严重度定义：**P0** 可被直接利用 / 造成不可逆损失，24h 内修；**P1** 明确的功能或合规缺陷，1 周内修；**P2** 体验与可维护性欠债，排进迭代。

---

## 一、P0 — 立即修复

### P0-1　`/api/generate` 的 `count` 只校验了 number 类型，字符串可绕过上限 → 单请求无限产出

**证据链**

| 位置 | 代码 | 问题 |
|---|---|---|
| `src/app/api/generate/route.ts:42-45` | `if (typeof body.count === 'number') { if (body.count > 5) body.count = 5 }` | 只在**是数字**时钳制；字符串 `"5000"` 直接放行 |
| `src/app/api/generate/route.ts:132-135` | `generateNames({ ...body, count: body.count \|\| 3 })` | 字符串被原样透传 |
| `src/lib/name-generator.ts:46` | `const count = input.count \|\| 3;` | 无类型收敛 |
| `src/lib/name-generator.ts:94` | `for (let i = 0; i < count; i++)` | `i < "5000"` 隐式转数字，**循环 5000 次** |
| `src/app/api/generate/route.ts:151-161` | `const stmts = results.map(...); await db.batch(stmts)` | 一次批量写 N 行 D1 |
| `src/lib/indexnow.ts:84` | `nameIds.flatMap(buildNameUrls)`（每个名字 11 个语言 URL） | N=5000 → **55,000 条 URL 打给 Bing** |

**复现**：`POST /api/generate`，body `{"englishName":"x","count":"5000"}`。限额只扣 1 次（`rate-limit` 按请求计），却返回 5000 个名字。

**影响**
1. Worker CPU/内存打满（免费额度内即可 DoS），D1 写入配额与体积被灌爆；
2. 一次性向 Bing/Yandex 提交 5.5 万条低质 URL → **域名被判 URL 灌水，SEO 直接受损**——这不是理论风险，`notifyIndexNow` 是 fire-and-forget，连失败都看不到。

**修复**

```ts
// src/app/api/generate/route.ts —— 加运行时 schema 校验（推荐 zod）
const CountSchema = z.coerce.number().int().min(1).max(5).default(3);

// 或最小改动（不引依赖）：
const rawCount = Number(body.count);
body.count = Number.isFinite(rawCount)
  ? Math.min(Math.max(Math.trunc(rawCount), 1), 5)
  : 3;
```

并把 `body` 其余字段一并校验（`categories` 目前完全没有校验，传 10 万项会让 `includes()` 变成 CPU 炸弹；`englishName` 非字符串时会 bind 非法类型进 D1）。

```ts
// src/lib/indexnow.ts —— 限流保护
const urls = nameIds.slice(0, 2).flatMap(buildNameUrls); // 单次最多 22 条
```

**验收**：`count:"5000"` 返回 400 或最多 5 条；单次 IndexNow 请求 URL 数 ≤ 40。

---

### P0-2　`name_id` 由姓名确定性派生，可预测 + 会撞主键 → 付费用户生日被公开读取

**证据链**

```ts
// src/lib/name-generator.ts:179-180
const suffix = input.isPremium ? '_p' : '_f';
const id = Buffer.from(encodeURIComponent(fullName + suffix)).toString('base64').replace(/=/g, '');
```

`name_id` **不是随机串，是"姓氏+名字"的 base64**。而：

- `src/lib/name-generator.ts:32` —— `GeneratedName` 含 `birthDate`
- `src/app/api/generate/route.ts:158` —— `JSON.stringify(r)` 整体写入 `names.data_json`（**包含生日**）
- `src/app/api/names/[id]/route.ts:49-50` —— 公开无鉴权，原样返回 `data_json`，还带 `s-maxage=604800`
- `src/db/schema.sql:38` —— `name_id TEXT PRIMARY KEY`
- `src/app/api/generate/route.ts:148` —— `INSERT OR IGNORE`

**三个后果**

1. **隐私泄露（核心）**：攻击者对任意"姓+名"组合算一次 base64 即可访问 `/api/names/<id>`，批量收割付费用户的**出生日期 + 英文名**。站点面向 de/fr/es/pt-BR 等欧盟市场，生日属 GDPR 个人数据，这是可直接投诉的量级。
2. **数据串号**：两个不同用户抽到同一个名字 → `INSERT OR IGNORE` 静默丢弃第二条，第二位用户分享出去的页面显示的是**第一个人的记录**（含别人的生日，被他当成自己的）。
3. **删除不彻底**：`src/app/api/webhooks/clerk/route.ts:54` 注销账号时只 `UPDATE names SET user_id = NULL`，`data_json` 里的生日**永久保留**，与隐私政策承诺不符。

**修复**

```ts
// 1) 随机不可枚举 ID（Web Crypto 在 Workers 原生可用）
const id = Array.from(crypto.getRandomValues(new Uint8Array(9)))
  .map(b => b.toString(36).padStart(2, '0')).join('').slice(0, 12); // ≠ 任何姓名派生

// 2) 敏感字段不入公开缓存对象
const { birthDate, ...publicData } = r;
JSON.stringify(publicData);           // data_json 只存可公开内容
// birthDate 单独存 names_private 表，仅 GET 且 user_id = 当前会话时可读

// 3) 注销时清空敏感字段
db.prepare(`UPDATE names SET user_id = NULL, data_json = ? WHERE user_id = ?`)
  .bind(JSON.stringify({ redacted: true }), userId)
```

**验收**：`/api/names/<任意可猜 id>` 不再返回 `birthDate`；同名两次生成得到两个不同 id。

---

## 二、P1 — 一周内修复

### 安全

| # | 问题 | 证据 | 修复 |
|---|---|---|---|
| P1-1 | **CSP 的 `script-src` 含 `'unsafe-inline'`**，等于放弃 XSS 防护；同时缺 `object-src 'none'` / `base-uri 'self'` / `form-action 'self'` / `frame-ancestors 'none'` | `next.config.ts:39` | 在 middleware 里生成 per-request nonce，CSP 改用 `'nonce-xxx' 'strict-dynamic'`；补全上述四条。PayPal/Clerk 已支持 nonce |
| P1-2 | **两个 webhook 的密钥从未被上传**：CI 只推了 `CLERK_SECRET_KEY` / `PAYPAL_CLIENT_SECRET` | `.github/workflows/deploy.yml:56-59`；`api/paypal/webhook/route.ts:74-78`、`api/webhooks/clerk/route.ts:23-26` 都是 fail-closed 503 | 补 `PAYPAL_WEBHOOK_ID`、`CLERK_WEBHOOK_SECRET` 到 GitHub Secrets 并加入上传步骤。**先跑 `npx wrangler secret list` 确认线上是否已手工配过**——若没有，则"支付成功但前端掉线"的补偿授权和"注销账号清理个人数据"两条链路目前都是哑的 |
| P1-3 | **限流先查后增有竞态**：并发请求同时读到 `count=0`，都放行 | `src/lib/rate-limit.ts:55-73` | 直接用单条原子语句判断：`INSERT ... ON CONFLICT DO UPDATE SET count = count + 1 RETURNING count`，再比较返回值（TTS 那版已是这个写法，可复用） |
| P1-4 | **`tts_limits` 按"IP + 分钟"建行且无清理**：单 IP 单日最多 1440 行，爬虫可造千万行 | `src/lib/rate-limit.ts:109`、`src/db/schema.sql:73-78` | 改按"IP + 小时"或改用 KV/DO 带 TTL；加 `wrangler.toml` 定时触发器，每日 `DELETE FROM tts_limits WHERE minute_key < ?` |
| P1-5 | 中间件对非 PayPal 的 `/api/*` 直接放行，**未清除客户端伪造的 `x-clerk-user-id`** | `src/middleware.ts:51-53` | 该分支里 `requestHeaders.delete('x-clerk-user-id')`。当前只有两条 PayPal 路由读它且会被覆盖，属纵深防御 |
| P1-6 | `__session` Cookie 手工解析，不支持 Clerk 的分片 Cookie（`__session_xxx`），也不做 URL 解码 | `src/lib/clerk.ts:34-41` | 用 `request.headers.get('cookie')` 解析时同时扫 `__session*` 前缀并 `decodeURIComponent`；或换 Clerk 官方 `authenticateRequest` |

### UI / 可访问性

| # | 问题 | 证据 | 修复 |
|---|---|---|---|
| P1-7 | **暗色模式对比度不达标**：`--primary-color` 在暗色变 `#EF5350`，而主按钮文字硬编码 `color: white` → **3.49:1**（16px/600 需 4.5:1）；Badge 选中态 `color:#fff !important` 撞上任意 `activeColor`，`fortune` 的 `#eab308` 只有 **1.9:1**、`nature` 的 `#22c55e` 2.26:1 | `globals.css:117`、`Button.module.css` `.variant-primary`、`Badge.module.css` `.activeBadge`、`generate/page.tsx:39` | 主按钮文字改用 `--text-on-primary`（浅色主题 `#fff`、暗色主题 `#1A1A1A`）；选中态按 `activeColor` 亮度自动选黑白字（luminance > 0.5 用深色字），并把分类色降饱和到能承载白字 |
| P1-8 | **生成表单不是 `<form>`**：名字输入框里按 Enter 什么都不发生 | `generate/page.tsx:290`（`<div>`）、`:526`（`Button onClick`） | 包 `<form onSubmit={...}>`，提交按钮 `type="submit"`。这是首屏转化路径上最廉价的一次提升 |
| P1-9 | **高级选项折叠区与付费锁层是 `div` + `onClick`**：键盘完全不可达，读屏读不到"可展开" | `generate/page.tsx:346-360`、`:366-378` | 改 `<button aria-expanded aria-controls>`；锁层改 `<a>` 或 `<button>` |
| P1-10 | **无跳过导航链接、无 `sr-only` 工具类**，键盘用户每页要穿过 5 个导航项 + 语言切换 + 2 个登录按钮才能到正文 | 全站 grep `skip-to` / `sr-only` = 0 | 在 `layout.tsx` 的 `<body>` 首行加 skip link + `globals.css` 补 `.sr-only` |
| P1-11 | **`images.unoptimized: true` + 8 处原生 `<img>`**：没有 srcset/尺寸协商，201 张 webp 全按原图下发 | `next.config.ts:13-15`；lint 报了 8 处 `no-img-element` | 保留 `unoptimized`（Cloudflare 侧优化）但给 `<img>` 补 `srcSet`（`/_next/image` 或 R2 多尺寸）；首屏姓氏图加 `fetchPriority="high"` |
| P1-12 | **结果页无骨架屏**，加载态只有一行硬编码英文 `Loading...`（11 语言站点） | `result/[nameId]/page.tsx:218-224` | 做骨架：书法字块 + 拼音条 + 三张卡片占位；文案走 `t('loading')` |

---

## 三、P2 — 排进迭代

### 安全 / 合规

1. **价格无单一事实来源**：`$1.99/$4.99` 同时存在于 3 处代码（`api/paypal/create/route.ts:30`、`lib/premium-grant.ts:14-17`）和 11 个 `messages/*.json`。改价必然漏改。→ 收敛到 `lib/pricing.ts` 导出常量，UI 从常量取。
2. **`orders.amount` 用 `REAL` 存钱**（`schema.sql:16`）→ 改 `INTEGER` 存分。
3. **`/api/generate` 不校验 Origin**：`navigator.sendBeacon`（`text/plain`，不触发预检）可跨站烧掉某用户当天的免费额度。→ 校验 `Origin`/`Sec-Fetch-Site`。
4. **`/api/tts` 依赖 Google 非公开端点**（`translate_tts?client=tw-ob`，`tts/route.ts:42`）：违反 ToS、随时可能被 IP 封禁，且等于给第三方提供免费 TTS 代理。→ 换 Workers AI 或浏览器端 `SpeechSynthesis`（后者零成本）。
5. **免费额度按"请求"而非"名字"计**：`count:5` 一次拿 5 个名字只扣 1 次配额。

### 设计系统 / 视觉一致性

6. **设计系统只活在 `globals.css`，组件普遍绕过它**：tsx 里 **287 处硬编码十六进制色值**，`pricing/page.tsx` 单页 **154 个内联 `style={{}}`**，`about` 83 个。后果是暗色模式对这些颜色完全失效（`rgba(0,0,0,0.05)` 的 hover 在深色底上等于没有）。→ 建 `--surface-subtle` / `--surface-hover` / `--text-on-primary` 等语义 token，CSS Module 收敛，内联样式只留给动态计算值。
7. **品牌语言自相矛盾**：`globals.css:84-89` 明确写"大圆角会把书法、篆刻的硬边气质拉成 SaaS 感"，把 16/20/24 全并到 12；但按钮仍是 `border-radius: var(--radius-full)`（胶囊）。→ 二选一：要么按钮改 8px 直角/微圆角对齐印章，要么承认产品偏 SaaS。
8. **结果页标题层级断裂**：`h1 ×1 → h2 ×0 → h3 ×4 → h4 ×1`（`result/[nameId]/page.tsx` + `PremiumFeatures.tsx:723`）。读屏大纲跳级，也不利于 SEO。→ 章节统一 h2、子节 h3。
9. **5 个 Tab 在 390px 必然溢出，但滚动条被隐藏**（`PremiumFeatures.module.css:42-59`），第 5 个 Tab（生肖，付费钩子）没有可发现性。→ 加右侧渐隐遮罩；切换时 `activeEl.scrollIntoView({ inline: 'center' })`；或移动端改两行 wrap。
10. **首页 hero 靠魔数叠图**：`min-height: calc(100vh - 72px)` + 装饰图 `margin-top: -38vh`（`page.module.css`）。德语/泰语标题更长 → hero 变高 → 图与 CTA 错位；移动端浏览器 `100vh` 还会被地址栏吃掉。→ 改 `min-h: clamp(560px, 78dvh, 820px)`，装饰图层改绝对定位 + `aspect-ratio`。
11. **付费用户也看到"Free users can generate once per day"**（`generate/page.tsx:525` 无条件渲染）→ 包进 `{!isPremiumUser && ...}`。这是会直接伤转化的错误承诺。
12. **导航无当前页指示**：`Header.tsx:111-117` 没有任何 active 态或 `aria-current="page"`。
13. **头像菜单/移动端菜单缺 Esc 与焦点管理**（`Header.tsx:167-247`）：只能点遮罩关闭，键盘用户被困。→ 加 `onKeyDown` Esc、`aria-controls`、关闭后焦点回到触发按钮。
14. **硬编码微文案**：`result/page.tsx:221` "Loading..."、`generate/page.tsx:285` "Begin Your Name · 开启命名之旅"、`PremiumFeatures.tsx:722` "Seal of Identity · 个人印章" —— 在 11 语言站点里固定中英双语。
15. **页脚 `<h4>` 无 `h2/h3` 父级**（`Footer.tsx`），标题层级跳级。
16. **`ProtectedEmail` 的"点击显示邮箱"** 心智成本高于收益：加 7 处字符码换来的是多一次点击和不可复制，对 SEO/转化都是负收益。更划算的是保留 `mailto:` + 图片化或用表单。
17. **`pricing/page.tsx:58` 的 `isPremium` 只看 `publicMetadata.isPremium`，不校验 `premiumUntil`**，与 `generate` 页逻辑不一致 → 到期后定价页仍显示"Already Active"。
18. **`account/*` 只有客户端守卫**（`AccountShell.tsx`），未登录用户也能拿到页面壳；数据靠 API 保护所以不算漏洞，但首屏会闪。→ 需要时加 server-side `auth()` 守卫。

---

## 四、建议的修复顺序

**今天（2 小时）**
1. P0-1 `count` 校验 —— 一处改动，消掉最高危的 DoS + SEO 风险
2. P1-2 确认/补齐两个 webhook 密钥 —— 关系到"付款未到账"和"注销不彻底"
3. P1-11 免费用户看到付费限制文案 —— 一行条件渲染，直接保护转化

**本周**
4. P0-2 `name_id` 随机化 + `birthDate` 移出公开缓存（需一次数据迁移脚本，老 id 保留兼容）
5. P1-7 对比度 token（暗色模式按钮、Badge 选中态）
6. P1-8 / P1-9 表单语义化 + 折叠区按钮化
7. P1-1 CSP nonce

**下个迭代**
8. 设计 token 收敛（先做 `pricing` 单页，它是内联样式最重的样本）
9. 结果页骨架屏 + Tab 可发现性
10. P1-4 限流表 TTL 与清理

---

## 五、已经做对、不要动的部分

- **支付捕获链路的纵深防御**：先 `GET` 订单核验 `custom_id` 归属 → 校验 `APPROVED` → 捕获 → 再核验归属与金额 → `orders` 主键做幂等锁 → webhook 补偿。金额与币种只认服务端常量表，客户端传什么都不影响价格。这块质量高于多数同类项目。
- **Clerk 验签走 `@clerk/backend` 而非 `auth()`**，并且 `authorizedParties` 白名单写死——为 Workers 运行时做的这个取舍是对的。
- **字体策略**：Inter + Source Serif + 志莽行三套自托管，`font-display: swap`，楷体明确禁用 faux bold，泰/老挝语单独放宽 `--heading-line-height`。这是真正懂排版的人才会写的东西。
- **`prefers-reduced-motion` 全局兜底**、`overflow-x: clip` 而非 `hidden`、打印样式单独维护，都是加分项。
- `.env.local` 未被 git 跟踪，`wrangler.toml` 里只有 PayPal 公开 client id，密钥卫生是干净的。

---

*审查时间：2026-10-25　审查人：WorkBuddy 设计/工程评审*

---

# 修复记录（2026-10-25 执行）

验证方式：`npx tsc --noEmit` 通过；`npx eslint src` 0 error（20 条既有 warning，均为 `<img>` 与 hook 依赖提示）；`npm run build` 通过（14 个静态页 + 全量路由编译成功）。

## P0

| # | 状态 | 改动 |
|---|---|---|
| P0-1 | ✅ 已修 | `api/generate/route.ts` 新增 `sanitizeInput()`：`count` 经 `normalizeCount()` 收敛为 1–5 整数（字符串 `"5000"` 不再能穿过）、`categories` 走 10 项白名单、`englishName` 强制 string + 100 字符、`gender`/`wuxing`/`yinyang`/`birthDate` 全部枚举/正则校验；IndexNow 只提交首个 nameId；非会员强制 `count = 1`（额度按"一次生成"而非"一次请求"计） |
| P0-2 | ✅ 已修 | `name-generator.ts` 改为 `crypto.getRandomValues` 生成 16 位十六进制 ID；`api/generate` 写库时从 `data_json` 剔除 `birthDate`，生日单独写 `names_private`；`api/names/[id]` 仅在请求者 === 记录归属者时合并返回生日，且响应头改为 `private, no-store`；Clerk 注销 webhook 增加 `DELETE FROM names_private` |

## P1

| # | 状态 | 说明 |
|---|---|---|
| P1-1 | ⚠️ 部分修复 | 补齐 `object-src 'none'` / `base-uri 'self'` / `form-action 'self'` / `frame-ancestors 'self'` / `script-src-attr 'none'` / `worker-src` / `media-src` / `manifest-src`，生产环境加 `upgrade-insecure-requests`，并收紧 Permissions-Policy（payment 仅放行 self + paypal）、新增 COOP。**`script-src` 的 `'unsafe-inline'` 仍保留**，原因与后续方案写在 `next.config.ts` 注释里：next-intl 的 as-needed rewrite 无法注入 request header，拿不到 nonce 就会让 Next 自身的 hydration 脚本被拦、整站白屏。这不是能"顺手改掉"的一项 |
| P1-2 | ✅ 已修（需补 GitHub Secrets） | `deploy.yml` 增加 `PAYPAL_WEBHOOK_ID` / `CLERK_WEBHOOK_SECRET` 上传，并改用 env 传值 + `printf`（避免密钥含引号/换行时破坏命令）；密钥缺失时输出 `::warning::` 而不是写入空值 |
| P1-3 | ✅ 已修 | `rate-limit.ts` 改为单条 `INSERT ... ON CONFLICT DO UPDATE ... RETURNING count` 原子判定 |
| P1-4 | ✅ 已修 | TTS 限流窗口从「分钟」改「小时」（行数 ÷60），并加入 2% 概率清理 2 天前窗口 |
| P1-5 | ✅ 已修 | middleware 对 `/api/*` 分支显式 `delete('x-clerk-user-id')` |
| P1-6 | ✅ 已修 | `parseCookies()` 按首个 `=` 切分 + `decodeURIComponent`，并支持 `__session_0/1/...` 分片拼接 |
| P1-7 | ✅ 已修 | 新增 `--text-on-primary` / `--text-on-secondary` / `--surface-subtle` / `--surface-hover` / `--border-subtle`；Badge 选中态由 JS 按 WCAG 相对亮度选黑白字（`contrastText()`）；替换 6 处 `color:'white'` 与 3 处 `rgba(0,0,0,α)` 表面色。暗色主按钮 3.49:1 → 5.0:1 |
| P1-8 | ✅ 已修 | generate 页改为 `<form onSubmit>`，按钮 `type="submit"`，回车可提交 |
| P1-9 | ✅ 已修 | 高级选项折叠区改 `<button aria-expanded aria-controls>`；付费锁层改 `<button>`；两者补 `:focus-visible` 与 UA 样式重置 |
| P1-10 | ✅ 已修 | 新增 `.sr-only` + `.skip-link`；layout 首行加跳转链接，`<main id="main-content" tabIndex={-1}>` |
| P1-11 | ⚠️ 部分修复 | 图片 `width/height`、`decoding` 已齐；**srcSet 未做**——需要构建期生成多尺寸资源（sharp/R2 转码），属独立管线改动，硬加会破坏现有 webp 资源 |
| P1-12 | ✅ 已修 | 结果页改为骨架屏（书法大字 + 拼音条 + 段落占位，`role="status"` + `sr-only` 文案），错误态 CTA 改用 `.primaryLinkButton`（不再内联样式） |

## P2

| # | 状态 | 说明 |
|---|---|---|
| 1 价格单一来源 | ✅ | 新增 `src/lib/pricing.ts`（`PRICING` / `formatUsd` / `isPremiumTier`）；create 路由、premium-grant、定价页三处金额全部读常量；`premiumCtaSubtext` 的硬编码价格改为 ICU `{price}`，由 `Intl.NumberFormat` 按语言格式化（顺带修正了 `1,99 $` 这类手写格式） |
| 2 orders 金额精度 | ✅ | schema 增 `amount_cents INTEGER`，写入双写；`/api/orders` 优先用整数分还原金额；迁移 SQL 已回填 |
| 3 跨站写接口 | ✅ | 新增 `src/lib/request-guard.ts`（`Sec-Fetch-Site` + `Origin` 双重判断），接入 `/api/generate` 与 `/api/favorites` |
| 4 TTS 字符白名单 | ✅ | 由"仅拒绝控制字符"改为白名单（CJK + 拉丁/声调符号 + 数字 + 常用标点），`<script>`、URL、emoji 均被拒 |
| 5 免费额度按请求计 | ✅ | 非会员强制 `count = 1` |
| 6 内联样式/硬编码色值 | ⚠️ 部分修复 | 已建立语义 token 并修掉所有"暗色模式会坏"的位置；`pricing` 页 154 处内联样式未做全量重构——那等于重写页面，视觉回归风险远大于收益，建议按页面逐步迁移 |
| 7 按钮胶囊 vs 印章硬边 | ⏸ 待决策 | 属品牌视觉判断，未擅自改动。若要统一，改 `--radius-button` 一处即可（当前 `Button.module.css` 用 `--radius-full`） |
| 8 标题层级 | ✅ | 结果页 h3→h2、h4→h3；PremiumFeatures sectionTitle h4→h3、子标题 h5→h4；Footer h4→h2 |
| 9 Tab 可发现性 | ✅ | 补 `role="tablist"/tab/aria-selected/aria-controls` + 左右方向键；切换时 `scrollIntoView({inline:'center'})`；≤900px 加右缘渐隐 |
| 10 hero 100vh | ✅ | `100vh` 回退 + `clamp(520px, 100dvh-72px, 860px)`；装饰图 `-38vh` → `clamp(-360px, -34dvh, -160px)` |
| 11 付费用户看到免费限制 | ✅ | `{!isPremiumUser && <p>{t('freeLimit')}</p>}` |
| 12 导航无当前页 | ✅ | `aria-current="page"` + 下划线高亮（桌面）/ 变色（移动） |
| 13 菜单无 Esc | ✅ | Header 增加全局 `keydown` 监听，Esc 关闭并把焦点还给触发按钮；补 `aria-controls` |
| 14 硬编码微文案 | ✅ | "Loading..." → `common.loading`；"Begin Your Name · 开启命名之旅" → `generator.eyebrow`；"Seal of Identity · 个人印章" → `result.premium.sealEyebrow`。11 个语言文件均已补翻译 |
| 15 Footer h4 | ✅ | 改 h2（`.columnTitle` 自带字号，视觉不变） |
| 16 ProtectedEmail | ⏸ 有意保留 | 该组件的目的是防邮箱收割，属产品主动设计；删除会削弱反爬能力，收益不明确，未改动 |
| 17 定价页会员状态 | ✅ | 增加 `premiumUntil` 到期判断（用挂载时时间戳，避免 render 期 `Date.now()` 触发 React Compiler 告警） |
| 18 account 客户端守卫 | ⏸ 未改 | 数据安全由 API 侧 `verifySessionUserId` 保证；服务端守卫需绕开 Workers 下不可用的 `auth()`，属独立改造 |

## 需要人工执行的两件事

### 1. 数据库迁移（P0-2 生效前提）

```bash
# 本地
npx wrangler d1 execute chinesename_db --local --file=src/db/migrations/2026-10-25-privacy.sql
# 生产
npx wrangler d1 execute chinesename_db --remote --file=src/db/migrations/2026-10-25-privacy.sql
```

迁移做三件事：建 `names_private`、把历史 `data_json` 里的 `birthDate` 搬进私有表并从公开 JSON 移除、给 `orders` 加 `amount_cents` 并回填。

**未执行也不会 500**：`/api/names/[id]` 对 `names_private` 的查询包了 try/catch 做优雅降级（只是不返回生日）。

### 2. GitHub Secrets

在仓库 Settings → Secrets 补两个值，否则补偿授权与注销清理仍是 fail-closed：

- `PAYPAL_WEBHOOK_ID`（PayPal Dashboard → Webhooks → 该端点 ID）
- `CLERK_WEBHOOK_SECRET`（Clerk Dashboard → Webhooks → Signing Secret）

上线后自查：`npx wrangler secret list` 应能看到 4 个运行时密钥。
