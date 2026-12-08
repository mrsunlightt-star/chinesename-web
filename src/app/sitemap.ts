import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getD1Database } from '@/lib/cloudflare';
import { BLOG_SLUGS } from '@/lib/blog';

/**
 * 站点 sitemap。
 *
 * - 静态路由(首页 / generate / pricing / about / blog / privacy / terms): 每条 × 11 语言
 * - 动态路由(result/[nameId]): 从 D1 拉取已生成且公开的名字,每条 × 11 语言
 * - lastModified: 静态用构建时间,动态用 names.created_at
 * - 单文件 URL 上限保护(50,000),超过应拆分 sitemap index,本项目当前用不到
 *
 * ── 为什么必须声明 revalidate ─────────────────────────────────────
 * 不声明时 Next 把 sitemap 当静态 metadata route：构建期执行一次就冻结
 * （.next/prerender-manifest.json 里 initialRevalidateSeconds: false）。
 * 而构建机上没有 D1 绑定，`getD1Database()` 返回 null，动态段永远为空——
 * 线上那份 sitemap 只有 143 条静态路由，新生成的名字一条都进不去。
 *
 * ISR 之后：首次请求生成一次，之后每小时重新生成（OpenNext 的 R2 增量
 * 缓存承接）。名字是长尾 SEO 的主要来源，一小时延迟可以接受。
 */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = routing.locales;
  const baseUrl = 'https://getyourchinesename.com';
  const routes = ['', '/generate', '/pricing', '/about', '/blog', '/privacy', '/terms'];
  // 静态路由用当前构建时间,让爬虫认为内容是新鲜的
  const staticLastModified = new Date();
  // Blog 文章 slug 列表来自 @/lib/blog（与路由共用同一份清单）
  const blogSlugs = BLOG_SLUGS;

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
  //
  // 上限 1500：11 语言 × 1500 = 16,500 条 URL，单文件远低于 5 万上限。
  // 之所以没取 4000：每条 <url> 约 150 字节，4000 时约 6.6MB，
  // 加上 hreflang 冗余后曾估算到 70MB 量级，Workers 响应会有风险。
  // 名字超过 1500 时再拆 sitemap index（generateSitemaps）。
  const MAX_NAME_ENTRIES = 1500;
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
        // D1 中 created_at 是 unix 秒,转成毫秒
        const lastModified = new Date(row.created_at * 1000);

        // 动态条目**不带** alternates：结果页 <head> 已经输出完整 hreflang，
        // sitemap 只负责「发现 URL」。每条带 12 个 xhtml:link 会让文件膨胀
        // 十几倍（4000 名字时约 70MB），对 Workers 响应是风险。
        for (const locale of locales) {
          sitemapEntries.push({
            url: getLocaleUrl(locale, route),
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.6,
          });
        }
      }
    }
  } catch {
    // D1 不可用时回退到仅静态路由,不阻塞 sitemap 生成
  }

  return sitemapEntries;
}

