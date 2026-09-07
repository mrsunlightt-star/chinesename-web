"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { SignInButton, SignUpButton, useUser, useClerk } from '@clerk/nextjs';
import styles from './Header.module.css';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { Button } from '../ui/Button';

// 本地化登录按钮文字映射表
const loginLabels: Record<string, string> = {
  en: "Log In",
  de: "Einloggen",
  fr: "Connexion",
  es: "Iniciar sesión",
  "pt-BR": "Entrar",
  ko: "로그인",
  ru: "Войти",
  ja: "ログイン",
  lo: "ເຂົ້າສູ່ລະບົບ",
  th: "เข้าสู่ระบบ",
  ms: "Log Masuk"
};

// 头像下拉菜单项:图标 + 文案 key(渲染 SVG 时统一 stroke currentColor)
const ACCOUNT_MENU_ITEMS = [
  { path: '/account/favorites', labelKey: 'tabs.favorites', icon: 'heart' },
  { path: '/account/subscription', labelKey: 'tabs.subscription', icon: 'star' },
  { path: '/account/profile', labelKey: 'tabs.profile', icon: 'user' },
] as const;

function MenuIcon({ name }: { name: 'heart' | 'star' | 'user' }) {
  const common = {
    width: 16, height: 16, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor', strokeWidth: 2,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  };
  if (name === 'heart') {
    return (
      <svg {...common}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    );
  }
  if (name === 'star') {
    return (
      <svg {...common}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

export default function Header() {
  const t = useTranslations('common');
  const tAccount = useTranslations('account');
  const locale = useLocale();
  const loginText = loginLabels[locale] || loginLabels.en;
  const { user, isSignedIn, isLoaded } = useUser();
  const { signOut } = useClerk();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  // en 为默认 locale 不带前缀,其余语言带 /{locale} 前缀
  const localePath = (path: string) => (locale === 'en' ? path : `/${locale}${path}`);

  const accountMenuLinks = ACCOUNT_MENU_ITEMS.map(item => ({
    ...item,
    href: localePath(item.path),
    label: tAccount(item.labelKey),
  }));

  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link href={locale === 'en' ? '/' : `/${locale}`} className={styles.logo} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            width: '18px',
            height: '32px',
            border: '1.5px solid var(--primary-color)',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '8px',
            flexShrink: 0
          }}>
            <svg viewBox="0 0 40 80" width="12" height="24" fill="none" stroke="var(--primary-color)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
              {/* 中 */}
              <path d="M20 6v28" />
              <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" />

              {/* 國 */}
              <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" />
              <path d="M14 49h12" />
              <path d="M14 57h12" />
              <path d="M20 46v22" />
              <path d="M14 65h12" />
            </svg>
          </div>
          <span className={styles.logoText}>ChineseName</span>
        </Link>

        <nav className={styles.nav}>
          <Link href={locale === 'en' ? '/' : `/${locale}`} className={styles.navLink}>{t('nav.home')}</Link>
          <Link href={locale === 'en' ? '/generate' : `/${locale}/generate`} className={styles.navLink}>{t('nav.generate')}</Link>
          <Link href={locale === 'en' ? '/about' : `/${locale}/about`} className={styles.navLink}>{t('nav.about')}</Link>
          <Link href={locale === 'en' ? '/blog' : `/${locale}/blog`} className={styles.navLink}>{t('nav.blog')}</Link>
          <Link href={locale === 'en' ? '/pricing' : `/${locale}/pricing`} className={styles.navLink}>{t('nav.pricing')}</Link>
        </nav>

        <div className={styles.actions} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <LanguageSwitcher />

          {isLoaded && (
            <>
              {!isSignedIn ? (
                <>
                  <SignInButton mode="modal">
                    <Button size="sm" variant="ghost">{loginText}</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button size="sm">{t('getStarted')}</Button>
                  </SignUpButton>
                </>
              ) : (
                /* 自定义头像菜单:账户中心三个入口 + 退出登录 */
                <div style={{ position: 'relative' }}>
                  <button
                    onClick={() => setAccountOpen(v => !v)}
                    aria-label={tAccount('menuLabel')}
                    aria-expanded={accountOpen}
                    aria-haspopup="menu"
                    style={{
                      width: '36px',
                      height: '36px',
                      padding: 0,
                      borderRadius: '50%',
                      border: '1.5px solid var(--border-color)',
                      background: 'var(--surface-color)',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={user?.imageUrl}
                      alt=""
                      width={34}
                      height={34}
                      style={{ display: 'block', borderRadius: '50%' }}
                    />
                  </button>

                  {accountOpen && (
                    <>
                      {/* 点击外部关闭:透明遮罩层 */}
                      <div
                        style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                        onClick={() => setAccountOpen(false)}
                        aria-hidden="true"
                      />
                      <div
                        role="menu"
                        style={{
                          position: 'absolute',
                          top: 'calc(100% + 10px)',
                          right: 0,
                          zIndex: 50,
                          minWidth: '200px',
                          background: 'var(--surface-color)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-md)',
                          boxShadow: 'var(--shadow-md)',
                          padding: '8px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                        }}
                      >
                        {accountMenuLinks.map(link => (
                          <Link
                            key={link.path}
                            href={link.href}
                            role="menuitem"
                            onClick={() => setAccountOpen(false)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '10px 14px',
                              borderRadius: 'var(--radius-sm)',
                              color: 'var(--text-primary)',
                              fontSize: '0.95rem',
                              textDecoration: 'none',
                            }}
                          >
                            <span style={{ color: 'var(--primary-color)', display: 'flex' }}>
                              <MenuIcon name={link.icon} />
                            </span>
                            {link.label}
                          </Link>
                        ))}
                        <div style={{ height: '1px', background: 'var(--border-color)', margin: '6px 0' }} />
                        <button
                          role="menuitem"
                          onClick={() => {
                            setAccountOpen(false);
                            signOut();
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 14px',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--text-secondary)',
                            fontSize: '0.95rem',
                            cursor: 'pointer',
                            textAlign: 'left',
                            width: '100%',
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'flex' }}>
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                            <polyline points="16 17 21 12 16 7"></polyline>
                            <line x1="21" y1="12" x2="9" y2="12"></line>
                          </svg>
                          {tAccount('signOut')}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </>
          )}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className={styles.mobileNav}>
          <Link href={locale === 'en' ? '/' : `/${locale}`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>{t('nav.home')}</Link>
          <Link href={locale === 'en' ? '/generate' : `/${locale}/generate`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>{t('nav.generate')}</Link>
          <Link href={locale === 'en' ? '/about' : `/${locale}/about`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>{t('nav.about')}</Link>
          <Link href={locale === 'en' ? '/blog' : `/${locale}/blog`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>{t('nav.blog')}</Link>
          <Link href={locale === 'en' ? '/pricing' : `/${locale}/pricing`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>{t('nav.pricing')}</Link>

          {/* 已登录:账户中心入口 + 退出 */}
          {isLoaded && isSignedIn && (
            <>
              <div style={{ height: '1px', background: 'var(--border-color)', margin: '8px 0' }} />
              {accountMenuLinks.map(link => (
                <Link
                  key={link.path}
                  href={link.href}
                  className={styles.mobileNavLink}
                  onClick={() => setMenuOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <span style={{ color: 'var(--primary-color)', display: 'flex' }}>
                    <MenuIcon name={link.icon} />
                  </span>
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  signOut();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                {tAccount('signOut')}
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
