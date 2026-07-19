# Plan: 替换 Blog 内容为 5 篇系列文章

## 背景

用户提供了 5 篇中文系列文章(1 HTML + 4 PDF),主题为"中文姓名实用指南 · 五篇系列":
1. 外国人如何取一个地道的中文名 (HTML)
2. 中文姓名格式全解读 (PDF)
3. 从名字能看出性别吗 (PDF)
4. 谐音避雷:那些让人尴尬的名字 (PDF)
5. 中文小名与乳名文化 (PDF)

现有 blog 只有 1 篇 how-to-choose-a-chinese-name,需替换为这 5 篇并翻译成 11 种语言。

## Global Constraints

- 11 locales: en, es, pt-BR, de, fr, ru, ko, ja, lo, th, ms
- next-intl `t()` 不支持 key 含连字符 → 用 `t.raw()` 读取整篇文章对象
- Cloudflare Workers 1MB 脚本限制 → messages 按语言按需加载(已是此架构)
- Blog 文章内容存于 `messages/{locale}.json` 的 `blog.posts.{slug}` 节点
- 文章正文用双换行分段,前端按 `\n\n` split 渲染
- UI 与现有 blog 设计保持一致(editorial-layout + page.module.css)

## Slug 命名(英文 kebab-case)

1. `choose-authentic-chinese-name` (取中文名)
2. `chinese-name-format-explained` (姓名格式)
3. `gender-in-chinese-names` (名字与性别)
4. `homophone-pitfalls` (谐音避雷)
5. `chinese-nicknames-culture` (小名文化)

## Task A: 英文版翻译(主版本)

**文件**: `scripts/write-blog-en.py`

将 5 篇中文文章翻译为英文,写入 `messages/en.json` 的 `blog` 节点:
- `blog.title`: "Chinese Name Practical Guide"
- `blog.subtitle`: "A five-part series on choosing, understanding, and appreciating Chinese names"
- `blog.metaTag`: "GUIDE · 5 PARTS"
- `blog.readMore`: "Read more"
- `blog.backToList`: "Back to all articles"
- `blog.cta`: { title, description, button }
- `blog.posts`:
  - `choose-authentic-chinese-name`: { title, excerpt, date, readTime, category, content }
  - `chinese-name-format-explained`: { ... }
  - `gender-in-chinese-names`: { ... }
  - `homophone-pitfalls`: { ... }
  - `chinese-nicknames-culture`: { ... }

**翻译原则**:
- 保持原文结构与分段(双换行分段)
- **子标题标记**: 原文 `<h3>` 子标题在 content 字符串中用 `## ` 前缀标记(如 `## 1. First, Understand Chinese Name Structure`)。详情页代码(Task B 更新)会识别以 `## ` 开头的段落并渲染为 `<h3>`。
- **加粗/高亮**: 原文 `<span class="highlight">` 和 `<b>` 标记的关键短语,在 content 中用 `**text**` 包裹。详情页代码会渲染为 `<strong>`。
- **blockquote/note**: 原文 `<blockquote>` 和 `<div class="note">` 用 `> ` 前缀标记整段。详情页渲染为 `<blockquote>`。
- 保留中文实例(如"李白 Lǐ Bái""张伟 Zhāng Wěi")并附拼音
- 文化概念(Wu Xing/Yin-Yang)保留中文+英文释义
- 表格内容转为段落叙述(因为前端不渲染表格)
- 图片说明(▲ ...)转为段落引用样式

**验证**:
- `npx tsc --noEmit`
- `python3 -c "import json; d=json.load(open('messages/en.json')); print(len(d['blog']['posts']))"` → 5

## Task B: 10 种语言翻译 + 代码更新

**B1: 翻译脚本** `scripts/translate-blog-other-locales.py`
- 基于 en.json 的 blog 节点,翻译到 es/pt-BR/de/fr/ru/ko/ja/lo/th/ms
- 保留相同的 slug 结构
- 每种语言的 blog 元数据(title/subtitle/metaTag)也本地化

**B2: 代码更新**
- `src/app/[locale]/blog/page.tsx`: 从 `t.raw('posts')` 读取所有文章对象(而非硬编码单 slug),遍历渲染列表
- `src/app/[locale]/blog/[slug]/page.tsx`: VALID_SLUGS 扩展为 5 个
- `src/app/sitemap.ts`: blogSlugs 扩展为 5 个
- `src/app/[locale]/blog/[slug]/layout.tsx`: hreflang 不变(已按 slug 动态生成)

**验证**:
- `npx tsc --noEmit`
- curl `http://localhost:3000/en/blog` → 列表显示 5 篇
- curl `http://localhost:3000/en/blog/choose-authentic-chinese-name` → 200
- curl `http://localhost:3000/ja/blog/homophone-pitfalls` → 200
- `curl http://localhost:3000/sitemap.xml | grep blog` → 5 个 blog URL × 11 语言
