import type { Metadata } from 'next';
import { getD1Database } from '@/lib/cloudflare';
import { routing } from '@/i18n/routing';

/**
 * Result 页面的 server-side metadata。
 *
 * 由于 page.tsx 是 client component（含 hooks/canvas 操作），
 * 无法 export generateMetadata。这里用 layout.tsx (server component)
 * 在服务端从 D1 拉取名字数据,生成 SEO title/description/openGraph。
 *
 * layout 不会阻塞 children 渲染 — Next.js 会并行执行,
 * children (client component) 自己也会 fetch /api/names/[id] 获取数据。
 *
 * SEO 注意:
 * - canonical 必须基于当前 locale,否则 Google 会把所有语言版本都视作
 *   英文版的副本,削弱其他语言的排名。
 * - hreflang alternates 必须列出全部 11 语言 + x-default,让 Google
 *   为每个用户的语言偏好展示最合适的版本。
 * - Article JSON-LD 让搜索结果展示富摘要(标题/作者/发布时间)。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; nameId: string }>;
}): Promise<Metadata> {
  const { locale, nameId } = await params;

  let title = 'Your Chinese Name';
  let description = 'Discover the cultural meaning and beauty of a Chinese name.';
  let fullName: string | null = null;
  let pinyin: string | null = null;
  let englishName: string | null = null;
  let createdAt: number | null = null;
  /** 记录是否存在。不存在时必须让搜索引擎不要收录这个 URL（见下方 robots） */
  let recordExists = false;

  try {
    const db = await getD1Database();
    if (db) {
      const row = (await db
        .prepare(
          `SELECT chinese_name, pinyin, english_name, created_at FROM names WHERE name_id = ?`
        )
        .bind(nameId)
        .first()) as
        | {
            chinese_name: string;
            pinyin: string;
            english_name: string;
            created_at: number;
          }
        | null;

      if (row) {
        recordExists = true;
        fullName = row.chinese_name;
        pinyin = row.pinyin;
        englishName = row.english_name;
        createdAt = row.created_at;
        title = `${row.chinese_name} (${row.pinyin}) — Your Chinese Name`;
        description = `Discover the meaning, pronunciation, and cultural significance of the Chinese name ${row.chinese_name} (${row.pinyin}).`;
      }
    }
  } catch {
    // D1 不可用时回退到默认 metadata,不阻塞页面渲染
  }

  // ── soft 404 处理 ──────────────────────────────────────────────────
  // 结果页是客户端组件（含 canvas/hooks），无法在其中调用 notFound()，
  // 而页面自己的「名字不存在」UI 又是 200 流式响应 —— Google 会把这种
  // 「200 + 提示文字」判成 soft 404，长期污染索引质量。
  // 这里在 metadata 层显式声明 noindex：URL 不消失、用户仍能看到重新生成入口，
  // 但爬虫不会把它当有效页收录。（Next 对流式 notFound 也是同样处理）
  const isMissing = !recordExists;

  const siteUrl = 'https://getyourchinesename.com';
  const route = `/result/${nameId}`;

  // 完整 hreflang alternates: 11 语言 + x-default(指向英文版)
  const languages: Record<string, string> = {
    'x-default': `${siteUrl}${route}`,
  };
  for (const l of routing.locales) {
    languages[l] = l === 'en' ? `${siteUrl}${route}` : `${siteUrl}/${l}${route}`;
  }

  return {
    title,
    description,
    ...(isMissing
      ? {
          robots: { index: false, follow: false, nocache: true },
        }
      : {}),
    openGraph: {
      title,
      description,
      type: 'article',
      url: locale === 'en' ? `${siteUrl}${route}` : `${siteUrl}/${locale}${route}`,
      ...(fullName && pinyin
        ? {
            // 动态 OG 图: 基于名字实时生成,展示书法风格中文名 + 拼音
            // /api/og 内部在 D1 不可用或生成失败时会 302 重定向到静态 og-card.jpg
            images: [
              {
                url: `${siteUrl}/api/og?nameId=${nameId}`,
                width: 1200,
                height: 630,
                alt: `${fullName} (${pinyin})`,
              },
            ],
          }
        : {
            // D1 不可用时用静态兜底图
            images: [{ url: '/images/og-card.jpg', width: 1200, height: 630, alt: 'ChineseName' }],
          }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(fullName && pinyin
        ? {
            images: [`${siteUrl}/api/og?nameId=${nameId}`],
          }
        : {
            images: ['/images/og-card.jpg'],
          }),
    },
    alternates: {
      // 关键修复: canonical 基于当前 locale,如果是 en 则无前缀
      canonical: locale === 'en' ? `${siteUrl}${route}` : `${siteUrl}/${locale}${route}`,
      languages,
    },
    // 名字数据不变,可长缓存,但仍允许重新验证以更新 metadata
    other: {
      'og:updated_time': String(createdAt ?? Math.floor(Date.now() / 1000)),
    },
  };
}

/**
 * 注入 Article JSON-LD,提升搜索结果富摘要展示概率。
 *
 * 字段从 D1 拉取,失败时不输出 schema(不阻塞渲染)。
 */
async function buildArticleJsonLd(locale: string, nameId: string): Promise<string | null> {
  try {
    const db = await getD1Database();
    if (!db) return null;

    const row = (await db
      .prepare(
        `SELECT chinese_name, pinyin, english_name, created_at FROM names WHERE name_id = ?`
      )
      .bind(nameId)
      .first()) as
      | {
          chinese_name: string;
          pinyin: string;
          english_name: string;
          created_at: number;
        }
      | null;

    if (!row) return null;

    const siteUrl = 'https://getyourchinesename.com';
    const url = locale === 'en' ? `${siteUrl}/result/${nameId}` : `${siteUrl}/${locale}/result/${nameId}`;
    const publishDate = new Date(row.created_at * 1000).toISOString();

    const article = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${row.chinese_name} (${row.pinyin}) — Your Chinese Name`,
      description: `Discover the meaning, pronunciation, and cultural significance of the Chinese name ${row.chinese_name} (${row.pinyin}).`,
      url,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
      author: {
        '@type': 'Organization',
        name: 'ChineseName',
        url: siteUrl,
      },
      publisher: {
        '@type': 'Organization',
        name: 'ChineseName',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/og-card.jpg`,
        },
      },
      datePublished: publishDate,
      dateModified: publishDate,
      keywords: `${row.chinese_name}, ${row.pinyin}, Chinese name, ${row.english_name}, Chinese name meaning`,
      articleSection: 'Chinese Names',
      inLanguage: locale,
    };

    // 转义 </script> 等危险字符,防止 XSS
    return JSON.stringify(article).replace(/</g, '\\u003c');
  } catch {
    return null;
  }
}

export default async function ResultLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; nameId: string }>;
}) {
  const { locale, nameId } = await params;
  const articleJsonLd = await buildArticleJsonLd(locale, nameId);

  return (
    <>
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: articleJsonLd }}
        />
      )}
      {children}
    </>
  );
}
