import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { routing } from '@/i18n/routing';
import styles from './page.module.css';
import { BLOG_SLUGS, isValidBlogSlug } from '@/lib/blog';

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

  const route = `/blog/${slug}`;

  // 完整 hreflang alternates: 11 语言 + x-default(指向英文版)
  const languages: Record<string, string> = {
    'x-default': `${SITE_URL}/en${route}`,
  };
  for (const l of routing.locales) {
    languages[l] = `${SITE_URL}/${l}${route}`;
  }

  // OG 图: 有配图用文章配图,无配图用站点默认 OG 图
  const ogImage = post.image || '/images/og-card.jpg';
  const ogImageAlt = post.imageAlt || post.title;

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `${SITE_URL}/${locale}${route}`,
      publishedTime: post.date,
      authors: ['ChineseName'],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
    alternates: {
      // canonical 基于当前 locale,避免 Google 把所有语言版本当作英文版副本
      canonical: `${SITE_URL}/${locale}${route}`,
      languages,
    },
  };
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

    const url = `${SITE_URL}/${locale}/blog/${slug}`;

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
  const paragraphs = String(post.content).split(/\n\n+/);

  // 构建 BlogPosting JSON-LD(失败时返回 null,不阻塞渲染)
  const blogPostingJsonLd = await buildBlogPostingJsonLd(locale, slug);

  return (
    <>
      {blogPostingJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: blogPostingJsonLd }}
        />
      )}
    <article
      className="editorial-layout"
      style={{ maxWidth: '680px', margin: '0 auto', padding: '64px 20px' }}
    >
      {/* 返回链接 */}
      <Link
        href={`/${locale}/blog`}
        style={{
          display: 'inline-block',
          marginBottom: '32px',
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          fontSize: 'var(--text-sm)',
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
            fontSize: 'var(--text-sm)',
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
              fontSize: 'var(--text-xs)',
            }}
          >
            {post.category}
          </span>
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 4vw, var(--text-page-title))',
            margin: '0 0 16px',
            lineHeight: 'var(--heading-line-height)',
          }}
        >
          {post.title}
        </h1>
        <p
          style={{
            fontSize: 'var(--text-xl)',
            /* 导语与标题同一档灰度 —— 层级靠字号建立，正文才是浅一档 */
            color: 'var(--text-strong)',
            fontWeight: 400,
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
        })}
      </div>

      {/* 底部 CTA(与列表页风格一致: 透明背景 + 边框 + 轻阴影) */}
      <div
        style={{
          marginTop: '48px',
          padding: '28px',
          borderRadius: 'var(--radius-md)',
          background: 'transparent',
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
          textAlign: 'center',
          border: '1px solid var(--border-color)',
        }}
      >
        <h2 style={{ marginBottom: '8px', fontSize: 'var(--text-2xl)' }}>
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
            color: 'var(--text-on-primary)',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          {t('cta.button')}
        </Link>
      </div>
    </article>
    </>
  );
}
