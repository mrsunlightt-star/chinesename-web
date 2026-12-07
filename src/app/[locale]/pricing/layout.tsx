import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';

/**
 * pricing/page.tsx 是 client component（PayPal SDK、useUser 都在里面），
 * 无法 export generateMetadata，只能在路由段的 layout 里补。
 *
 * 不补的话会继承根 layout 的缺省值——根 layout 现在不写 alternates，
 * 结果就是这一页没有 canonical（比指向首页略好，但仍然不是正确答案）。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  // 不设 locale 时 getTranslations 退回 headers()，这一页会从 SSG 变 Dynamic
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'pricing' });

  return pageMetadata({
    locale,
    path: '/pricing',
    title: t('title'),
    description: t('subtitle'),
  });
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
