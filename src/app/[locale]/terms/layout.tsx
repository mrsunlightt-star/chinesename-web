import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';

/** terms/page.tsx 是 client component，metadata 只能在这里补。 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);

  return pageMetadata({
    locale,
    path: '/terms',
    title: 'Terms of Service',
    description:
      'The terms that govern your use of ChineseName, including membership passes, payments, and acceptable use.',
  });
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
