# Paper & Ink：英文长文阅读排版与背景色调整方案

- 状态：**已实施（2026-12-27）：Open Sans / Poppins 阅读字体；首页保留原色；其余页面仅用暖纸 / 暖白两档表面，并已扩展为更细的交替节奏（见第 10 节）**
- 分支：`feat/paper-reading-typography`（自 `work/major-changes` 切出）
- 视觉预览：`docs/proposals/paper-reading-preview.png`（可直接打开 `paper-reading-preview.html` 交互查看）
- 参考素材：用户提供的两张网站截图（下称「参考图 1」「参考图 2」）

---

## 1. 参考图实测拆解

对两张截图做像素采样与行带测量（原始像素）：

| 维度 | 参考图 1（暖纸底 · 中英混排） | 参考图 2（白底 · 英文斜体） |
|---|---|---|
| 背景 | 实测 `#FDF7E7` 左右，带轻微纸纹明暗（`#FCF6E4`–`#FEF8E8`） | 纯白 `#FFFFFF` |
| 文字色 | 约 `#635B49`–`#6E6753`（暖褐灰，非纯黑） | `#A8A8A8`（浅灰） |
| 字体观感 | 人文无衬线（单层 g、开放字腔），观感最接近 **Open Sans / Noto Sans**；中文为同气质黑体 | 几何无衬线斜体、细字重，观感最接近 **Poppins Light Italic** |
| 字号 / 行高 | 行带间距 54px、可见字高约 35px → 行高约 **1.5**，段与段之间再空约一整行 | 行带间距 56px、可见字高约 29px → 行高约 **1.8**，段间不额外空行 |
| 字号观感 | 正文约 18–19px（按 2x 截图折算） | 引言约 18–21px |
| 行宽 | 文字区约占图宽 80%，每行约 **110 字符** | 每行约 **113 字符** |
| 气质 | 暖、松弛、有纸感，段落节奏明确 | 轻、透气、留白多，用于短引言/陈述 |

### 借鉴与修正

**借鉴**：暖纸底色与暖褐墨色、人文无衬线正文、更大的正文与行高、斜体引言与正体正文的层级对比、"段间空一行"的呼吸感、极轻的纸纹。

**不照搬**（实测后发现的问题）：

1. 参考图 2 的浅灰斜体 `#A8A8A8` 在白底上对比度只有 **2.38:1**，低于 WCAG AA 正文 4.5:1 的要求。方案保留"浅灰斜体"的气质，但将颜色压深到 `#6E6A62`（白底 **5.38:1**）。
2. 参考图行宽约 110 字符，超出长文舒适阅读区间（65–80 字符）。方案正文采用 `max-width: 64ch`（Open Sans 19px 下约 704px ≈ 76 字符），不复制过宽行长。
3. 参考图 2 的斜体只适合短句/引言；长段正文仍用正体，避免整屏斜体造成阅读疲劳。

---

## 2. 当前站点诊断（本地实测）

在 `localhost:3100` 用浏览器读取计算样式：

| 位置 | 现状 |
|---|---|
| 全局底色（`src/app/globals.css:91`） | `--background-color: #FCFCFC`（冷白）；装饰元素大量使用纯白 / 中性灰 |
| 正文墨色（`globals.css:97-101`） | `--text-strong #1C1917` / `--text-primary #3F3A35` / `--text-secondary #7C736A` |
| 长文正文 | `--font-serif` = **Source Serif 4**，`18px / 1.7`（30.6px），段距 `--para-gap: 1.25rem`（20px） |
| About 页实测（`src/app/[locale]/about/page.tsx`） | Source Serif 4 18px / 30.6px / `#3F3A35`，文字宽 **820px ≈ 96–100 字符/行**；段落全是内联 `style` |
| 博客正文（`src/app/[locale]/blog/[slug]/page.module.css:1-12`） | Source Serif 4 18px / 1.7 / 640px（约 70 字符/行）——行宽本身健康，但字体与背景偏冷 |
| 法律页（`privacy` / `terms`） | 复用全局 `.prose`（`globals.css:746`）：Source Serif 4 18px / 1.7 |
| 结果页 / 高级报告长文 | `result/[nameId]/page.module.css` 的 `.sectionBody`、`.surnameOriginBody`，`PremiumFeatures.module.css` 的 `.bodyText`、`.energyFlow` 等均为 Source Serif 4 16–18px |
| FAQ（`pricing/page.tsx:946-956`） | 答案 16px / 1.6 Inter，`#7C736A` |
| 已有暖纸色（散落硬编码） | `#FAF9F6`：定价卡（`pricing/page.tsx:249,282`）、结账摘要（`globals.css:836`）、loading（`loading.tsx:11`）、PremiumFeatures 印章（印刷保留） |
| 字体加载（`src/app/[locale]/layout.tsx:47-64`） | Inter variable（latin / latin-ext / cyrillic）+ Source Serif 4 variable（normal / italic，preload:false） |

**结论**：站点已经有"书法 / 宣纸 / 红金"的品牌底色，但阅读面仍是"冷白底 + 衬线体 + 较硬的黑灰"，与参考图的"暖纸 + 人文无衬线 + 暖褐墨"相比确实更硬、更冷。About 页还有行宽过宽、样式逐段内联难维护的问题。

---

## 3. 方案总览：两层表面 + 一套阅读字体

### 3.1 表面（背景）系统

| Token | 亮色值 | 暗色值 | 用途 |
|---|---|---|---|
| `--background-color` | `#FBF5E8` | `#171411` | 全站页面底色（暖纸 / 暖炭），暖纸底色叠加极轻纸纹 |
| `--surface-color` | `#FFFDF7` | `#211C17` | 卡片、页脚、输入框等抬升表面 |
| `--surface-elevated` | `#F4EDDF` | `#2B251E` | 次级区块、标签底、结账摘要 |
| `--surface-pure` | `#FFFFFF` | `#FFFFFF` | **仅**用于白色引言带 / pull quote / 图注带 |
| `--text-strong` | `#2F2A21` | `#F4EEE1` | 标题 |
| `--text-primary` | `#544B3B` | `#DED5C4` | 正文（纸底 7.90:1） |
| `--text-secondary` | `#736958` | `#ACA08C` | 辅助信息（纸底 4.97:1，抬升面 4.63:1） |
| `--text-reading-muted` | `#6E6A62` | `#B8AC98` | 斜体引言 / 图注（白底 5.38:1） |
| `--border-color` | `#E6DCC8` | `#3A3228` | 边框、分割线 |
| `--glass-bg` | `rgba(253, 247, 231, 0.82)` | `rgba(33, 28, 23, 0.76)` | Header 毛玻璃 |
| `--surface-subtle` | `rgba(84, 75, 59, 0.05)` | `rgba(255, 255, 255, 0.06)` | 悬停/标签底 |
| `--surface-hover` | `rgba(84, 75, 59, 0.09)` | `rgba(255, 255, 255, 0.11)` | 悬停态 |
| `--border-subtle` | `rgba(84, 75, 59, 0.12)` | `rgba(255, 255, 255, 0.12)` | 弱分割线 |

- 品牌红 `#D32F2F`、金 `#D4AF37`、五行色、书法字体 **全部不动**；红在纸底 4.58–4.66:1、金 `#8A6D1F` 4.51:1，仍达标。
- 纸纹：新增 `public/textures/paper-grain.webp`（256×256 无缝，~0.5KB，由程序生成的低频纸浆云纹 + 细颗粒，明度波动约 ±2%）。亮色下铺在 `body` 背景上，深色模式不铺（保持纯暖炭色）；文字对比度不受影响。
- 暗色模式成对改为暖炭色系，避免"亮色暖、暗色冷"的割裂；`themeColor` 同步为 `#FBF5E8` / `#171411`。

### 3.2 阅读字体

| 角色 | 字体 | 加载 | 用途 |
|---|---|---|---|
| 界面 / 标题 | **Inter**（保持） | 现有（可变字重，3 个子集） | 导航、按钮、表单、标题 |
| 英文长文正文 | **Open Sans Variable（400–700）** | `next/font/google`，`subsets: ['latin','latin-ext']`、`preload: false`、`display: swap` | `.prose`、博客正文、About 正文、结果页解读、报告正文、FAQ 答案 |
| 斜体引言 / 图注 | **Poppins Light Italic 300** | 同上，`weight: '300'`、`style: ['italic']`、`preload: false` | 段首引言、pull quote、图注、引用——只用于 1–3 句，不用于长段 |
| 中文 / 日韩 / 泰老 | 保持现有系统回退（PingFang SC / 微软雅黑 / Hiragino / Apple SD Gothic / Noto Sans Thai/Lao） | 不变，不增加 CJK 体积 | Open Sans 无汉字，自动落到中文黑体；与英文同为无衬线，气质统一 |
| 书法 | Zhi Mang Xing（保持） | 不变 | 书法展示 |

**字体体积**（Google Fonts 实测）：

| 字体 | latin | latin-ext | 说明 |
|---|---|---|---|
| Open Sans variable 400–700 | 42.0 KB | 29.9 KB | 英文页只取 latin；德/法/西/葡等带变音符号时再取 latin-ext |
| Poppins italic 300 | 8.5 KB | 5.9 KB | 同上 |
| Source Serif 4（现状，latin normal + italic） | 49.8 + 50.5 KB | 41.1 + 43.3 KB | 待在阅读面停用后自然不再下载 |
| Inter（现状，首页预加载的那部分） | 47.1 KB + 82.8 KB + cyrillic 19 KB | — | 不变 |

> 英文阅读页的字体下载从 Source Serif 4 的约 100KB 降到 Open Sans 42KB + Poppins 8.5KB ≈ **50.5KB**；且两种新字体 `preload: false`，首页与工具页完全不会下载它们。`--font-serif` 暂保留给 generate 暗场仪式页（如 `generate/page.module.css:160` 的标题等），这些地方不迁移，避免改动已验收的仪式视觉；等确认无引用后再清理。

### 3.3 阅读排版参数

| Token | 值 | 说明 |
|---|---|---|
| `--font-reading` | `var(--font-open-sans), var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans CJK SC', 'Noto Sans Thai', 'Noto Sans Lao', sans-serif` | `:lang(ja/ko/th/lo)` 需同步以 `var(--font-open-sans)` 开头、保留各自 fallback |
| `--font-reading-accent` | `var(--font-poppins), var(--font-reading)` | 与 `font-style: italic` 搭配 |
| `--text-reading` | `1.1875rem`（19px）桌面；≤640px 用 `1.0625rem`（17px） | 手机 |
| `--leading-reading` | `1.75` | 19px × 1.75 = 33.25px |
| `--tracking-reading` | `0.003em` | 微增字距 |
| `--reading-para-gap` | `1.15em`（19px 下 ≈ 22px） | 只作用于阅读容器，不动全局 `--para-gap` |
| `--measure-reading` | `64ch`（19px 下约 704px ≈ 76 字符） | 标题、图形仍可占满容器（860px） |
| 字重 | 正文 400；`strong` 700 | Open Sans 可变字重覆盖 |
| 断行 | `text-wrap: pretty`；不开启连字符；`overflow-wrap: break-word` 仅用于长 URL | 避免两端对齐与生硬断词 |

**样式落点（建议统一用 `.reading` 工具类 + 模块类组合）**：

```css
/* globals.css —— 阅读容器工具类 */
.reading {
  font-family: var(--font-reading);
  font-size: var(--text-reading);
  line-height: var(--leading-reading);
  letter-spacing: var(--tracking-reading);
  color: var(--text-primary);
  max-width: var(--measure-reading);
  text-wrap: pretty;
}
.reading p { margin: 0 0 var(--reading-para-gap); }
.reading p:last-child { margin-bottom: 0; }
.reading strong { font-weight: 700; color: var(--text-strong); }

/* 斜体引言 / 图注 */
.reading-accent {
  font-family: var(--font-reading-accent);
  font-style: italic;
  font-weight: 300;
  font-size: 1.25rem;          /* 桌面 20px；≤640px 18px */
  line-height: 1.85;
  color: var(--text-reading-muted);
  max-width: 62ch;
}
```

白色引言带：`background: var(--surface-pure); padding: clamp(40px, 6vw, 64px) 0;`，内放 `.reading-accent`（21px / 1.85）——对应参考图 2。用于 About 每节引言、博客 pull quote 等短文本；不用于正文长段。

---

## 4. 文件级改造清单

### Phase 1 — 核心阅读面（先做，影响最大）

| 文件 | 改动 |
|---|---|
| `src/app/[locale]/layout.tsx` | 引入 `Open_Sans`（`weight: '400..700'`, `style: ['normal']`, `subsets: ['latin','latin-ext']`, `preload: false`, `variable: '--font-open-sans'`）与 `Poppins`（`weight: '300'`, `style: ['italic']`, `subsets: ['latin','latin-ext']`, `preload: false`, `variable: '--font-poppins'`）；`<html>` className 加入两个变量；`viewport.themeColor` 改为 `#FBF5E8` / `#171411`；Source Serif 4 先保留 |
| `src/app/globals.css` | ① `:root` / 暗色 token 按 §3.1 替换；② `body` 增加纸纹背景（`background-image: url('/textures/paper-grain.webp')`，仅亮色）；③ `--font-reading` / `--font-reading-accent` / 字号行高 token；④ 新增 `.reading` / `.reading-accent` 工具类；⑤ `:lang(ja/ko/th/lo)` 追加 `--font-reading` 覆盖；⑥ `.prose`（746–800 行）改用 `.reading` 参数与中文行高兼容；⑦ `.pricing-checkout-summary` 的 `#FAF9F6` 改为 `var(--surface-elevated)`（836 行） |
| `src/app/[locale]/about/page.tsx` + `about/page.module.css`（当前是空占位） | 新建组件级 CSS Module，把 40 处内联字体/字号/行高收敛为 `.section` / `.sectionLead`（斜体引言）/ `.sectionBody`（`.reading`）/ `.reading` 限制 64ch；页面容器仍 860px；标题仍用现有 `editorial-title`、`editorial-meta-tag` |
| `src/app/[locale]/blog/[slug]/page.module.css` | `.content` 改 `var(--font-reading)`、19px/1.75（手机 17px/1.7）、`max-width: 64ch`（当前 640px 已接近，可直接保持）；段落 margin 用 `var(--reading-para-gap)`；首字下沉字号随 19px 调为 `3.5rem`；`.blockquote` 改为 `.reading-accent` 风格（20px / 1.85，左边线保留品牌红）；`.heroCaption` / `.contentCaption` 改 `var(--font-reading-accent)` + `var(--text-reading-muted)` |
| `src/app/[locale]/privacy/page.tsx`、`terms/page.tsx` | 通过 `.prose` 自动继承新阅读参数；核对卡片内宽（约 600px ≈ 66 字符）无需再缩 |
| `src/app/[locale]/blog/page.module.css` | 列表摘要 `.postExcerpt` 改 `var(--font-reading)`、16px / 1.6、`color: var(--text-primary)`；分类/日期/阅读时长保持 Inter |

### Phase 2 — 全站背景与其余长文

| 文件 | 改动 |
|---|---|
| `src/app/[locale]/pricing/page.tsx` | 249 / 282 行 `background: '#FAF9F6'` → `var(--surface-color)`；FAQ 答案（946–956 行）改 `fontFamily: 'var(--font-reading)'`、`fontSize: '1.0625rem'`、`lineHeight: 1.7`、`var(--text-primary)`；FAQ 问题保持 Inter 700 |
| `src/components/PremiumFeatures.module.css` | `.bodyText`、`.sealDescGroup .bodyText`、`.energyFlow`、`.ichingQuote` 改 `var(--font-reading)`、17px / 1.75（原 16px / 1.7）；`#FAF9F6` 的 `.sealStamp` 保留（PDF/印刷安全），其余能走 token 的走 token |
| `src/app/[locale]/result/[nameId]/page.module.css` | `.sectionBody`、`.surnameOriginBody` 改 `var(--font-reading)`、17px / 1.75；`.culturalNote` 改 `var(--font-reading-accent)` + `var(--text-reading-muted)` |
| `src/components/layout/Header.module.css` / `Footer.module.css` | 仅靠 token 自动变暖（Header 玻璃、Footer `--surface-color`）；截图核对玻璃透明度是否足够，必要时微调 `--glass-bg` |
| `src/app/[locale]/loading.tsx` | `background: '#FAF9F6'` → `'var(--background-color)'` |
| 全站核查 | grep `#FAF9F6`、`#FCFCFC`、`#FFFFFF` 的硬编码表面，逐个决定改 token 或保留（印刷/画布/书法渲染内部颜色保留） |
| 暗色模式 | 用 `prefers-color-scheme: dark` 核对全站暖炭 token；Clerk 组件不在本次范围 |

### Phase 3 — 可选增强（评审后决定）

- 首页 / Landing 若有长段品牌叙述，可加"白色引言带"（`--surface-pure` + `.reading-accent`），呼应参考图 2 的明暗节奏。
- 清理不再被阅读面使用的 Source Serif 4 引用（仅剩 generate 暗场时保留或替换）。
- 若要更贴近参考图 1 的字形，可将 Open Sans 换成 Noto Sans（代价：可变字体 latin-ext 约 164KB，且字重组合需要额外处理，不推荐）。

---

## 5. 风险与回滚

| 风险 | 应对 |
|---|---|
| 暖纸底 + 纸纹导致原有玻璃卡片、金色标签对比下降 | 所有前景色均按 §3.1 重新配比并做对比度脚本检查；纸纹明度波动限制在 ±2% |
| About 页内联样式改写引入回归 | 仅替换字体/字号/间距类内联，不动结构与文案；用同视口截图对比标题位置与段落顺序 |
| 非拉丁语种（ja/ko/th/lo/ru）字形变化 | `--font-reading` 保留原 `:lang()` fallback 顺序；ru 的斜体 accent 可能回退系统斜体，需截图确认；正文用正体不受影响 |
| 字体下载变化影响首屏 | 两种新字体均 `preload:false`；首页不渲染 `.reading`，不会下载；用 Lighthouse/Network 复核 |
| 想整体回退 | 改动集中在 token + 4 个阅读面样式；`git revert` 本次提交即可；纸纹是独立静态文件，可直接移除 |

---

## 6. 验收清单

- [ ] 亮色：`body` 底色 `#FBF5E8` + 纸纹；暗色：`#171411`；硬编码冷白仅保留在明确豁免处
- [ ] 正文（Open Sans）19px / 1.75 / 字距 0.003em / 段距 1.15em，桌面单行 70–78 字符，手机 17px / 1.7
- [ ] 斜体引言（Poppins Light Italic 300）20–21px / 1.85，白底 `#6E6A62`（≥4.5:1）
- [ ] 对比度：strong ≥13:1、primary ≥7.9:1、secondary ≥4.6:1（亮）；暗色全部 ≥4.5:1
- [ ] About、博客文章、隐私、条款、FAQ、结果页解读、Premium 正文逐页检查；无文字溢出、无孤行、无字体回退到 Times/宋体
- [ ] 首页首屏不新增字体下载；英文博客正文页字体流量 ≤ 现状
- [ ] `npm run build`、`npm run lint`、`tsc --noEmit` 通过（或按项目现有脚本）
- [ ] 打印报告（`#wuxing-report`）颜色与分页不变

---

## 7. 需要你确认的两点

1. **正文字体路线**
   - A（推荐）：长文正文从 Source Serif 4 换成 **Open Sans Variable**，斜体引言/图注用 **Poppins Light Italic**——最接近参考图，且英文阅读页字体体积反而更小。
   - B（保守）：保留 Source Serif 4，只换暖纸底、墨色、字号行高与段距——变动更小，但字形观感与参考图差异较大。
2. **暖纸背景的适用范围**
   - A（推荐）：全站换暖纸底（`--background-color` 等 token 一次性切换），所有页面统一。
   - B（局部）：仅长文阅读页（About / 博客 / 法律页 / 结果解读）换，首页与工具页暂保持冷白。

确认后按 Phase 1 → 2 → 3 实施，每个 Phase 结束后给出改动摘要与截图对比。

---

## 8. 实施记录（2026-12-27）

已按 **A（Open Sans 正文 + Poppins Light Italic 引言）+ A（全站暖纸底）** 实施：

| 范围 | 文件 | 结果 |
|---|---|---|
| 字体加载 | `src/app/[locale]/layout.tsx` | 新增 `Open_Sans`（variable 400–700）、`Poppins`（300 italic），均 `preload: false`；`themeColor` 改为 `#FBF5E8` / `#171411`；Source Serif 4 暂留给 generate 暗场仪式页 |
| 全局 token / 工具类 | `src/app/globals.css`、`public/textures/paper-grain.webp` | 暖纸亮色与暖炭暗色 token；`body` 亮色叠纸纹、暗色禁用；新增 `.reading` / `.reading-accent`；`.prose`、`.editorial-callout-text`、`.pricing-checkout-summary` 迁移 |
| About | `src/app/[locale]/about/page.tsx` + `page.module.css` | 40 处内联字体样式收敛到 CSS Module；正文 19px / 1.75 / 64ch（实测段落宽 695px），段首引言 Poppins 20px / `#6E6A62` |
| 博客 | `blog/[slug]/page.tsx` + `page.module.css`、`blog/page.module.css` | 正文 Open Sans 19px / 1.75、640px 栏宽；导语与引用走 Poppins Light Italic；图注与列表摘要同步 |
| 法务页 | `privacy`、`terms`（经 `.prose`） | 继承新阅读字体与暖纸卡片；内宽约 600px（≈63 字符） |
| 定价 / FAQ | `pricing/page.tsx` + `page.module.css` | 3 张套餐卡与视觉模拟框的 `#FAF9F6` 迁移到 `--surface-color` / `--surface-elevated`；FAQ 答案 17px / 1.75 Open Sans |
| 结果页 / 高级报告 | `result/[nameId]/page.tsx` + `page.module.css`、`PremiumFeatures.module.css` | 结果解读、姓氏起源、卦辞、生肖说明等改 Open Sans / Poppins；报告卡与打印保持原有浅色纸面不变 |
| 其他表面 | `loading.tsx`、`global-error.tsx`、`HanziWriterComponent.tsx` | 硬编码 `#FAF9F6` 迁移到 token；loading/error 保留暖色 fallback |

### 验证结果

- `npx tsc --noEmit`：通过
- `npm run build`：通过，204 个静态页面生成成功（含全部语种 About / 博客 / 定价 / 法务）
- 计算样式核对：About 正文 `Open Sans` 19px / 33.25px / `rgb(84,75,59)` / 宽 695px；引言 `Poppins` 20px / `rgb(110,106,98)`；底色 `rgb(251,245,232)` + `paper-grain.webp`
- 暗色：底色 `rgb(23,20,17)`、正文 `rgb(222,213,196)`、引言 `rgb(184,172,152)`、纸纹 `none`
- 手机（390px 设备模拟）：正文 17px / 28.9px，`scrollWidth = 390`，无横向溢出
- 首页字体加载：仅 Inter / Zhi Mang Xing / Geist，未下载 Open Sans 或 Poppins
- 抽查 `/de/about`（变音符号走 latin-ext）与 `/ja/about`（假名与汉字走 Hiragino），显示正常
- `npx eslint`：因仓库缺少 `hermes-parser` 依赖无法启动（环境问题，未改动依赖）；以 `tsc` + `next build` 为准

截图存档：`docs/proposals/after-about.png`、`after-blogpost.png`、`after-home.png`、`after-pricing.png`、`after-about-dark.png`、`compare-blog-before-after.png`。


---

## 9. 表面节奏（2026-12-27 已确认并实施）：仅暖纸 / 暖白交替

### 9.1 最终规则

- **只用两档表面**：暖纸 `#FBF5E8`（+ 纸纹，默认阅读底）与暖白 `#FFFDF7`（无纸纹，交替带 / 卡片）。已取消暖灰方案，不新增暖灰 token。
- **首页恢复改动前的原色**：`#FCFCFC` 冷白底、中性灰文字、原玻璃卡片、不铺纸纹；暗色恢复为 `#121212` 系。Header / Footer 一并恢复。
- 底色只在「阅读模式改变」的位置切换，长文正文始终留在暖纸上。

### 9.2 实现方式

- `globals.css` 新增公共工具类：`.band`（上下 `padding-block: clamp(48px, 6vw, 80px)`）、`.band-paper`（透明，露出 body 的暖纸底 + 纸纹）、`.band-white`（`background: var(--surface-color)`）。暗色模式下暖白带自动变为 `#211C17`，与 `#171411` 背景形成 1 级微交替。
- **首页**：`page.tsx` 的 hero 增加 `data-page="home"`；`globals.css` 通过 `body:has([data-page="home"])` 在亮色与暗色两套模式下恢复原始中性 token 并 `background-image: none`；Header / Footer 继承 body 变量同步恢复。旧浏览器不支持 `:has()` 时仅回退为暖纸主题，不影响功能。
- **About**：拆为 4 个通栏带（每带内层仍为 860px 单列）：
  1. 暖纸：Hero + Ch1 Tradition + Ch2 Structure
  2. 暖白：Ch3 Surname Origin + Ch4 Yin-Yang Origin
  3. 暖纸：Ch5 Five Elements
  4. 暖白：Ch6 Naming Association Methods + 收尾
- **Pricing**：3 个通栏带：暖纸（Hero + 套餐卡 + 对比 + Checkout 面板）→ 暖白（Premium Showcase）→ 暖纸（FAQ）。
- **博客列表**：暖纸标题 → 暖白文章列表 → 暖纸 CTA（Footer 为 `--surface-color` 暖白）。
- **博客文章**：正文通体暖纸；文末 CTA 改为暖白卡片（`var(--surface-color)`）；导语 / 引用保持 Poppins 斜体灰。
- **法务页 / 结果页 / generate 页**：不做通栏交替；法务与结果页卡片继续用暖白 surface。

### 9.3 验证结果

- `npx tsc --noEmit` 通过；`npm run build` 通过（204 个静态页面生成成功）。
- 首页计算样式：`body` bg `rgb(252,252,252)`、`background-image: none`、Header `rgba(255,255,255,0.7)`、副标题 `#7C736A`；暗色 `body` bg `rgb(18,18,18)`、无纸纹。
- About 四条 band：paper（透明 → 露暖纸 + 纸纹）→ white `rgb(255,253,247)` → paper → white；band 起点分别为 73 / 3336 / 7144 / 10165px。
- Pricing 三条 band（未打开 Checkout）：paper 854px → white 2702px → paper 641px；FAQ 位于暖纸带。
- 390px 手机：About / Pricing / Blog 的 `scrollWidth = 390`，无元素溢出；暗色 About / Pricing 的暖白带为 `rgb(33,28,23)`，纸纹关闭。
- 截图：`docs/proposals/after2-home.png`、`after2-about.png`、`after2-pricing-showcase.png`、`after2-pricing-faq.png`、`after2-blog.png`；节奏示意：`surface-rhythm-preview.png`。

---

## 10. 增加交替密度（2026-12-27 追加）

在仍然只用暖纸 `#FBF5E8` / 暖白 `#FFFDF7` 两档表面的前提下，把所有长文页面拆成更细的纸 / 白交替带。

### 10.1 调整内容

| 页面 | 调整后节奏 | 实现方式 |
|---|---|---|
| About `/about` | 4 带 → **6 带，逐章交替**：暖纸（Hero + Ch1）→ 暖白（Ch2）→ 暖纸（Ch3）→ 暖白（Ch4）→ 暖纸（Ch5）→ 暖白（Ch6） | `about/page.tsx` 把每个章节拆成独立 `.band`；内层 `.bandInner` 仍 860px |
| Pricing `/pricing` | 3 带 → **7 带**：暖纸（Hero + 套餐卡 + 对比 + Checkout）→ 暖白（Showcase 标题 + Row 1）→ 暖纸（Row 2）→ 暖白（Row 3）→ 暖纸（Row 4）→ 暖白（Row 5）→ 暖纸（FAQ） | 5 组 Showcase 逐组拆分通栏带，去掉原来的 `gap:80px` 列表容器与 `marginBottom:60px`，由 `.band` 控制上下留白 |
| 博客文章 `/blog/[slug]` | **头部 + 导语（暖纸）→ 各 `## ` 小节交替（暖白 / 暖纸）→ CTA 取相反表面**；无小节时导语 + CTA 两带 | 按 `## ` 小节把段落分块；`renderBlock` 供导语与各节共用；CTA 带 `ctaBandClass = sections.length % 2 === 0 ? 'band-white' : 'band-paper'`；新增 `.article` / `.inner`（680px） |
| 隐私政策 `/privacy` | 导语留在暖纸 → **6 个 `<section>` 依次 暖白 / 暖纸 / 暖白 / 暖纸 / 暖白 / 暖纸** | 去掉 `.glass-panel` 卡片，改用 `.prose.legalProse`；`section::before` 以 `100vw` 伪元素铺通栏底，`nth-of-type(even)` 透明 |
| 服务条款 `/terms` | 导语暖纸 → **5 个 `<section>` 依次 暖白 / 暖纸 / 暖白 / 暖纸 / 暖白** | 同上 |
| 结果页 `/result/[nameId]` | 暖纸（标题 / 姓名 / 解析 / 寓意 / 书法）→ **暖白（文化背景 + 姓氏起源 + 历史人物）** → 暖纸（分享区）→ **暖白（会员功能 / 章回收尾）** → 暖纸（删除 / 再生成） | 给两个长文区块加 `.band-bleed.band-bleed-pad`，不改原 DOM 宽度与卡片布局；`::before` 铺 `100vw` 暖白底 |
| 博客列表 `/blog` | 暖纸标题 → 暖白列表 → 暖纸 CTA（保持） | — |
| 首页 `/`、generate 页、账户页 | 不变 | — |

新增全局工具类：`.band-bleed`（居中窄容器内区块的通栏暖白底伪元素，`isolation:isolate` + `z-index:-1`）、`.band-bleed-pad`（`clamp(32px, 4vw, 48px)` 上下留白）。

### 10.2 验证

- `npx tsc --noEmit`：通过；`npm run build`：通过，204 个静态页面生成成功。
- 计算样式核对：
  - About：`[paper, white, paper, white, paper, white]`（6 带）
  - Pricing：`[paper, white, paper, white, paper, white, paper]`（7 带）
  - `/blog`：`[paper, white, paper]`
  - 6 篇博客文章带数：top-10 12 带、choose 6 带、format 6 带、gender 6 带、homophone 5 带、nicknames 6 带，全部严格交替
  - Privacy：6 节 `[white, paper, white, paper, white, paper]`；Terms：5 节 `[white, paper, white, paper, white]`
  - Result：两处 `.band-bleed::before` 均为 `rgb(255,253,247)`，高度 2652px / 482px（当前本地样本）
- 390px 手机：About / Pricing / Blog 列表 / 两篇博客 / Privacy / Terms 均 `scrollWidth = 390`、无溢出元素；Result `scrollWidth = 390`（仅原有姓名水印在 `overflow:hidden` 内裁切）。
- 暗色模式：各页 body `#171411`、无纸纹；`.band-white` / `.band-bleed::before` / 法务奇数节均为 `rgb(33,28,23)`，透明节为纸底，交替成立。
- 截图：`docs/proposals/after3-about.png`、`after3-pricing.png`、`after3-blogpost.png`、`after3-blogpost2.png`、`after3-privacy.png`、`after3-terms.png`、`after3-result.png`。

