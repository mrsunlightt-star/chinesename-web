import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getD1Database } from '@/lib/cloudflare';

/**
 * 站点 sitemap。
 *
 * - 静态路由(首页 / generate / pricing / about / privacy / terms): 每条 × 11 语言
 * - 动态路由(result/[nameId]): 从 D1 拉取已生成且公开的名字,每条 × 11 语言
 * - lastModified: 静态用构建时间,动态用 names.created_at
 * - 单文件 URL 上限保护(50,000),超过应拆分 sitemap index,本项目当前用不到
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = routing.locales;
  const baseUrl = 'https://getyourchinesename.com';
  const routes = ['', '/generate', '/pricing', '/about', '/blog', '/privacy', '/terms'];
  // 静态路由用当前构建时间,让爬虫认为内容是新鲜的
  const staticLastModified = new Date();
  // Blog 文章 slug 列表(与 [slug]/page.tsx 的 VALID_SLUGS 保持一致)
  const blogSlugs = [
    'choose-authentic-chinese-name',
    'chinese-name-format-explained',
    'gender-in-chinese-names',
    'homophone-pitfalls',
    'chinese-nicknames-culture',
  ];

  // 辅助函数：根据语言前缀规则生成完整 URL
  const getLocaleUrl = (locale: string, route: string) => {
    return locale === 'en' ? `${baseUrl}${route}` : `${baseUrl}/${locale}${route}`;
  };

  // —— 静态路由条目 ——
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    // Every locale variant of a route shares the same set of hreflang alternates.
    const languages: Record<string, string> = {
      'x-default': getLocaleUrl('en', route),
    };
    for (const locale of locales) {
      languages[locale] = getLocaleUrl(locale, route);
    }

    for (const locale of locales) {
      sitemapEntries.push({
        url: getLocaleUrl(locale, route),
        lastModified: staticLastModified,
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : route === '/generate' ? 0.9 : 0.8,
        alternates: { languages },
      });
    }
  }

  // —— Blog 文章路由 (/blog/[slug]) ——
  // 内容相对稳定,用构建时间作为 lastModified
  for (const slug of blogSlugs) {
    const route = `/blog/${slug}`;
    const languages: Record<string, string> = {
      'x-default': getLocaleUrl('en', route),
    };
    for (const locale of locales) {
      languages[locale] = getLocaleUrl(locale, route);
    }

    for (const locale of locales) {
      sitemapEntries.push({
        url: getLocaleUrl(locale, route),
        lastModified: staticLastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: { languages },
      });
    }
  }

  // —— 动态路由条目 (result/[nameId]) ——
  // 这些是项目最有 SEO 价值的长尾关键词落地页,必须被搜索引擎发现。
  // 上限保护: 11 语言 × N 名字 < 50000,即 N < ~4500,远大于当前数据量。
  const MAX_NAME_ENTRIES = 4000;
  type NameRow = { name_id: string; created_at: number };

  try {
    const db = await getD1Database();
    if (db) {
      // 按 created_at 倒序,优先收录最新生成的名字
      const result = await db
        .prepare(
          `SELECT name_id, created_at FROM names ORDER BY created_at DESC LIMIT ?`
        )
        .bind(MAX_NAME_ENTRIES)
        .all();

      const rows = (result?.results as NameRow[] | undefined) ?? [];

      for (const row of rows) {
        const route = `/result/${row.name_id}`;
        // 每条名字的 hreflang alternates:11 语言 + x-default
        const languages: Record<string, string> = {
          'x-default': getLocaleUrl('en', route),
        };
        for (const locale of locales) {
          languages[locale] = getLocaleUrl(locale, route);
        }

        // D1 中 created_at 是 unix 秒,转成毫秒
        const lastModified = new Date(row.created_at * 1000);

        for (const locale of locales) {
          sitemapEntries.push({
            url: getLocaleUrl(locale, route),
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.7,
            alternates: { languages },
          });
        }
      }
    }
  } catch {
    // D1 不可用时回退到仅静态路由,不阻塞 sitemap 生成
  }

  return sitemapEntries;
}

