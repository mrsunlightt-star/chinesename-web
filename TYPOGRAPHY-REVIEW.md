# 排版审查报告：字体 / 字号 / Typography

审查范围：`src/` 全部 CSS 与组件、`public/fonts/`、`next.config.ts`、`messages/`。  
审查方式：代码走查 + 字体 cmap 解析（fontTools）+ satori 实际渲染验证。  
日期：2026-10-23

---

## 修复记录（2026-10-23 当日完成）

| 项 | 状态 | 说明 |
|---|---|---|
| P0 OG 拉丁文本丢失 | ✅ 已修复 | 根容器 fontFamily 移除；每个文本节点显式指定字体（中文=ZhiMangXing，拉丁=Inter）；合并生成 `public/fonts/inter-og.woff2`（inter-latin + inter-latin-ext，56KB，覆盖拼音声调符号）；拼音去掉假斜体；已用 satori 全元素渲染验证 |
| P1 楷体/书法标题伪加粗 | ✅ 已修复 | `.editorial-title` / `h1.editorial-title` / `.editorial-callout-title` 统一 `font-weight: 400`；pricing 5 处 h4 内联 `fontWeight: 700` 已删 |
| P1 博客分类标签 11px | ✅ 已修复 | `blog/page.module.css` 0.6875rem → 0.75rem |
| P1 死资源 | ✅ 已修复 | 2 个 roboto woff 已删；2 个 inter woff 合并为 `inter-og.woff2` 后删除原文件；`@fontsource/inter` 已卸载（package.json + lock 均干净） |
| P2 nameChars 居中偏移 | ✅ 已修复 | 加 `transform: translateX(0.04em)` |
| P2 text-wrap | ✅ 已修复 | h1–h6 加 `balance`，博客正文加 `pretty` |
| P2 bold/700 混用 | ✅ 已修复 | PremiumFeatures.module.css 4 处 + pricing/result 内联共 5 处统一为 700 |
| P2 tabular-nums | ✅ 已修复 | pricing 3 处价格、subscription 2 处价格、PremiumFeatures 时钟 |
| P2 `--text-tertiary` 未定义 | ✅ 已修复 | blog 列表改用 `--text-secondary` |
| P1 字号 token 全量收敛 | ⬜ 未做 | 工作量大，建议按页面分批替换内联字号（见下方建议档位） |
| P2 非拉丁语言自托管字体 | ⬜ 未做 | 建议优先补 th/lo 子集堵缺字风险 |
| P2 Clerk 暗色主题 | ⬜ 未做 | `ClerkProvider` 配 `appearance` 同步暗色 |

类型检查（`tsc --noEmit`）零错误。

---

## P0 — 动态 OG 分享图丢失全部拉丁文本（功能性缺陷）

**证据**：`src/app/api/og/route.tsx:116` 把 `fontFamily: 'ZhiMangXing'` 设在根容器上，作用于全部文本。

**根因**：用 fontTools 解析 `public/fonts/zhi-mang-xing.subset.woff2`，cmap 仅含 **1877 个汉字 + 19 个中文标点 + 1 个空格，拉丁字符数为 0**。satori 对缺失字形直接丢弃——不报错、不回退、不画豆腐块。

**实测验证**：按该路由的样式用 satori 渲染 1200×630 测试图，结果：

- 正常渲染：红色「名」图标、220px 大「李」
- **完全消失**：「ChineseName」品牌名、拼音「Lǐ」、英文名、底部标语与域名

**影响面**：所有带 `nameId` 的分享卡片（Twitter / WhatsApp / Slack / iMessage 预览）都只剩一个孤零零的大字，没有品牌、没有拼音、没有引导语——分享转化要素全部缺失，且缓存 7 天（`s-maxage=604800`），问题会被持续放大。

**修复建议**：

1. `fontFamily` 从根容器移除，只加到中文名的那个 div（`route.tsx:146` 附近）；
2. 其余文本显式指定拉丁字体：把 next/font 的 Inter 数据一并传入 `fonts` 数组（`{ name: 'Inter', data: interData, weight: 400 }`），并在对应节点写 `fontFamily: 'Inter'`。Inter 的 latin-ext 子集覆盖拼音声调符号（ǎǐǒǔ 等位于 U+01CE–U+01FF，属 latin-ext 范围）；
3. 拼音的 `fontStyle: 'italic'`（`route.tsx:161`）建议去掉——单字重字体下只会合成假斜体，声调字母在假斜体下易糊。

---

## P1 — 书法/楷体标题被全局 700 字重“伪加粗”

**证据**：`src/app/globals.css:146-150`，`h1–h6 { font-weight: 700 }` 全局生效。

站内四套展示字体都只有 400 一个字重：Zhi Mang Xing（本地子集）、Ma Shan Zheng（`[locale]/layout.tsx:21-27` 只取 latin 子集，仅 400）、系统楷体（`--font-kaiti-ui`：Kaiti SC / STKaiti / KaiTi）。700 会触发浏览器**合成加粗（faux bold）**，笔画边缘发糊、书法韵味被破坏。

命中范围极大：`.editorial-title` 全家——`about/page.tsx:30/40/57/108/153/197`（h1/h2）、`error.tsx:52`、`not-found.tsx:40`、`pricing/page.tsx:328/379/471/546/572`（h4，且显式写了 `fontWeight: 700`）、`NameAnalysis.tsx:82`、`HistoricalFigure.tsx:84/114` 等几十处。

**修复建议**：给 `.editorial-title`、`.kaiti-text`、`.calligraphy-text` 统一 `font-weight: 400`；标题层级靠字号 + 颜色区分，不靠加粗。Inter 的 700 保留给无衬线标题（首页 hero、Button 等不受影响）。

---

## P1 — 字号 token 系统形同虚设，实际散落 25+ 个字号

**证据**：`globals.css:46-57` 定义了 `--text-xs ~ --text-5xl`（9 档）+ `--text-page-title`，但：

1. **CSS 模块大量写死**：0.6875 / 0.72 / 0.75 / 0.8 / 0.82 / 0.85 / 0.875 / 0.9 / 0.9375 / 0.95 / 1.02 / 1.05 / 1.0625 / 1.1 / 1.15 / 1.2 / 1.25 / 1.3 / 1.4 / 1.5 / 1.6 / 1.7 / 1.75 / 2 / 2.5 / 2.75 / 3 / 4 rem，如 `PremiumFeatures.module.css`（0.95rem 出现约 15 次）、`Footer.module.css:52/73/82/105/111`、`blog/page.module.css:33/43/52/60/73`。
2. **同一语义层级尺寸互不相同**：H2 在 about 页是 2rem（`about/page.tsx:40`），h3 是 1.4 / 1.3 / 1.25rem（`:64/129/271`），pricing 的 h4 是 1.6rem（`:328`），not-found/error 的 h1 是 2.75rem（`:40/:52`），blog 文章标题是 3rem（`blog/[slug]/page.module.css:39`），首页 hero 是 4rem（`page.module.css:70`）。
3. **`.editorial-title` 的 `font-size: var(--text-2xl)`（`globals.css:401`）几乎全被内联 style 覆盖**，是死代码。
4. **单位混入**：`generate/page.module.css:214` 用 `24px`、`CalligraphyDisplay.tsx:84` 用 `26px`，其余全是 rem。

**后果**：视觉尺度失控；跨页面同级标题忽大忽小；后续改版没有抓手。

**修复建议**：收敛到 token 并强制执行。建议档位：

| 语义           | token               | 值        |
| ------------ | ------------------- | -------- |
| hero display | 首页专用                | 4rem     |
| 页面 H1        | `--text-page-title` | 3rem     |
| H2           | `--text-3xl`        | 2rem     |
| H3           | `--text-2xl`        | 1.5rem   |
| H4           | `--text-xl`         | 1.25rem  |
| 正文           | `--text-base`       | 1rem     |
| 辅助/说明        | `--text-sm`         | 0.875rem |
| 标签/眉批        | `--text-xs`         | 0.75rem  |

把内联字号全部替换为 token（about/pricing 两页是重灾区）；`--text-4xl/5xl` 若无引用来历则删除。

---

## P1 — 11px 文字出现在博客列表分类标签

**证据**：`blog/page.module.css:43`，`.postCategory { font-size: 0.6875rem }` = **11px**，且叠加 `uppercase + letter-spacing: 0.05em`，小字加字距会进一步发虚。

正文辅助文字的可读性下限建议 12px。同文件的 `.postMeta`（0.8125rem）和 `.readMore`（0.85rem）尚可，唯独分类标签越界。

**修复建议**：升到 `0.75rem`（12px，即 `--text-xs`）。Footer 的免责声明 0.8rem（`Footer.module.css:111`）属于法务小字，可接受，不动。

---

## P1 — 四个孤儿字体文件 + 一个未使用的依赖

**证据**：

- `public/fonts/roboto-latin.woff`、`roboto-latin-ext.woff`、`inter-latin.woff`、`inter-latin-ext.woff` 共约 114KB，全仓库 grep 零引用（正文 Inter 走 next/font 构建时自托管，与它们无关）；
- `package.json:14` 装了 `@fontsource/inter`，全仓库无任何 import。

**后果**：死资源随部署发布；误导后来者以为站点自托管了 Inter（实际引用会 404）。

**修复建议**：删除 4 个 woff；卸载 `@fontsource/inter`。只保留 `zhi-mang-xing.subset.woff2`（确有 4 处引用：`globals.css:3`、`layout.tsx:172` 预加载、`og/route.tsx:33`、`PremiumFeatures.tsx:599`）。

---

## P2 — 120px 名字展示的 letter-spacing 居中偏移

**证据**：`result/[nameId]/page.module.css:96-103`，`.nameChars` 用 `letter-spacing: 0.08em` + `text-align: center`。letter-spacing 会加在最后一个字之后，视觉中心左偏约 4.8px（120px × 0.08 ÷ 2）——结果页第一视觉元素偏心。

**修复建议**：`transform: translateX(0.04em)` 补偿，或改用给每个字单独包 span + `margin-right`、末字清零的方案。

## P2 — 非拉丁语言全靠系统字体，跨平台观感不一致

**证据**：`[locale]/layout.tsx:12-27`，Inter 只加载 latin / latin-ext / cyrillic。站点支持 11 种语言（`src/i18n/routing.ts`：en/es/pt-BR/de/fr/ru/ko/ja/lo/th/ms），其中：

- ja/ko 的界面文字经 `--font-sans` 回退链落到系统 CJK 字体：macOS=苹方、Windows=微软雅黑、Android=Noto Sans CJK——同一页面三个长相；
- th/lo 回退到 'Noto Sans Thai' / 'Noto Sans Lao'，桌面系统大多没有这两个字体，最终落系统默认字体；老挝语在部分 Windows/macOS 环境有缺字（tofu）风险。

`globals.css:153-155` 已为泰/老调了标题行高（1.45），说明意识到多语言排版问题，但字体本身没有兜底。

**修复建议**（按投入排序）：① th/lo 自托管 Noto Sans Thai/Lao 子集（体积小，先堵住缺字风险）；② ja/ko/界面中文统一自托管 Noto Sans SC 子集，与 Inter 混排。注意：UI 无中文 locale，CJK 只出现在生成内容（名字、印章、水印），所以②优先级低于①。

## P2 — 标题缺少 text-wrap: balance

**证据**：全仓库 grep `text-wrap` 零命中。de/fr/es 等长标题语言的多行标题会出现孤词换行（如德语 "Entdecken Sie Ihren chinesischen Namen"）。

**修复建议**：给 `h1–h3` 加 `text-wrap: balance`，正文段落加 `text-wrap: pretty`（渐进增强，旧浏览器自动忽略）。

## P2 — 零碎一致性项

- `font-weight: bold` 与 `700` 混用：`PremiumFeatures.module.css:394/448/690/696` 等用 `bold`，其余用 `700`——统一为 `700`。
- 数字无 `font-variant-numeric: tabular-nums`：pricing 价格、日期等场景数字宽度不等会抖动——给价格/统计类容器补上。
- token 表与使用现状没对账：`--text-page-title` 只被内联 style 引用（`about/page.tsx:30`、`generate/page.tsx:286`）；`--text-tertiary` 被 `blog/page.module.css:48` 引用但**未定义**，靠 fallback 兜底——要么补定义，要么删引用。
- 暗色模式只覆盖了自有 CSS 变量；Clerk 的 UserButton 等组件默认亮色，暗色系统下会出现“页面暗、登录按钮亮”的割裂——`ClerkProvider` 可配 `appearance` 同步暗色。（非排版问题，顺带记录。）

---

## 做得对的地方（保持）

- 正文字号/行高健康：body 1.6、博客正文 17px/1.8、760px  measure（`blog/[slug]/page.module.css:2-3`、`page.tsx:265`）；
- `input/select/textarea` 强制 1rem，规避 iOS 聚焦自动放大（`globals.css:297-300`、`Input.module.css:21-22` 有注释）；
- 泰语/老挝语标题行高 1.45 的 `:lang()` 覆盖（`globals.css:153-155`）；
- 书法字体 `preload + crossorigin + font-display: swap` 三件套齐全（`layout.tsx:170-176`、`globals.css:1-7`）；
- OG 字体做了模块级 ArrayBuffer 缓存 + 失败降级到静态 og-card.jpg（`og/route.tsx:26-44`）。

---

## 建议修复顺序

1. ~~**OG 拉丁文本丢失**（P0）~~ ✅ 已完成 — 改完需清一次 CDN 缓存（`s-maxage=604800`）
2. ~~书法标题去伪加粗（P1）~~ ✅ 已完成
3. ~~删孤儿字体 + 卸 `@fontsource/inter`（P1）~~ ✅ 已完成
4. ~~博客分类标签 11px → 12px（P1）~~ ✅ 已完成
5. **字号 token 收敛**（P1，工作量最大，建议按页面分批替换内联值）— 剩余最大项
6. P2 剩余项：th/lo 自托管字体子集、Clerk 暗色 appearance

