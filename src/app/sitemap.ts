import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = routing.locales;
  const baseUrl = 'https://getyourchinesename.com';
  const routes = ['', '/generate', '/pricing', '/about', '/privacy', '/terms'];
  const lastModified = new Date('2025-01-01');

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    // Every locale variant of a route shares the same set of hreflang alternates.
    const languages: Record<string, string> = {
      'x-default': `${baseUrl}/en${route}`,
    };
    for (const locale of locales) {
      languages[locale] = `${baseUrl}/${locale}${route}`;
    }

    for (const locale of locales) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified,
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : 0.8,
        alternates: { languages },
      });
    }
  }

  return sitemapEntries;
}
