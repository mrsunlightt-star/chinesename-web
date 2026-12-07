import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';

/**
 * privacy/page.tsx 是 client component（正文用 useLocale 切语言，
 * 目前只有英文合规文本），metadata 只能在这里补。
 *
 * 标题/描述直接写英文：正文本身也只有英文版，给 11 个语种编不同标题
 * 会与页面实际内容不符（hreflang 仍按 11 语种生成，指向同一份内容）。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);

  return pageMetadata({
    locale,
    path: '/privacy',
    title: 'Privacy Policy',
    description:
      'How ChineseName collects, uses, and protects your data — including what is stored for generated names and how to have it removed.',
  });
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
