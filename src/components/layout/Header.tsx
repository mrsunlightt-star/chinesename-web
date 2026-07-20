"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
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

export default function Header() {
  const t = useTranslations('common');
  const locale = useLocale();
  const loginText = loginLabels[locale] || loginLabels.en;
  const { isSignedIn, isLoaded } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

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
                <UserButton />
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
        </nav>
      )}
    </header>
  );
}

