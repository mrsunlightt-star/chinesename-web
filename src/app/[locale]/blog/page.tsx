import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { localePath, pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

/**
 * 之前是 `export const metadata = { title: 'Blog — ChineseName', ... }`：
 * 硬编码英文，11 个语种共用一份标题，而且没有 alternates —— 列表页的
 * canonical 因此继承根 layout 的「语言首页」。现在按语种从 messages 取。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'blog' });

  return pageMetadata({
    locale,
    path: '/blog',
    title: t('title'),
    description: t('subtitle'),
  });
}

/**
 * Blog 列表页。
 *
 * SEO 价值:
 * - 提供长内容页面,提升站点权重
 * - 围绕 "Chinese name meaning"、"Wu Xing"、"Chinese calligraphy" 等长尾关键词
 * - 内链到 /generate,提升转化
 *
 * 当前仅展示一篇文章,后续可在 messages.blog.posts 中追加更多。
 */
export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('blog');

  // 从 messages.blog.posts 读取所有文章(支持多篇,自动按 JSON 顺序渲染)
  // 注意: messages key 用带连字符的 slug,next-intl 的 t() 不支持 key 中含
  // 连字符的路径表达式,必须用 t.raw() 整体读取 posts 对象
  const postsData = t.raw('posts') as Record<
    string,
    {
      title: string;
      excerpt: string;
      date: string;
      readTime: string;
      category: string;
    }
  >;
  const posts = Object.entries(postsData)
    .map(([slug, data]) => ({
      slug,
      ...data,
    }))
    // 按发布日期降序排列，最新文章显示在最前
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      {/* Band 1 · 暖纸：页面标题 */}
      <section className="band band-paper" style={{ paddingBottom: '24px' }}>
        <div className="container" style={{ maxWidth: '960px', padding: '0 20px' }}>
      <header style={{ textAlign: 'center' }}>
        <span
          className="editorial-meta-tag"
          style={{
            border: 'none',
            padding: 0,
            letterSpacing: 'var(--tracking-eyebrow)',
          }}
        >
          {t('metaTag')}
        </span>
        <h1
          className="editorial-title"
          style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', margin: '16px 0' }}
        >
          {t('title')}
        </h1>
        <p
          style={{
            fontSize: 'var(--text-body)',
            lineHeight: 'var(--leading-body)',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          {t('subtitle')}
        </p>
      </header>
        </div>
      </section>

      {/* Band 2 · 暖白：文章列表 */}
      <section className="band band-white" style={{ paddingTop: '40px', paddingBottom: '72px' }}>
        <div className="container" style={{ maxWidth: '960px', padding: '0 20px' }}>
      <div className={styles.postList}>
        {posts.map((post) => (
          <article key={post.slug} className={styles.postCard}>
            <Link
              href={localePath(locale, `/blog/${post.slug}`)}
              className={styles.postLink}
            >
              <div className={styles.postMeta}>
                <span className={styles.postCategory}>{post.category}</span>
                <span className={styles.postDate}>{post.date}</span>
                <span className={styles.postReadTime}>{post.readTime}</span>
              </div>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <p className={styles.postExcerpt}>{post.excerpt}</p>
              <span className={styles.readMore}>{t('readMore')} →</span>
            </Link>
          </article>
        ))}
      </div>
        </div>
      </section>

      {/* Band 3 · 暖纸：底部 CTA */}
      <section className="band band-paper" style={{ paddingTop: '64px' }}>
        <div className="container" style={{ maxWidth: '960px', padding: '0 20px' }}>
      {/* CTA: 引导用户去生成名字(与列表同一语言:无框,只靠留白与字号) */}
      <div
        style={{
          padding: '0 0 8px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ marginBottom: '12px', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)' }}>
          {t('cta.title')}
        </h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-body)',
            lineHeight: 'var(--leading-body)',
            marginBottom: '24px',
            maxWidth: '500px',
            margin: '0 auto 24px',
          }}
        >
          {t('cta.description')}
        </p>
        <Link
          href={`${localePath(locale, '/generate')}?new=true`}
          className="btn btn-primary"
          style={{
            display: 'inline-block',
            padding: '14px 32px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--primary-color)',
            color: 'var(--text-on-primary)',
            textDecoration: 'none',
            fontSize: 'var(--text-button)',
            lineHeight: 'var(--leading-button)',
            letterSpacing: 'var(--tracking-button)',
            fontWeight: 'var(--weight-strong)',
          }}
        >
          {t('cta.button')}
        </Link>
      </div>
        </div>
      </section>
    </>
  );
}
