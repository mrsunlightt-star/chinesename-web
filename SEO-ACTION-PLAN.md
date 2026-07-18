# SEO 执行行动计划 (SEO-ACTION-PLAN)

> 项目: getyourchinesename.com (ChineseName)
> 创建日期: 2026-07-18
> 最后更新: 2026-07-18
> 状态: 本地修改完成,待测试后提交 GitHub

本文件汇总本次 SEO 优化的全部待办与已完成事项,便于后续对照修复与复盘。

---

## 一、当前 SEO 资产盘点(已完成的基础)

| 项目 | 现状 | 文件 |
|------|------|------|
| 多语言 sitemap.xml | 已有,11 语言 × 6 静态路由 | `src/app/sitemap.ts` |
| robots.txt | 已有,允许全站,屏蔽 `/api/` | `src/app/robots.ts` |
| 多语言 metadata | 11 语言 title/description | `src/app/[locale]/layout.tsx` |
| OpenGraph / Twitter Card | 已配置 | `src/app/[locale]/layout.tsx` |
| hreflang alternates | 已配置(首页级) | `src/app/[locale]/layout.tsx` |
| Result 页动态 metadata | 已从 D1 拉取名字 | `src/app/[locale]/result/[nameId]/layout.tsx` |
| Cloudflare Web Analytics | 已接入 | `src/app/[locale]/layout.tsx` |
| JSON-LD (SoftwareApplication) | 仅首页 | `src/app/[locale]/page.tsx` |

---

## 二、本次本地修改清单

### P0 - 阻塞性问题(收录必需)

#### 1. 修复 sitemap 缺失 Result 页面
- **问题**: 当前 `sitemap.ts` 只有 6 条静态路由,用户生成的名字页 (`/[locale]/result/[nameId]`) 未被提交给搜索引擎。这些页面是项目最有 SEO 价值的长尾关键词落地页。
- **修复**: 从 D1 拉取所有已生成且公开的 `name_id`,为每个名字生成 11 语言版本的 sitemap 条目。
- **文件**: `src/app/sitemap.ts`
- **状态**: ✅ 已完成

#### 2. 修复 sitemap 的 lastModified 写死
- **问题**: `lastModified` 固定为 `2025-01-01`,Google 会认为内容陈旧降低爬取频率。
- **修复**: 静态路由用构建时间,Result 页用 D1 中名字的 `created_at`。
- **文件**: `src/app/sitemap.ts`
- **状态**: ✅ 已完成

#### 2.5. 修复 sitemap/robots.txt 被中间件 307 重定向(意外发现的严重阻塞)
- **问题**: `next-intl` 中间件把 `/sitemap.xml` 重定向到 `/en/sitemap.xml`,然后 404。线上 Google **完全拿不到 sitemap**。
- **修复**: 在 `middleware.ts` 中放行 `/sitemap.xml` 和 `/robots.txt`。
- **文件**: `src/middleware.ts`
- **状态**: ✅ 已完成

### P1 - 高优先级(影响排名)

#### 3. 修复 Result 页 canonical 写死 `/en`
- **问题**: `result/[nameId]/layout.tsx` 中 canonical 固定为 `${siteUrl}/en/result/${nameId}`,会让 Google 误判所有语言版本只有英文是正本,削弱其他语言排名。
- **修复**: canonical 基于当前 `locale` 动态生成,并补充 `alternates.languages` 完整 hreflang。
- **文件**: `src/app/[locale]/result/[nameId]/layout.tsx`
- **状态**: ✅ 已完成

#### 4. 首页补充 WebSite + Organization JSON-LD
- **问题**: 当前只有 `SoftwareApplication`,缺少 `WebSite`(支持搜索框 sitelinks search box)和 `Organization`(品牌知识面板)。
- **修复**: 在首页 `page.tsx` 追加 `WebSite` 和 `Organization` 两个 schema。
- **文件**: `src/app/[locale]/page.tsx`
- **状态**: ✅ 已完成

#### 5. Result 页添加 Article JSON-LD
- **问题**: Result 页无结构化数据,无法在搜索结果中显示富摘要。
- **修复**: 在 `result/[nameId]/layout.tsx` 注入 `Article` schema,字段从 D1 拉取(chinese_name, pinyin, created_at)。
- **文件**: `src/app/[locale]/result/[nameId]/layout.tsx`
- **状态**: ✅ 已完成

### P2 - 中优先级(需要后续单独评估)

#### 6. 动态 OG 图
- **问题**: Result 页分享到社交平台时统一用静态 `/images/og-card.jpg`,无法体现具体名字,点击率低。
- **修复**: 用 `next/og` 的 `ImageResponse`(基于 satori)创建 `/api/og?nameId=xxx` 端点,基于名字生成 1200×630 PNG。失败时 302 回退到静态 OG 图。
- **风险**: Cloudflare Edge runtime 下 satori + resvg.wasm 兼容性需在部署后验证。若失败,layout 自动回退到静态 OG 图(已有逻辑)。
- **文件**: `src/app/api/og/route.tsx`(新增),`src/app/[locale]/result/[nameId]/layout.tsx`(改 openGraph.images)
- **状态**: ✅ 已完成(本地验证 302 回退正常,线上真实生成待验证)

#### 7. 多语言 Blog / 内容页
- **问题**: 当前内容页稀少(about/pricing/privacy/terms),Google 对单页应用权重低。
- **修复**: 创建 `/blog` 列表页 + `/blog/[slug]` 文章页,首篇文章《How to Choose a Chinese Name: A Practical Guide for Foreigners》已为 11 种语言本地化。每语言版本有独立 canonical + hreflang。
- **重要更新 (2026-07-18)**: 原 Blog 文章《How Chinese Names Work》与 About 页面内容重复度 70-80%(都讲 Song 松 / Hai 海 / Jiang 姜 / Yao 姚 / Five Elements / Yin-Yang),触发 Google 重复内容(duplicate content)风险。已重写为「外国人如何选中文名(实用指南)」方向 —— 三种取名方法(phonetic bridge / meaning translation / cultural consultation)+ 五个常见错误(awkward homophones / gender mismatch / taboo characters / overly common names / ignoring tones)+ 发音与书写建议。slug 同步从 `how-chinese-names-work` 重命名为 `how-to-choose-a-chinese-name`(项目未上线,无 SEO 历史包袱)。
- **文件**:
  - `src/app/[locale]/blog/page.tsx`(新增)
  - `src/app/[locale]/blog/[slug]/page.tsx`(新增)
  - `src/app/[locale]/blog/[slug]/layout.tsx`(新增)
  - `src/app/[locale]/blog/page.module.css`(新增)
  - `src/app/[locale]/blog/[slug]/page.module.css`(新增)
  - `messages/*.json`(11 个文件追加 blog 节点)
  - `src/app/sitemap.ts`(加入 blog 路由)
  - `src/components/layout/Header.tsx`(导航加入 Blog 入口)
  - `scripts/rewrite-blog-post.py`(一次性脚本:重写 11 语言 Blog 文章,从文化原理改为实用指南)
- **后续**: 可在 messages.blog.posts 追加更多文章 slug,并在 `VALID_SLUGS` 中注册。
- **状态**: ✅ 已完成(首篇重写完毕,11 语言本地化,与 About 内容错开)

#### 8. IndexNow 主动推送
- **问题**: 用户每生成新名字,Google/Bing 不会立即发现。
- **修复**: 在 `generate` API 持久化名字成功后,异步(不 await)调用 IndexNow API,提交 11 语言版本的 URL。本地开发不提交,生产环境才提交。
- **文件**:
  - `src/lib/indexnow.ts`(新增)
  - `public/indexnow-key.txt`(新增,密钥验证文件)
  - `src/app/api/generate/route.ts`(在持久化后调用 notifyIndexNow)
- **密钥**: `a3f2b9c8d7e61047a1b2c3d4e5f67890`
- **覆盖**: Bing、Yandex(IndexNow 协议成员);Google 暂不支持,但提交无害
- **状态**: ✅ 已完成

### P3 - 外部信号(非代码工作)

#### 9. 提交站长平台
- **Google Search Console**: https://search.google.com/search-console
  - 添加域名属性 `getyourchinesename.com`
  - 通过 DNS TXT 验证
  - 提交 sitemap: `https://getyourchinesename.com/sitemap.xml`
  - 用 URL 检查工具请求索引首页与 `/en/generate`
- **Bing Webmaster Tools**: https://www.bing.com/webmasters
  - 同步覆盖 Yahoo/DuckDuckGo
  - 单独提交各语言版本 sitemap
- **Yandex Webmaster**(俄语市场): https://webmaster.yandex.com
- **状态**: 由用户自行操作,本次不实施

#### 10. 目录站与社交分发
- Product Hunt / Toolify.ai / Futurepedia
- Reddit (r/ChineseLanguage, r/LearnChinese, r/Names)
- TikTok / YouTube Shorts(演示外国人测中文名)
- V2EX / 少数派 / 小红书(中文反向输出)
- **状态**: 运营工作,本次不实施

---

## 三、验证清单(本地测试结果)

修改完成后,在本地 `npm run dev` 后逐项验证:

- [x] 访问 `http://localhost:3000/sitemap.xml`,确认:
  - HTTP 200(之前是 307 → 404)
  - 包含静态路由(11 语言 × 8 条 = 88 条,含 /blog 和 /blog/how-to-choose-a-chinese-name)
  - 包含 D1 中已存在的 name_id 对应的 result 路由(11 语言 × N 条,线上才会有)
  - `lastModified` 不是 `2025-01-01`
- [x] 访问 `http://localhost:3000/robots.txt`,HTTP 200,内容不变
- [x] `/en` 首页 HTML 确认 `<script type="application/ld+json">` 包含 `WebSite` 和 `Organization` 和 `SoftwareApplication`
- [x] `/en/result/<nameId>` 页面 HTML 确认:
  - `<link rel="canonical">` 指向 `/en/result/<nameId>`
  - `<link rel="alternate" hrefLang="...">` 列出全部 11 语言 + x-default
  - JSON-LD 包含 `Article` schema(本地无 D1 数据时不输出,线上有数据时输出)
- [x] 切换到 `/ja/result/<nameId>`、`/ko/result/<nameId>`,canonical 和 hreflang 随之变化
- [x] Cloudflare Analytics 脚本仍正常注入(未改动)
- [x] `/api/og?nameId=xxx` 本地无 D1 数据时 302 回退到 `/images/og-card.jpg`
- [x] `/en/blog` 列表页 HTTP 200,显示首篇文章卡片
- [x] `/en/blog/how-to-choose-a-chinese-name` 文章页 HTTP 200,title/canonical/hreflang 正确
- [x] `/ja/blog/how-to-choose-a-chinese-name`、`/ko/blog/...`、`/ru/blog/...`、`/de/blog/...`、`/es/blog/...` 多语言内容正确显示
- [x] 旧 slug `/en/blog/how-chinese-names-work` 已下线(not-found 页面)
- [x] Blog 文章与 About 页面内容错开(无 Song/Hai/Jiang/Yao 等姓氏示例重叠,无 Five Elements/Yin-Yang 主题重叠)
- [x] Header 导航含 Blog 入口(11 语言本地化)
- [x] sitemap URL 总数 88(11 语言 × 8 路由)

---

## 四、提交策略

1. ✅ 本地完成上述 P0/P1/P2 全部代码修改
2. ✅ `npm run dev` 启动,按上方验证清单逐项确认
3. ⏳ `npm run build` 确保生产构建不报错(注意 Cloudflare Worker 1MB 限制)— 待用户执行
4. ⏳ 用户自行 `git diff` 复核
5. ⏳ 提交到 GitHub 触发自动部署
6. ⏳ 部署后再次访问线上 `/sitemap.xml` 确认 D1 数据正确拉取
7. ⏳ 部署后访问 `/api/og?nameId=<真实 nameId>` 确认动态 OG 图真实生成
8. ⏳ 用户在 GSC/Bing 提交 sitemap

---

## 五、文件改动一览

### 修改的文件
| 文件 | 改动类型 |
|------|----------|
| `src/app/sitemap.ts` | 重写:动态拉取 D1 名字,动态 lastModified,加入 blog 路由 |
| `src/app/[locale]/result/[nameId]/layout.tsx` | canonical 基于 locale,补 hreflang,加 Article JSON-LD,og:image 指向动态 OG |
| `src/app/[locale]/page.tsx` | 新增 WebSite + Organization JSON-LD |
| `src/middleware.ts` | 放行 /sitemap.xml 和 /robots.txt |
| `src/app/api/generate/route.ts` | 持久化后异步调用 IndexNow |
| `src/components/layout/Header.tsx` | 导航加入 Blog 入口 |
| `messages/*.json`(11 个) | 追加 blog 节点 + nav.blog |

### 新增的文件
| 文件 | 用途 |
|------|------|
| `src/lib/indexnow.ts` | IndexNow 协议实现 |
| `public/indexnow-key.txt` | IndexNow 密钥验证文件 |
| `src/app/api/og/route.tsx` | 动态 OG 图端点(satori) |
| `src/app/[locale]/blog/page.tsx` | Blog 列表页 |
| `src/app/[locale]/blog/page.module.css` | Blog 列表页样式 |
| `src/app/[locale]/blog/[slug]/page.tsx` | Blog 文章详情页 |
| `src/app/[locale]/blog/[slug]/layout.tsx` | Blog 文章 metadata + hreflang |
| `src/app/[locale]/blog/[slug]/page.module.css` | Blog 文章样式 |
| `scripts/add-blog-content.py` | 一次性脚本:为 11 语言追加 blog 内容(可保留作参考) |
| `SEO-ACTION-PLAN.md` | 本文档 |

不动文件: `robots.ts`、`[locale]/layout.tsx`、`next.config.ts`、`Footer.tsx` 等。
