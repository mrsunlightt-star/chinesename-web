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
 * 支持的正文格式标记:
 * - `## ` 开头: 渲染为 <h3>(子标题)
 * - `> ` 开头: 渲染为 <blockquote>(引用)
 * - `**text**`: 渲染为 <strong>(行内加粗)
 * - 其它: 普通段落 <p>
 *
 * 当前已实现的文章 slug:
 * - choose-authentic-chinese-name
 * - chinese-name-format-explained
 * - gender-in-chinese-names
 * - homophone-pitfalls
 * - chinese-nicknames-culture
 */
const VALID_SLUGS = [
  'choose-authentic-chinese-name',
  'chinese-name-format-explained',
  'gender-in-chinese-names',
  'homophone-pitfalls',
  'chinese-nicknames-culture',
];

/**
 * 解析行内 `**bold**` 标记,返回带 <strong> 的 React 节点数组。
 * 其它文本原样返回。
 */
function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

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
      image?: string;
      imageAlt?: string;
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

      {/* Hero 配图(可选,数据未提供时不渲染) */}
      {post.image && (
        <figure className={styles.heroFigure}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.imageAlt || post.title}
            className={styles.heroImage}
          />
          {post.imageAlt && (
            <figcaption className={styles.heroCaption}>
              {post.imageAlt}
            </figcaption>
          )}
        </figure>
      )}

      {/* 正文 */}
      <div className={styles.content}>
        {paragraphs.map((para, i) => {
          if (para.startsWith('## ')) {
            return (
              <h3 key={i} className={styles.subtitle}>
                {para.slice(3)}
              </h3>
            );
          }
          if (para.startsWith('> ')) {
            return (
              <blockquote key={i} className={styles.blockquote}>
                {renderInlineFormatting(para.slice(2))}
              </blockquote>
            );
          }
          return <p key={i}>{renderInlineFormatting(para)}</p>;
        })}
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
