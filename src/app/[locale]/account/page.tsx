import { redirect } from 'next/navigation';

// /account 默认落在「我的收藏」
export default async function AccountIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const basePath = locale === 'en' ? '/account' : `/${locale}/account`;
  redirect(`${basePath}/favorites`);
}
