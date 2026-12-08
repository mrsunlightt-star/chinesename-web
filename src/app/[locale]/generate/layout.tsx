import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';

/** generate/page.tsx 是 client component，metadata 只能在这里补。 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'generator' });

  return pageMetadata({
    locale,
    path: '/generate',
    title: t('title'),
    description: t('subtitle'),
  });
}

export default function GenerateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
