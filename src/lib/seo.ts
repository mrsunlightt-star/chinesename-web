import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';

/**
 * 站点 SEO metadata 的唯一入口。
 *
 * 为什么需要这个 helper：
 *
 * Next 的 metadata 是**按字段覆盖**，不是深合并（见 next/dist/lib/metadata/
 * resolve-metadata.js 的 mergeMetadata：每个 key 都整份替换）。也就是说子页面
 * 只给 `alternates` 的话，父级的 `openGraph`（含 og:url）、`twitter` 会原样留下——
 * 页面 canonical 指向自己、og:url 还指向语言首页。
 *
 * 之前的实现把 canonical/hreflang 写在 `[locale]/layout.tsx` 里，值又是「语言
 * 首页」，于是 pricing / generate / about / privacy / terms / blog 六个路由的
 * canonical 全部指向首页，11 个语种 × 6 个页面被搜索引擎当作首页副本。
 *
 * 现在每个路由调用一次 `pageMetadata()`，五件套（title / description /
 * alternates / openGraph / twitter）一起给全。
 */

export const SITE_URL = 'https://getyourchinesename.com';

/** next-intl `localePrefix: 'as-needed'`：默认语言不带前缀 */
export function localePath(locale: string, path = ''): string {
  return locale === routing.defaultLocale ? path : `/${locale}${path}`;
}

/** Open Graph 的 locale 字段要求 language_TERRITORY（下划线）写法 */
export const OG_LOCALES: Record<string, string> = {
  en: 'en_US',
  es: 'es_ES',
  'pt-BR': 'pt_BR',
  de: 'de_DE',
  fr: 'fr_FR',
  ru: 'ru_RU',
  ko: 'ko_KR',
  ja: 'ja_JP',
  lo: 'lo_LA',
  th: 'th_TH',
  ms: 'ms_MY',
};

/** 某条路径在全部语种下的 hreflang 映射（含 x-default，指向默认语言版本） */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {
    'x-default': `${SITE_URL}${localePath(routing.defaultLocale, path)}`,
  };
  for (const locale of routing.locales) {
    languages[locale] = `${SITE_URL}${localePath(locale, path)}`;
  }
  return languages;
}

export interface PageMetadataOptions {
  locale: string;
  /** 不带语言前缀的路径，如 '/pricing'；首页传 '' */
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  /** 相对或绝对 OG 图地址 */
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
}

export function pageMetadata(options: PageMetadataOptions): Metadata {
  const { locale, path, title, description, type = 'website' } = options;
  const image = options.image ?? '/images/og-card.jpg';
  const url = `${SITE_URL}${localePath(locale, path)}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'ChineseName',
      locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l] ?? l),
      type,
      ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: options.imageAlt ?? title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
