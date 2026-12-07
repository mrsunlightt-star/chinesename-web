/**
 * 只做透传的 layout。
 *
 * 历史上这里也有一份 generateMetadata（与 page.tsx 里的那份几乎逐字重复），
 * 两份并存时很容易改一处漏一处，而且都拼错了英语版本的 canonical
 * （`/en/blog/...` 会被中间件 302 到 `/blog/...`）。
 * 现在 metadata 统一由 page.tsx 的 generateMetadata + @/lib/seo 生成。
 */
export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
