import en from '../../messages/en.json';

/**
 * Blog 文章 slug 的**唯一事实来源**。
 *
 * 之前这个列表被硬编码在两处：
 *   - `src/app/[slug]/page.tsx` 的 `VALID_SLUGS`（决定哪些 slug 可访问）
 *   - `src/app/sitemap.ts` 的 `blogSlugs`（决定哪些 slug 进 sitemap）
 * 两处漂移过一次：新增《中国十大姓氏》时只改了页面，sitemap 一直少一篇，
 * 长尾入口白丢。现在统一从英文语言包的 `blog.posts` 键推导 ——
 * 只要 `messages/en.json` 里有这篇文章，路由和 sitemap 就同时存在。
 *
 * 之所以读 `en.json` 而不是当前 locale：slug 集合是全语言共用的键，
 * 英文包是基线（其它语言缺译时 next-intl 会回退到它）。
 */
export const BLOG_SLUGS: readonly string[] = Object.keys(en.blog.posts);

export function isValidBlogSlug(slug: string): boolean {
  return BLOG_SLUGS.includes(slug);
}
