# Bug 审查报告 · ChineseName（getyourchinesename.com）

- **审查对象**：`/Users/sunqiqi/Chinesename`（Next 16 App Router + OpenNext on Cloudflare Workers + D1 + Clerk + PayPal）
- **审查范围**：支付链路、会员授权、生成链路、限流、i18n、SEO metadata、客户端交互
- **审查方式**：全量静态审查 + 本地构建产物交叉验证（`.next/prerender-manifest.json`、`.next/server/app/**/*.html`）+ 用脚本核对数据表覆盖率
- **是否改动代码**：**否**，纯只读审查，未修改任何源文件
- **结论**：核心支付校验（归属核验、金额二次校验、签名校验）写得扎实，但存在 **1 个 P0**（付了钱拿不到会员，且重试被永久堵死）和 **4 个 P1**（三个是 SEO 层面的，会让定价页/生成页在搜索结果里彻底消失；一个是付费自定义姓氏的拼音直接失效）。另外有一批"注释与实现相反"的地方——`docs/CODE-REVIEW-2026-10-25.md` 里修过的那批问题，有几处只改了注释没改行为。

> 严重度：**P0** 影响收款/权益，当天修；**P1** 明确功能或 SEO 缺陷，一周内修；**P2** 体验/数据质量；**P3** 欠债清单。

---

## 一、P0 — 当天修复

### P0-1　支付成功但 Clerk metadata 写失败时，用户重试会永久拿到 400，权益只能靠 webhook 兜底

**证据链**

| 位置 | 代码 | 问题 |
|---|---|---|
| `src/lib/premium-grant.ts:123` | `await updateClerkUserMetadata(userId, clerkSecretKey, {...})` | 首次授权路径的最后一步，失败直接 `throw` |
| `src/lib/premium-grant.ts:29-32` | 注释：`首次路径中 metadata 失败 throw，触发调用方重试(capture 前端重试 / webhook 返回 500)` | 注释承诺的"capture 前端重试"**根本走不到恢复分支** |
| `src/lib/paypal-capture.ts:73-79` | `if (orderCheckData.status !== 'APPROVED') { return { ok:false, status:400, ... } }` | 上一轮已经捕获成功的订单状态是 `COMPLETED`，第二次请求在这里就被 400 拦掉 |
| `src/lib/premium-grant.ts:71-106` | 幂等恢复分支（补写 users、重试 Clerk metadata，失败不抛） | 只有 orders 主键冲突才进入——而它需要请求先活过 `paypal-capture.ts:73` |
| `src/app/api/paypal/capture/route.ts:21` | 注释：`速率限制:宽松(20次/10分钟),允许 metadata 失败后的幂等重试` | 限流额度留了，但请求不可能到达幂等逻辑 |

**触发条件**（不是理论——Clerk REST 偶发 5xx / 429 / 网络抖动就会命中）

1. 用户在 PayPal 完成付款，`/capture` 调 PayPal 捕获成功（钱已扣），D1 的 `orders` 与 `users` 都已写入 `is_premium=1`；
2. `updateClerkUserMetadata` 返回非 2xx → `throw` → 路由 catch 返回 **500**；
3. 用户点重试 → 订单已是 `COMPLETED` → `paypal-capture.ts:73` 返回 **400 "Order status is COMPLETED, cannot capture."**；
4. 前端把 400 文案抛给用户，无论重试多少次都一样。

**影响**

- 前端和结果页都从 `user.publicMetadata` 读会员状态（`src/app/[locale]/pricing/page.tsx:118-119`、`src/app/[locale]/result/[nameId]/page.tsx:213-216`），所以用户**付了钱、界面仍是免费**；
- `verifyUserIsPremium` 也读 Clerk metadata（`src/lib/clerk.ts:131-143`），`/api/generate` 的会员能力同样不给；
- 唯一救命路径是 `PAYMENT.CAPTURE.COMPLETED` webhook（`src/app/api/paypal/webhook/route.ts`），但它需要 `PAYPAL_WEBHOOK_ID` 已配置（未配置时 fail-closed 503，见同文件 74-78）；
- 更糟的是重试路径不同：用户看到失败后重新点「立即购买」，会**新建一张订单并再次付款**（见 P2-1 的幂等键问题），叠加成重复扣款。

**修复**

```ts
// src/lib/paypal-capture.ts —— 已捕获的订单不应再走 capture，直接进入幂等授权
let captureData: CaptureResponse | null = null;

if (orderCheckData.status === 'COMPLETED') {
  // 上一轮已捕获成功、只是授权链路中断：跳过 capture，直接补发权益
  captureData = (await orderCheckData.json()) as CaptureResponse; // 或保留第一次 GET 的 body
} else if (orderCheckData.status === 'APPROVED') {
  captureData = await doCapture(orderId, accessToken, apiUrl);
} else {
  return { ok: false, status: 400, error: `Order status is ${orderCheckData.status}, cannot capture.` };
}
```

同时把「权益是否生效」的事实来源从 Clerk metadata 改成 D1 兜底：`verifyUserIsPremium` 在 Clerk 明确为 non-premium 时，回查 `users.is_premium / premium_until`（`src/lib/clerk.ts:112` 起）。这样即使 metadata 写失败，用户也是会员，metadata 只是加速缓存。

**验收**：手工把 `updateClerkUserMetadata` 改成抛错，走一遍 sandbox 付款 → 首次 500 → 点重试 → 返回 200 且 `alreadyProcessed=true`，Clerk metadata 被补上。

---

## 二、P1 — 一周内修复

### P1-1　除结果页外，所有页面的 canonical / hreflang / title 都继承首页 → 定价页在 Google 里"不存在"

**证据链**

`src/app/[locale]/layout.tsx:159-182` 把 canonical 与 hreflang 写成了"语言首页"：

```ts
alternates: {
  canonical: locale === 'en' ? baseUrl : `${baseUrl}/${locale}`,   // 永远是语言根
  languages: { 'x-default': baseUrl, en: baseUrl, de: `${baseUrl}/de`, ... },
}
```

而下列页面**自己没有任何 metadata**，于是整份 `alternates` 原样继承：

| 页面 | 文件 | 说明 |
|---|---|---|
| `/pricing` | `src/app/[locale]/pricing/page.tsx:1` | `"use client"`，无法 export metadata，也没有 `layout.tsx` |
| `/generate` | `src/app/[locale]/generate/page.tsx:1` | 同上 |
| `/about` | `src/app/[locale]/about/page.tsx` | Server Component，但全文件无 `generateMetadata` |
| `/privacy` | `src/app/[locale]/privacy/page.tsx:1` | `"use client"` |
| `/terms` | `src/app/[locale]/terms/page.tsx:1` | `"use client"` |
| `/blog` | `src/app/[locale]/blog/page.tsx:5-9` | 只有 `title`/`description`，没有 `alternates` |

**构建产物实测**（不是推测）：

```
.next/server/app/de/pricing.html
  <link rel="canonical" href="https://getyourchinesename.com/de">
  <title>ChineseName - Entdecken Sie Ihren chinesischen Namen | …</title>   ← 首页标题
.next/server/app/en/pricing.html
  <link rel="canonical" href="https://getyourchinesename.com">
.next/server/app/de/generate.html   → canonical /de，title = 首页标题
.next/server/app/en/about.html      → canonical /，title = 首页标题
.next/server/app/de/privacy.html    → canonical /de，title = 首页标题
.next/server/app/de/blog.html       → canonical /de（blog 自己的 title，但 hreflang 全指向语言首页）
```

**影响**

1. `/pricing`、`/generate`、`/about`、`/privacy`、`/terms`、`/blog`（列表页）在 11 个语言下全部声明"我的正本是首页"——Google 会把这些 URL 当重复内容丢弃，**定价页和生成页永远拿不到自然流量**；
2. 每个页面的 `hreflang` 都指向语言首页而不是等价页面，多语言信号完全错位；
3. 6 个页面共用同一个 `<title>`（隐私政策页的标题是"发现你的中文名"），CTR 与相关性问题。

> 注：`docs/SEO-ACTION-PLAN.md:51-53` 记录了"修 result 页 canonical 写死 /en"的修复，但只覆盖了 `result/[nameId]/layout.tsx`，其余页面漏了。

**修复**：给每个路由加一个只负责 metadata 的 `layout.tsx`（client 页面只能这样），并把语言映射抽成公共函数：

```ts
// src/lib/seo.ts
export const SITE_URL = 'https://getyourchinesename.com';
export const localePrefix = (l: string) => (l === routing.defaultLocale ? '' : `/${l}`);
export function alternatesFor(path: string) {
  const languages: Record<string, string> = { 'x-default': `${SITE_URL}${path}` };
  for (const l of routing.locales) languages[l] = `${SITE_URL}${localePrefix(l)}${path}`;
  return { canonical: `${SITE_URL}${path}`, languages };
}
```

各页 `generateMetadata` 只需 `return { alternates: alternatesFor('/pricing') }`（Next 的 metadata 是顶层浅合并，子级定义会覆盖父级的 `alternates`）。顺便给 `/about`、`/privacy`、`/terms` 各自写标题与描述。

**验收**：`grep 'rel="canonical"' .next/server/app/*/pricing.html` 每份都是各自的 URL；`/de/pricing` 的 hreflang `de` 指向 `/de/pricing`。

---

### P1-2　博客文章的 canonical 与 hreflang 把英文版指向 `/en/...`，而 `/en/...` 会被中间件 3xx 掉

**证据链**

```ts
// src/app/[locale]/blog/[slug]/page.tsx:84-88
const languages = { 'x-default': `${SITE_URL}/en${route}` };   // 硬编码 /en
for (const l of routing.locales) languages[l] = `${SITE_URL}/${l}${route}`;

// :122
canonical: `${SITE_URL}/${locale}${route}`   // en → /en/blog/xxx
```

同样的写法复制了一份在 `src/app/[locale]/blog/[slug]/layout.tsx:44-49, 66`（两处 `generateMetadata` 同时存在，改的时候容易只改一处）。

**构建产物实测**

```
.next/server/app/en/blog/homophone-pitfalls.html
  <link rel="canonical" href="https://getyourchinesename.com/en/blog/homophone-pitfalls">
  <link rel="alternate" hrefLang="en" href="https://getyourchinesename.com/en/blog/homophone-pitfalls">
```

而 `localePrefix: 'as-needed'` + `src/middleware.ts:90` 的 next-intl 中间件会把 `/en/blog/...` 重定向到 `/blog/...`。canonical 指向一个重定向 URL，Google 会忽略该 canonical 信号（"canonical points to redirect"），英文文章的收录与 hreflang 双双失效。

**修复**：统一走 P1-1 的 `alternatesFor()`；`x-default` 用无前缀路径。顺便删掉 `blog/[slug]/layout.tsx` 里那份重复 metadata（保留一份即可）。

---

### P1-3　`sitemap.xml` 在构建期被静态化，动态结果页永远是 0 条

**证据链**

```ts
// src/app/sitemap.ts:14   —— 普通 async 函数，没有任何 dynamic/revalidate 声明
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  ...
  const db = await getD1Database();          // :80 构建期执行一次
  ... LIMIT 4000                              // :76-87
}
```

**构建产物实测**

```
.next/prerender-manifest.json → /sitemap.xml: "initialRevalidateSeconds": false
.next/server/app/sitemap.xml.body → <url> 计数 143，含 "result/" 的 0 条
143 = 7 条静态路由 × 11 + 6 篇博客 × 11
```

即 sitemap 在 `opennextjs-cloudflare build` 时就把 D1 查完并冻结：构建机上通常没有 D1 绑定，`getD1Database()` 返回 `null`，`rows` 为空；之后线上永远返回这份"没有名字"的 sitemap。

**影响**：注释里"这些是项目最有 SEO 价值的长尾关键词落地页，必须被搜索引擎发现"（`src/app/sitemap.ts:70-72`）完全没有兑现。结果页只能靠外部链接被发现，而结果页又是唯一带文章级 SEO 的页面。

**修复**

```ts
// 让 sitemap 每次请求都重新生成，并给响应加短缓存，避免每爬一次打一次 D1
export const dynamic = 'force-dynamic';
// 或 export const revalidate = 3600;   // ISR：每小时重新生成
```

**验收**：部署后 `curl https://getyourchinesename.com/sitemap.xml | grep -c "result/"` > 0。

---

### P1-4　310 个扩展姓氏没有拼音，会员自定义后结果页出现「方 Mínghuá」

**证据链**

```ts
// src/lib/name-generator.ts:137-144
const rawPinyin = getPinyinWithTone(input.customSurname);
const capitalizedPinyin = rawPinyin.charAt(0).toUpperCase() + rawPinyin.slice(1);
surname = {
  character: input.customSurname,
  pinyin: capitalizedPinyin !== input.customSurname ? capitalizedPinyin : '',  // ← 未收录时置空
  ...
};

// src/lib/pinyin.ts:618 —— 未收录时原样返回汉字
return PINYIN_MAP[char] ?? char;

// src/lib/pinyin.ts:657 —— surnamePinyin 为空串时回退查第一个字（= 汉字本身）
const resolvedSurnamePinyin = surnamePinyin || getPinyinWithTone(chars[0]);
```

**覆盖率实测**（脚本解析 `src/data/chinese-surnames.ts` / `src/data/surnames.ts` / `src/lib/pinyin.ts`）

```
CHINESE_SURNAMES 共 469 个；SURNAMES 详细数据 100 个；
剩余 369 个扩展姓氏中，310 个在 PINYIN_MAP 里查不到
（方 任 傅 吕 姚 邹 毛 史 顾 庄 管 郁 邬 詹 童 米 奚 祁 禹 狄 贝 臧 计 伏 谈 茅 纪 舒 项 祝 阮 闵 席 季 麻 路 娄 危 刁 凌 霍 …）
```

**影响**（仅会员功能，但这是付费卖点）

- 结果页拼音条：`data.surname.pinyin` 为 `''`，`getFullPinyin` 把姓氏位填成汉字 → 显示「**方** Mínghuá」；
- 同一条字符串被写入 `names.pinyin`，于是 `<title>`、OG 图（`/api/og`）、分享文案、下载卡的水印全是这个坏值；
- `messages/*.json` 的 `surnames` 也只有 100 条（`Object.keys(messages.en.json.surnames).length === 100`），`NameAnalysis.tsx:109` 对 310 个姓氏的释义永远为空；
- 生成页的预览（`generate/page.tsx:206-209`）在未收录时显示 `✓ 方`（无拼音），用户此时已经被"确认"通过，问题要到结果页才暴露。

**修复**（优先级从高到低）

1. 补齐 `PINYIN_MAP`：这 310 个都是常用/次常用姓，属于一次性数据工作；同时给 `messages` 的 `surnames` 补释义（可先只补 `meaning`，`origin` 留空并让 UI 优雅降级）；
2. 兜底：`surnamePinyin` 为空时**不要把汉字塞进拼音串**，`getFullPinyin` 应返回 `''` 或省略姓氏段，宁可少一段也不要出现"方 Mínghuá"；
3. 短期兜底：生成页对未收录拼音的姓氏直接判 `invalid` 并提示"该姓氏暂不支持自定义"，避免付费用户踩坑。

**验收**：`customSurname: "方"` 生成后，`pinyin` 形如 `Fāng Mínghuá`；`/api/og` 出图正确。

---

### P1-5　重复建单：幂等键带了 `Date.now()`，另一条下单路径完全没有幂等键

**证据链**

```ts
// src/app/api/paypal/checkout/route.ts:86-88
// 幂等键：用户连点两次「跳转付款」不会建出两张订单
'PayPal-Request-Id': `checkout-${userId.slice(-12)}-${Date.now()}`,
```

注释与实现正好相反：`Date.now()` 让每次请求的幂等键都不同，PayPal 侧不会做去重。前端的 `directPending` 用 state 判断（`PayPalV6Button.tsx:443-445`），同一帧内的两次点击读到的是同一个旧值，双击仍会发两次请求。

`src/app/api/paypal/create/route.ts:49-66` 连 `PayPal-Request-Id` 都没有。

**影响**：两张订单都可能被审批并捕获 → 同一用户被扣两次；月付套餐会叠加成 60 天（`premiumUntilForTier` 的叠加逻辑），账面上是"用户多付了一次"。

**修复**

```ts
// 用稳定的时间桶，让同一分钟的重复点击复用同一张订单
const bucket = Math.floor(Date.now() / 60_000);
'PayPal-Request-Id': `checkout-${userId}-${payload.tier}-${bucket}`,

// create 路由同理
'PayPal-Request-Id': `create-${userId}-${payload.tier}-${bucket}`,
```

前端再加一道 `useRef<boolean>` 的 in-flight 锁（state 是异步的，ref 才是同步的）。

---

## 三、P2 — 体验与数据质量

### P2-1　PayPal 按钮 8 秒看门狗一旦误判，兜底面板会把已经正常的按钮顶掉且无法恢复

`src/components/PayPalV6Button.tsx:288-295` 在 8 秒后检查 `buttonsContainerRef.current.childElementCount === 0` 就 `setInitError(...)`；而 SDK 加载成功后只做了 `clearTimeout(watchdog)` + `setIsLoading(false)`（:354-355），**从未 `setInitError(null)`**。一旦 `initError` 非空，组件 `return` 的是兜底面板（:475），真正的按钮容器已被卸载——即使 SDK 随后加载完成，`sdk.Buttons().render()` 也只能往一个已脱离文档的节点里画。

弱网、企业代理慢、或用户切到后台再回来，都会命中。结果是：本来能正常用的 PayPal 按钮被替换成"跳转付款"兜底（多绕一次顶层导航，转化更低）。

修复：成功渲染后 `setInitError(null)`；看门狗触发前先确认 `isLoading` 仍为 `true`。

### P2-2　会员在定价页永远无法续费或换档

`src/app/[locale]/pricing/page.tsx:265-267` 与 `:343-345`：只要 `isPremium` 为真，两档按钮都变成 disabled 的「✓ Already Active」。但底层是支持叠加的（`src/lib/premium-grant.ts:52-56`、`src/lib/pricing.ts:88-96`）。于是买过 `day_pass` 的用户在定价页买不了月付，只能自己找到 `/account/subscription`（`account/subscription/page.tsx:168-172` 才有续费区）。定价页是主转化路径，这里少一档收入。

修复：按"当前档位"区分——已激活的那档显示"已激活"，另一档正常售卖；或统一显示"续费/升级"。

### P2-3　订阅页价格硬编码，且"永久会员"显示为 Free

- `src/app/[locale]/account/subscription/page.tsx:185` `$1.99`、`:205` `$4.99` —— 与 `src/lib/pricing.ts` 这个"唯一事实来源"重复（`pricing.ts:1-15` 的注释明确说改价会漏改）；
- `:114` `{isLoaded && isPremium && premiumUntil ? (会员卡) : (Free 卡)}` —— `premiumUntil` 为 `null/undefined` 时，一个 `isPremium=true` 的账号会看到 "Free / 去升级"。`account/summary` 与 `verifyUserIsPremium` 都把"无到期时间"当永久有效（`src/lib/clerk.ts:140-141`），只有这里判定相反。

修复：金额用 `formatUsd(PRICING[tier].amountCents, locale)`；条件改成 `isPremium && (!premiumUntil || nowSec < premiumUntil)`，与 pricing / result 页保持一致。

### P2-4　阴阳"平衡"有约 3.3% 的概率被静默忽略

`src/lib/name-generator.ts:68-76` 的取值只可能是 40/50/60/70（`40 + (strokeSum % 5) * 10`，且被 clamp 到 30..70，clamp 永远不生效）；`:159` 的 `while (!matchesYinyang && attempts < 15)` 纯随机重试。

按真实姓氏/名字表做的蒙特卡洛（20 万次）：

```
单次命中率：balanced 20.3% / yin 20.0% / yang 59.7%
15 次后仍失败的期望概率：balanced 3.3%，yin 3.5%
```

即每 30 个选"平衡"的付费用户就有 1 个拿到 40%/60%/70%，且界面没有任何提示。

修复：不要靠随机重试——先按目标区间过滤候选字（或先算姓氏的基线值，再挑选能落在区间的字）；至少把 `attempts` 提高并把"未满足"标记透出到结果里。

### P2-5　`nameStyles` 会员筛选是死代码

`src/lib/name-generator.ts:16-17, 99-102, 114-117` 实现了 7 种风格的筛选，`src/data/given-names.ts` 里每个字也都有 `nameStyles`，但：

- `src/app/api/generate/route.ts:69-80` 的 `sanitizeInput` 白名单里**没有** `nameStyles`，HTTP 层永远传不进去；
- 前端 `src/app/[locale]/generate/page.tsx:241-251` 的请求体也没有这个字段。

所以 `input.nameStyles` 恒为 `undefined`，筛选分支永不执行。要么接上（`sanitizeInput` 加白名单 + 生成页加控件），要么删掉，避免后来者以为功能已上线。

### P2-6　隐私政策没写"生成的姓名页是公开且会被索引"

`src/app/[locale]/privacy/page.tsx:41` 只说收集"性别、出生日期、生肖"；但实际行为是：

- `/api/names/[id]` 公开可读（`src/app/api/names/[id]/route.ts:15-17` 注释自己写明）；
- 结果页进入 sitemap（`src/app/sitemap.ts:74` 起）并对爬虫开放（只有记录不存在时才 `noindex`，`result/[nameId]/layout.tsx:92-96`）；
- 结果页 URL 里没有任何随机化以外的保护，用户把链接发出去即公开。

GDPR/CCPA 视角下这属于"处理目的与披露不一致"，而且站内**没有删除单条名字的入口**（只有注销账号时 `webhooks/clerk/route.ts:52-57` 批量匿名化）。建议补一段说明 + 在结果页/账户页提供删除按钮。

---

## 四、P3 — 欠债清单（按修复成本排序）

| # | 位置 | 问题 |
|---|---|---|
| 1 | `account/subscription/page.tsx:28,38`；`account/favorites/page.tsx:27,38` | 同一个接口请求两遍（`loadOrders/load` 与 `useEffect` 各一份），首屏多一次 RTT |
| 2 | `src/app/api/tts/route.ts:34` vs `src/lib/rate-limit.ts:93-94` | 注释写"每 IP 每分钟 20 次"，实现是 120 次/小时 |
| 3 | `src/lib/rate-limit.ts:26` | 生产环境缺 `CF-Connecting-IP` 时回退 `'unknown'`，全站匿名用户共享一个配额桶 |
| 4 | `src/app/api/paypal/capture/route.ts:31,62` | `request.json()` 在 try 内，畸形 JSON 落到 catch → 500（应为 400，`create`/`checkout` 都正确返回 400） |
| 5 | `src/app/api/og/route.tsx:194` | `nameId.length > 100`，与 `NAME_ID_RE` 的 64 不一致（注释还写着"保持一致"） |
| 6 | `result/[nameId]/page.tsx:562-570` | 下载卡 `a.click()` 前没 `appendChild`，且立即 `revokeObjectURL`；Safari/Firefox 可能下载出 0 字节。`PremiumFeatures.tsx:578-588` 是正确写法 |
| 7 | `src/components/NameAnalysis.tsx:61` | `new Audio()` 未保存引用，组件卸载时不会停，离开页面后仍在朗读 |
| 8 | `src/app/api/paypal/return/route.ts:62-65` | `paypal=cancelled` 分支是死代码：取消时 PayPal 直接回 `cancel_url`（`checkout/route.ts:103`），不经过 return |
| 9 | `messages/*.json` × 11 | `result.premium.downloadError` / `downloadIOSHint` 全语言缺失，仅靠 `\|\| 'fallback'` 兜底；非英语用户看到英文错误提示 |
| 10 | `src/components/PremiumFeatures.tsx:1417-1418` | 生肖按公历年 `(year - 1900) % 12`，1–2 月出生的人会拿到上一年的生肖 |
| 11 | `src/app/[locale]/pricing/page.tsx:12-30` | `alreadyActiveLabels` / `loginToBuyLabels` 缺 ja/lo/th/ms，这四种语言看到英文按钮 |
| 12 | `src/app/api/webhooks/clerk/route.ts:53` | `db.batch` 里删 `names_history`，但全仓没有任何地方写这张表；一旦线上库没建这张表，整批删除会失败 → 500 → Clerk 无限重试 |
| 13 | `pricing/page.tsx:82,275,353` | 支付成功跳 `/${locale}/generate`（en → `/en/generate`），多一次语言重定向；应用 `localePath()` 风格 |
| 14 | `result/[nameId]/page.tsx:941` | `isOwner={true}` 硬编码，`isOwner` 实际等于「当前访客是会员」；任何会员打开别人的公开结果页也能下载印章/壁纸。数据本身是公开的，不算泄漏，但 prop 名与语义不符，应改名 `canDownload` 或补真正的归属判断 |
| 15 | `src/app/api/favorites/route.ts:105-130` | 先 SELECT 再 INSERT，并发收藏同一名字会撞 UNIQUE → 500（前端只会显示"操作失败"） |
| 16 | `src/lib/rate-limit.ts` | `paypal:*` 的 10 分钟桶、`fav:*` 的日期桶都在 `generation_limits` 里逐窗口建行，没有任何清理逻辑（TTS 表有 2% 概率清理，这两类没有） |

---

## 五、验证方式与已排除的疑点

**怎么确认的**

- SEO 三连（P1-1/2/3）不是读代码猜的：直接读 `.next/prerender-manifest.json` 与 `.next/server/app/**/*.html`，看真实产物里的 `<link rel="canonical">`、`<title>`、`<url>` 计数；
- 姓氏拼音覆盖率（P1-4）、姓氏表规模、`messages.surnames` 条数都是脚本解析源文件算出来的，不是采样；
- 阴阳偏差（P2-4）用真实的 `surnames.ts` + `given-names.ts` 跑了 20 万次蒙特卡洛；
- 支付死路（P0-1）是把 `paypal-capture.ts` 的状态机与 PayPal Orders v2 的状态流转（`APPROVED → COMPLETED`）对照后确认的。

**查过但确认不是 bug 的**

- `src/lib/pricing.ts` 的 `199/100 === 1.99`、`499/100 === 4.99` 在 IEEE754 下成立，`order.amount === 1.99` 的比较目前安全（但建议改成比 `amount_cents`）；
- 100 个详细姓氏全部能在 `PINYIN_MAP` 里查到拼音；400 个名字用字也全部有拼音——问题只在扩展姓氏；
- `CHINESE_SURNAMES` 469 条里没有增补平面字符，`generate/page.tsx:202` 的 `value.length !== 1` 判断不会误伤；
- 11 个语言的 `messages/*.json` 键集合完全一致（除上表第 9 条缺失的两个键）；
- `/api/names/[id]` 的 `Vary: Authorization, Cookie` 不会造成跨用户数据泄漏（不同 cookie 不同缓存键），只是让匿名响应也难以共享缓存；
- `middleware.ts:61-69` 对所有 `/api/*` 主动剥掉 `x-clerk-user-id`，伪造头打不进下游；
- 免费额度在服务端强制 `body.count = 1`（`generate/route.ts:160-162`），客户端 localStorage 只是体验层，不是唯一防线。

---

## 六、建议的修复顺序

1. **P0-1**（当天）：改 `paypal-capture.ts` 的状态判断 + `verifyUserIsPremium` 回查 D1；
2. **P1-5**（当天，同一个 PR）：幂等键 + 前端 in-flight 锁，避免修完 P0 之前先被重复扣款放大；
3. **P1-1 / P1-2**（本周）：抽 `alternatesFor()`，给 6 个路由补 `layout.tsx` metadata；
4. **P1-3**（本周）：`sitemap` 加 `dynamic = 'force-dynamic'`；
5. **P1-4**（本周）：补 310 个姓氏拼音 + `getFullPinyin` 的兜底；
6. **P2-1 ~ P2-6**（下个迭代）：按钮状态机、定价页换档、订阅页金额与判定、阴阳过滤、删/接 `nameStyles`、隐私政策补条款；
7. **P3**：攒成一个清理 PR。
