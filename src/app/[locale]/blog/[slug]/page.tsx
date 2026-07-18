import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import styles from './page.module.css';

/**
 * Blog 文章详情页。
 *
 * 内容来源: messages/blog.json 的 posts.{slug} 节点
 * - title: 文章标题
 * - excerpt: 摘要(用于列表和 SEO description)
 * - date / readTime / category: 元数据
 * - content: 正文(markdown 风格分段,前端用换行分段)
 *
 * 当前已实现的文章 slug:
 * - how-to-choose-a-chinese-name: 外国人如何选中文名(实用指南)
 */
const VALID_SLUGS = ['how-to-choose-a-chinese-name'];

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!VALID_SLUGS.includes(slug)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'blog' });

  // 注意: slug 含连字符(how-to-choose-a-chinese-name),next-intl 的 t() 不支持
  // key 路径中含连字符,必须用 t.raw() 整体读取
  let post;
  try {
    const rawData = t.raw(`posts.${slug}`);
    if (!rawData || typeof rawData !== 'object') {
      notFound();
    }
    post = rawData as {
      title: string;
      excerpt: string;
      date: string;
      readTime: string;
      category: string;
      content: string;
    };
  } catch {
    notFound();
  }

  // 正文按双换行分段
  const paragraphs = String(post.content).split(/\n\n+/);

  return (
    <article
      className="editorial-layout"
      style={{ maxWidth: '760px', margin: '0 auto', padding: '64px 20px' }}
    >
      {/* 返回链接 */}
      <Link
        href={`/${locale}/blog`}
        style={{
          display: 'inline-block',
          marginBottom: '32px',
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          fontSize: '0.9rem',
        }}
      >
        ← {t('backToList')}
      </Link>

      {/* 文章头部 */}
      <header style={{ marginBottom: '48px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            marginBottom: '16px',
          }}
        >
          <span
            style={{
              color: 'var(--primary-color)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontSize: '0.75rem',
            }}
          >
            {post.category}
          </span>
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
        <h1
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            margin: '0 0 16px',
            lineHeight: 1.2,
          }}
        >
          {post.title}
        </h1>
        <p
          style={{
            fontSize: '1.25rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          {post.excerpt}
        </p>
      </header>

      {/* 正文 */}
      <div className={styles.content}>
        {paragraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* 底部 CTA */}
      <div
        style={{
          marginTop: '64px',
          padding: '32px',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--surface-elevated)',
          textAlign: 'center',
          border: '1px solid var(--border-color)',
        }}
      >
        <h2 style={{ marginBottom: '8px', fontSize: '1.5rem' }}>
          {t('cta.title')}
        </h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            marginBottom: '20px',
          }}
        >
          {t('cta.description')}
        </p>
        <Link
          href={`/${locale}/generate?new=true`}
          style={{
            display: 'inline-block',
            padding: '12px 28px',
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
    </article>
  );
}
