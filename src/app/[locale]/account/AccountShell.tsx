'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { SignInButton, useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/Button';

const TABS = [
  { key: 'favorites', path: '/account/favorites' },
  { key: 'subscription', path: '/account/subscription' },
  { key: 'profile', path: '/account/profile' },
] as const;

/**
 * 账户中心外壳:鉴权守卫 + 三 Tab 导航(我的收藏/我的订阅/我的账号)。
 * 未登录时整棵子树不渲染,统一展示登录引导卡片。
 */
export default function AccountShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations('account');
  const locale = useLocale();
  const pathname = usePathname() || '';
  const { isLoaded, isSignedIn } = useUser();

  const prefix = (path: string) => (locale === 'en' ? path : `/${locale}${path}`);

  if (!isLoaded) {
    return (
      <div className="container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <p style={{ color: 'var(--text-secondary)' }}>{t('loading')}</p>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="container" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary-color)',
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>
        <h1 style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--text-strong)', margin: 0 }}>{t('signInRequiredTitle')}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', margin: 0, maxWidth: '400px' }}>{t('signInRequiredHint')}</p>
        <SignInButton mode="modal">
          <Button size="lg">{t('signIn')}</Button>
        </SignInButton>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 24px 64px', maxWidth: '800px' }}>
      {/* Tab 导航:移动端横向可滚动,风格沿用站内透明+边框+轻阴影卡片语言 */}
      <nav aria-label={t('navLabel')} style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        paddingBottom: '4px',
        marginBottom: '32px',
      }}>
        {TABS.map(tab => {
          const active = pathname.endsWith(tab.path);
          return (
            <Link
              key={tab.key}
              href={prefix(tab.path)}
              aria-current={active ? 'page' : undefined}
              style={{
                flexShrink: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${active ? 'var(--primary-color)' : 'var(--border-color)'}`,
                background: 'transparent',
                color: active ? 'var(--primary-color)' : 'var(--text-secondary)',
                fontSize: 'var(--text-label)',
                lineHeight: 'var(--leading-label)',
                fontWeight: active ? 'var(--weight-strong)' : 'var(--weight-regular)',
                textDecoration: 'none',
                boxShadow: active ? '0 2px 6px rgba(211,47,47,0.08)' : '0 1px 2px rgba(0,0,0,0.03)',
                transition: 'color 0.15s ease, border-color 0.15s ease',
              }}
            >
              {t(`tabs.${tab.key}`)}
            </Link>
          );
        })}
      </nav>
      {children}
    </div>
  );
}
