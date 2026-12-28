import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import styles from './page.module.css';
import { BLOG_SLUGS, isValidBlogSlug } from '@/lib/blog';
import { routing } from '@/i18n/routing';
import { pageMetadata, localePath } from '@/lib/seo';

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
 * 可访问的 slug 集合来自 `@/lib/blog`（从 messages/en.json 的 blog.posts 键推导），
 * 与 sitemap 共用同一份清单 —— 新增文章只需改语言包，不会出现
 * 页面有内容但 sitemap 漏收的情况。
 */

const SITE_URL = 'https://getyourchinesename.com';

/**
 * Blog 文章详情页 SEO metadata。
 *
 * 关键 SEO 修复:之前 blog 详情页没有 generateMetadata,会继承首页的
 * title 和 canonical,导致 Google 把 5 篇 blog 当作首页副本,可能不索引或降权。
 *
 * 现在为每篇文章生成:
 * - title: 文章标题(每篇不同)
 * - description: 文章 excerpt
 * - canonical: /{locale}/blog/{slug}(基于当前 locale)
 * - hreflang alternates: 11 语言 + x-default,让 Google 知道 blog 也有多语言版本
 * - openGraph (article type): 社交分享时显示文章标题/摘要/配图
 * - twitter card
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  if (!isValidBlogSlug(slug)) {
    return {};
  }

  type BlogPostMeta = {
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    category: string;
    image?: string;
    imageAlt?: string;
  };

  let post: BlogPostMeta | null = null;

  try {
    const t = await getTranslations({ locale, namespace: 'blog' });
    const rawData = t.raw(`posts.${slug}`);
    if (rawData && typeof rawData === 'object') {
      post = rawData as BlogPostMeta;
    }
  } catch {
    // 文章数据不可用,返回空 metadata(不阻塞渲染)
  }

  if (!post) return {};

  // canonical / hreflang 交给 pageMetadata 统一生成：
  // 旧实现拼的是 `${SITE_URL}/${locale}${route}`，英语版本因此写成
  // `/en/blog/...`，而 localePrefix: 'as-needed' 会把该 URL 302 到
  // `/blog/...` —— canonical 指向一个重定向地址，Google 会忽略这条信号。
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt,
    type: 'article',
    image: post.image,
    imageAlt: post.imageAlt,
    publishedTime: post.date,
  });
}

/**
 * 构建 BlogPosting JSON-LD,提升搜索结果富摘要展示概率。
 * 字段从 messages 读取,失败时返回 null(不阻塞渲染)。
 */
async function buildBlogPostingJsonLd(
  locale: string,
  slug: string
): Promise<string | null> {
  try {
    const t = await getTranslations({ locale, namespace: 'blog' });
    const rawData = t.raw(`posts.${slug}`);
    if (!rawData || typeof rawData !== 'object') return null;

    const post = rawData as {
      title: string;
      excerpt: string;
      date: string;
      category: string;
      image?: string;
    };

    // 英语版本不能带 /en 前缀（会被中间件 302 到无前缀地址）
    const url = `${SITE_URL}${localePath(locale, `/blog/${slug}`)}`;

    const blogPosting = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
      author: {
        '@type': 'Organization',
        name: 'ChineseName',
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: 'ChineseName',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/og-card.jpg`,
        },
      },
      datePublished: post.date,
      dateModified: post.date,
      articleSection: post.category,
      inLanguage: locale,
      ...(post.image
        ? { image: post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}` }
        : {}),
    };

    // 转义 </script> 等危险字符,防止 XSS
    return JSON.stringify(blogPosting).replace(/</g, '\\u003c');
  } catch {
    return null;
  }
}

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

/**
 * 11 语种 × 全部文章 slug 在构建期预渲染。
 *
 * slug 清单来自 @/lib/blog 的 BLOG_SLUGS（唯一事实来源，与 sitemap 共用），
 * 新增文章只改 messages/en.json，路由/sitemap/预渲染三处同时生效。
 * 不写这个函数时这一页一直是 ƒ (Dynamic)，每次访问都要在 Worker 里跑 SSR。
 */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    BLOG_SLUGS.map((slug) => ({ locale, slug }))
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isValidBlogSlug(slug)) {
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
  const paragraphs = String(post.content).split(/\n\n+/).filter((p) => p.trim().length > 0);

  // Paper & Ink：按 `## ` 小节把正文切成若干块，渲染成暖纸 / 暖白交替的通栏带。
  // 第一个 `## ` 之前的导语留在文章头部所在的暖纸带。
  const introBlocks: string[] = [];
  const sections: string[][] = [];
  for (const para of paragraphs) {
    if (para.startsWith('## ')) {
      sections.push([para]);
    } else if (sections.length === 0) {
      introBlocks.push(para);
    } else {
      sections[sections.length - 1].push(para);
    }
  }
  // 与最后一个内容带相反，保持纸 / 白交替
  const ctaBandClass = sections.length % 2 === 0 ? 'band-white' : 'band-paper';

  // 构建 BlogPosting JSON-LD(失败时返回 null,不阻塞渲染)
  const blogPostingJsonLd = await buildBlogPostingJsonLd(locale, slug);

  // 渲染单个正文块（导语 / 各小节共用）
  const renderBlock = (para: string, i: number) => {
    // 图片标记: ![alt text](image_url)
    if (para.startsWith('![')) {
      const match = para.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (match) {
        const [, alt, src] = match;
        return (
          <figure key={i} className={styles.contentFigure}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className={styles.contentImage}
            />
            {alt && (
              <figcaption className={styles.contentCaption}>
                {alt}
              </figcaption>
            )}
          </figure>
        );
      }
    }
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
  };

  return (
    <>
      {blogPostingJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: blogPostingJsonLd }}
        />
      )}
    <article className={styles.article}>
      {/* Band 1 · 暖纸：返回链接 + 标题 + Hero 图 + 导语 */}
      <section className="band band-paper">
        <div className={styles.inner}>
      {/* 返回链接 */}
      <Link
        href={localePath(locale, '/blog')}
        style={{
          display: 'inline-block',
          marginBottom: '32px',
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          fontSize: 'var(--text-label)',
          lineHeight: 'var(--leading-label)',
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
            fontSize: 'var(--text-label)',
            lineHeight: 'var(--leading-label)',
            color: 'var(--text-secondary)',
            marginBottom: '16px',
          }}
        >
          <span
            style={{
              color: 'var(--text-secondary)',
              fontWeight: 'var(--weight-strong)',
              lineHeight: 'var(--leading-eyebrow)',
              textTransform: 'uppercase',
              letterSpacing: 'var(--tracking-eyebrow)',
              fontSize: 'var(--text-eyebrow)',
            }}
          >
            {post.category}
          </span>
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
        <h1
          style={{
            fontSize: 'var(--text-h1)',
            lineHeight: 'var(--leading-h1)',
            letterSpacing: 'var(--tracking-h1)',
            margin: '0 0 16px',
          }}
        >
          {post.title}
        </h1>
        <p className={styles.excerpt}>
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

          {/* 导语留在暖纸带 */}
          {introBlocks.length > 0 && (
            <div className={styles.content}>
              {introBlocks.map((para, i) => renderBlock(para, i))}
            </div>
          )}
        </div>
      </section>

      {/* 正文各小节：暖白 → 暖纸 → 暖白 … 交替 */}
      {sections.map((blocks, si) => (
        <section
          key={si}
          className={`band ${si % 2 === 0 ? 'band-white' : 'band-paper'}`}
        >
          <div className={styles.inner}>
            <div className={styles.content}>
              {blocks.map((para, i) => renderBlock(para, i))}
            </div>
          </div>
        </section>
      ))}

      {/* 底部 CTA：与最后一个内容带相反的表面，保持纸 / 白交替 */}
      <section className={`band ${ctaBandClass}`}>
        <div className={styles.inner}>
          <div
            style={{
              padding: '28px',
              borderRadius: 'var(--radius-md)',
              background: ctaBandClass === 'band-white' ? 'transparent' : 'var(--surface-color)',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
              textAlign: 'center',
              border: '1px solid var(--border-color)',
            }}
          >
        <h2 style={{ marginBottom: '8px', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)' }}>
          {t('cta.title')}
        </h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-body)',
            lineHeight: 'var(--leading-body)',
            marginBottom: '20px',
          }}
        >
          {t('cta.description')}
        </p>
        <Link
          href={`${localePath(locale, '/generate')}?new=true`}
          style={{
            display: 'inline-block',
            padding: '12px 28px',
            borderRadius: 'var(--radius-md)',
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
    </article>
    </>
  );
}
