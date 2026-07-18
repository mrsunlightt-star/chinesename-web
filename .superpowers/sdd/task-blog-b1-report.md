# Task B1 Report: 翻译 5 篇博客文章到 10 种语言

## 状态: DONE_WITH_CONCERNS

## 一句话总结

将 `messages/en.json` 中 `blog` 节点的 5 篇英文博客文章翻译为 es/pt-BR/de/fr/ru/ko/ja/lo/th/ms 共 10 种语言,通过 Python 脚本 `scripts/translate-blog-other-locales.py` 写入各 `messages/{locale}.json`,所有验证通过(5 篇/语言、slug 英文 kebab-case、date/readTime 原样保留、中文示例与拼音保留、markdown 格式一致)。

## 完成的工作

### 1. 创建翻译脚本

`scripts/translate-blog-other-locales.py`(555 行):
- 定义 `TRANSLATIONS` 字典,映射 10 个 locale 到各自的 `blog` 节点翻译
- 每个 locale 包含: `title`, `subtitle`, `metaTag`, `readMore`, `backToList`, `cta{title,description,button}`, `posts{5个slug}`
- `main()` 函数遍历每个 locale,读取 `messages/{locale}.json`,替换 `blog` 节点,写回文件,打印进度
- 常量定义: `SLUG_1`~`SLUG_5`(英文 kebab-case), `DATE="2026-07-18"`, `RT_6="6 min read"`, `RT_5="5 min read"`

### 2. 翻译原则执行

- **slug**: 5 个 slug 全部保持英文 kebab-case(`choose-authentic-chinese-name`, `chinese-name-format-explained`, `gender-in-chinese-names`, `homophone-pitfalls`, `chinese-nicknames-culture`)
- **date & readTime**: 原样保留(`2026-07-18`, `6 min read`/`5 min read`)
- **markdown 格式**: `## ` 子标题、`**bold**` 加粗、`> ` blockquote、`\n\n` 段段分隔全部保留
- **中文示例**: 李白、张伟、杜子腾、小名、阴阳等中文字符及拼音(Lǐ Bái, Zhāng Wěi 等)全部保留
- **文化术语**: Wu Xing/Yin-Yang(阴阳)保留中文+拼音,仅翻译英文释义
- **blog 元数据**: title/subtitle/metaTag/cta 全部本地化为对应语言

## 文件变更

- **新增**: `scripts/translate-blog-other-locales.py`(555 行,翻译脚本)
- **修改**: `messages/es.json`, `messages/pt-BR.json`, `messages/de.json`, `messages/fr.json`, `messages/ru.json`, `messages/ko.json`, `messages/ja.json`, `messages/lo.json`, `messages/th.json`, `messages/ms.json`(各替换 `blog` 节点)
- 总计: 10 个 JSON 文件修改 + 1 个新脚本,464 行新增/144 行删除

## 验证结果

### 1. 文章数量与 slug 验证
```
所有 10 个 locale: posts=5 slugs_ok=True dates_ok=True rt_ok=True
```
- 每个 locale 均有 5 篇文章
- slug 顺序与 EN 完全一致(英文 kebab-case)
- date 字段全部为 `2026-07-18`
- readTime 字段为 `6 min read`(第1篇)或 `5 min read`(第2-5篇)

### 2. 中文示例保留验证
```
所有 10 个 locale: cn_examples_found=5/5
```
检查的中文示例: 李白、张伟、杜子腾、小名、阴阳 — 全部在所有 locale 的 content 中保留。

### 3. Markdown 格式一致性验证
```
所有 10 个 locale: h3=19 bold=84 bq=11 posts=5
```
- `## ` 标记: 19 个(与 EN 一致)
- `**` 加粗标记: 84 个(与 EN 一致)
- `> ` blockquote: 11 个(与 EN 一致)

### 4. TypeScript 编译验证
```
npx tsc --noEmit
```
仅有一个**预先存在的**错误,与本次翻译无关:
- `src/app/api/og/route.tsx(171,9)`: FontOptions weight 类型不匹配(OG 图片路由,非 blog 相关)

## 关键决策与修正

### 1. LO 和 TH 的 bold 标记补全
翻译完成后发现 LO(老挝语)和 TH(泰语)的 `gender-in-chinese-names` 文章中,8 个分类词(strength/aspiration/light/mountain-water/appearance/virtue/intelligence/flower-bird)缺少 `**` 加粗标记,导致 bold 标记数为 68(应为 84)。

**修正**: 编写 Python 修复脚本,对 `messages/lo.json`、`messages/th.json` 及 `scripts/translate-blog-other-locales.py` 同时执行 8 组字符串替换,为分类词添加 `**` 标记。修正后所有 locale 的 bold 标记数均为 84,与 EN 一致。

### 2. 翻译策略
- 文化概念(如 阴阳/Yin-Yang、姓/xìng、名/míng)保留中文+拼音,仅翻译英文释义
- 5 个谐音避雷案例(杜子腾/史珍香/魏生津/傅岩杰/杨伟)保留中文+拼音,翻译尴尬释义
- 小名文化中的中文示例(明明/小红/阿明/狗剩/铁蛋等)保留中文+拼音

### 3. 脚本作为单一数据源
翻译内容同时存在于脚本(`translate-blog-other-locales.py`)和 messages JSON 文件中。脚本为单一数据源,JSON 文件由脚本生成。LO/TH 的 bold 修正同时应用于两者以保持一致。

## Concerns

1. **预先存在的 tsc 错误**: `src/app/api/og/route.tsx` 的 FontOptions 类型错误与本次翻译无关,但存在于代码库中。建议后续单独修复。

2. **翻译质量**: 10 种语言的翻译由 AI 完成,虽然遵循了翻译原则(保留中文/拼音/markdown 格式),但未经母语审校。特别是 LO(老挝语)和 TH(泰语)等低资源语言,翻译可能存在不自然之处。建议有条件时请母语者审校。

3. **脚本文件较大**: `translate-blog-other-locales.py` 约 258KB,包含所有 10 种语言的完整翻译。这是设计使然(脚本作为单一数据源),但文件较大不便阅读。如需修改翻译,建议通过 Python 脚本进行字符串替换而非手动编辑。

4. **未执行 Task C**: 按任务要求,本次仅完成 Task B1(翻译),未执行 Task B2(代码更新:blog 列表页/详情页/sitemap 的 VALID_SLUGS 扩展)。前端代码仍只识别旧的单个 slug,需 Task B2 完成后才能正确渲染 5 篇文章。
