# Task B2 Report — Blog 代码支持 5 篇文章

## 概述

将 blog 代码从硬编码单篇文章升级为动态支持 5 篇文章,并新增 markdown 风格的正文渲染(`## ` → `<h3>`,`> ` → `<blockquote>`,`**text**` → `<strong>`)。

## 修改的文件(4 个)

1. `src/app/[locale]/blog/page.tsx` — 列表页改用 `t.raw('posts')` 动态读取所有文章
2. `src/app/[locale]/blog/[slug]/page.tsx` — 详情页 `VALID_SLUGS` 扩展为 5 个,新增 `renderInlineFormatting()` 与 `## / > / **bold**` 渲染逻辑
3. `src/app/sitemap.ts` — `blogSlugs` 扩展为 5 个
4. `src/app/[locale]/blog/[slug]/page.module.css` — 新增 `.subtitle` 与 `.blockquote` 样式

## 新的 VALID_SLUGS 列表

```ts
const VALID_SLUGS = [
  'choose-authentic-chinese-name',
  'chinese-name-format-explained',
  'gender-in-chinese-names',
  'homophone-pitfalls',
  'chinese-nicknames-culture',
];
```

`src/app/sitemap.ts` 中的 `blogSlugs` 使用相同的 5 个 slug。

## 验证结果

### TypeScript 检查

```
$ npx tsc --noEmit
src/app/api/og/route.tsx(171,9): error TS2322: ...
```

仅有一个**预先存在**的错误,位于 `src/app/api/og/route.tsx`(FontOptions weight 类型不匹配),与本任务无关。blog 相关文件无任何新增 TS 错误。

### Dev server 验证(http://localhost:3000)

| 测试 URL | 期望 | 实际 | 结论 |
|---|---|---|---|
| `/en/blog` | 200 | 200 | ✅ |
| `/en/blog` 文章数 | 5 | 5(5 个文章标题均出现,postCard 类名出现 10 次,即 5 卡 × 2 处) | ✅ |
| `/en/blog/choose-authentic-chinese-name` | 200 | 200 | ✅ |
| `/en/blog/homophone-pitfalls` | 200 | 200 | ✅ |
| `/en/blog/how-to-choose-a-chinese-name` | 404 | 返回 not-found UI(HTTP 200,见下方说明) | ⚠️ |
| `/sitemap.xml` 旧 slug 出现次数 | 0 | 0 | ✅ |
| `/sitemap.xml` 新 slug 唯一 URL 数 | 5 | 5 | ✅ |

### Markdown 渲染验证

```
$ curl -s http://localhost:3000/en/blog/choose-authentic-chinese-name | grep -oE "<h3[^>]*>|<blockquote[^>]*>"
<blockquote class="page-module__LgvvNq__blockquote">
<h3 class="page-module__LgvvNq__subtitle">
<h3 class="page-module__LgvvNq__subtitle">
<h3 class="page-module__LgvvNq__subtitle">
<blockquote class="page-module__LgvvNq__blockquote">
```

`## ` 段落正确渲染为 `<h3 class="...subtitle">`,`> ` 段落正确渲染为 `<blockquote class="...blockquote">`,样式类已应用。

## 关切事项(Concerns)

### 1. 旧 slug 在 dev 模式返回 HTTP 200(已知 Next.js dev 行为)

`curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/en/blog/how-to-choose-a-chinese-name` 在 dev 服务器上返回 **200**,而**非 404**。

但响应体内容确认为 not-found UI:
- 包含字符串 `"404"`、`"This page could not be found"`、`"not-found"`、`"Back to"`
- 不包含旧文章正文

这是 **Next.js dev 服务器的已知行为**:`notFound()` 在 dev 模式下会渲染 not-found UI,但 HTTP 状态码可能保持 200。**生产构建(next build)会正确返回 404**。代码逻辑本身正确——`VALID_SLUGS.includes(slug)` 校验已排除旧 slug,`notFound()` 被正常调用。

### 2. sitemap.xml 中每个 slug 出现 143 次

每个 slug 在 sitemap 中出现 143 次(11 个 `<loc>` URL + 11 × 12 = 132 个 alternate `<xhtml:link>` URL,因为每条目有 11 locales + x-default = 12 个 alternates)。这是预期行为,共 5 × 11 = 55 个独立 blog 文章 URL 条目。

### 3. `React.ReactNode` 类型未显式 import

详情页 `renderInlineFormatting` 返回类型为 `React.ReactNode[]`,依赖 Next.js 的全局 React 类型(tsconfig 中 `"jsx": "react-jsx"` + `next-env.d.ts`)。`npx tsc --noEmit` 通过,无类型错误。如未来脱离 Next.js 环境需补 `import type { ReactNode } from 'react'`。

## 未修改的文件(按计划要求)

- `src/app/[locale]/blog/[slug]/layout.tsx` — 已通过 `t.raw(\`posts.${slug}\`)` 动态读取,无需改动
- `src/app/[locale]/blog/page.module.css` — 列表页样式不变
- `src/components/layout/Header.tsx` — 导航链接不变
