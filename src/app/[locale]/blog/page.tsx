import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Blog — ChineseName',
  description:
    'Articles about Chinese naming culture, calligraphy, Five Elements (Wu Xing), and the meaning behind Chinese names.',
};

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
    <div
      className="editorial-layout"
      style={{ maxWidth: '960px', margin: '0 auto', padding: '64px 20px' }}
    >
      <header style={{ marginBottom: '64px', textAlign: 'center' }}>
        <span
          className="editorial-meta-tag"
          style={{
            border: 'none',
            padding: 0,
            letterSpacing: '0.1em',
            color: 'var(--primary-color)',
          }}
        >
          {t('metaTag')}
        </span>
        <h1
          className="editorial-title"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', margin: '16px 0' }}
        >
          {t('title')}
        </h1>
        <p
          style={{
            fontSize: '1.125rem',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          {t('subtitle')}
        </p>
      </header>

      <div className={styles.postList}>
        {posts.map((post) => (
          <article key={post.slug} className={styles.postCard}>
            <Link
              href={`/${locale}/blog/${post.slug}`}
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

      {/* CTA: 引导用户去生成名字(与文章卡片风格一致: 透明背景 + 边框 + 轻阴影) */}
      <div
        style={{
          marginTop: '56px',
          padding: '32px',
          borderRadius: 'var(--radius-md)',
          background: 'transparent',
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
          textAlign: 'center',
          border: '1px solid var(--border-color)',
        }}
      >
        <h2 style={{ marginBottom: '12px', fontSize: '1.75rem' }}>
          {t('cta.title')}
        </h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            marginBottom: '24px',
            maxWidth: '500px',
            margin: '0 auto 24px',
          }}
        >
          {t('cta.description')}
        </p>
        <Link
          href={`/${locale}/generate?new=true`}
          className="btn btn-primary"
          style={{
            display: 'inline-block',
            padding: '14px 32px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--primary-color)',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          {t('cta.button')}
        </Link>
      </div>
    </div>
  );
}
