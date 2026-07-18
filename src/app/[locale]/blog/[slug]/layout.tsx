import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

/**
 * Blog 文章详情页的 server-side metadata。
 *
 * 从 messages.blog.posts.{slug} 读取 title/description,生成 SEO meta。
 * 由于文章内容从 i18n 加载,每个语言版本都有独立的 metadata 和 hreflang。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'blog' });

  let title: string;
  let description: string;

  try {
    // slug 含连字符,必须用 t.raw() 整体读取
    const postData = t.raw(`posts.${slug}`) as
      | { title?: string; excerpt?: string }
      | undefined;
    if (postData && postData.title && postData.excerpt) {
      title = postData.title;
      description = postData.excerpt;
    } else {
      title = t('title');
      description = t('subtitle');
    }
  } catch {
    // slug 不存在时回退到 Blog 首页 metadata
    title = t('title');
    description = t('subtitle');
  }

  const siteUrl = 'https://getyourchinesename.com';
  const route = `/blog/${slug}`;

  // hreflang alternates
  const locales = ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko', 'ja', 'lo', 'th', 'ms'];
  const languages: Record<string, string> = {
    'x-default': `${siteUrl}/en${route}`,
  };
  for (const l of locales) {
    languages[l] = `${siteUrl}/${l}${route}`;
  }

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${siteUrl}/${locale}${route}`,
      images: [{ url: '/images/og-card.jpg', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `${siteUrl}/${locale}${route}`,
      languages,
    },
  };
}

export default async function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
