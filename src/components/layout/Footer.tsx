"use client";

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import styles from './Footer.module.css';

export default function Footer() {
  const locale = useLocale();
  const t = useTranslations('common');
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        {/* Brand Block */}
        <div className={styles.brand}>
          <Link href={locale === 'en' ? '/' : `/${locale}`} className={styles.logo}>
            <div className={styles.logoIconBox}>
              <svg viewBox="0 0 40 80" width="12" height="24" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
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
          <p className={styles.description}>
            {t('footer.description')}
          </p>
        </div>

        {/* Links Columns */}
        <div className={styles.links}>
          {/* Column 1: Navigation */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>{t('footer.navigation')}</h4>
            <Link href={locale === 'en' ? '/' : `/${locale}`} className={styles.link}>{t('nav.home')}</Link>
            <Link href={locale === 'en' ? '/generate' : `/${locale}/generate`} className={styles.link}>{t('nav.generate')}</Link>
            <Link href={locale === 'en' ? '/pricing' : `/${locale}/pricing`} className={styles.link}>{t('nav.pricing')}</Link>
          </div>

          {/* Column 2: Legal & Safety */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>{t('footer.legal')}</h4>
            <Link href={locale === 'en' ? '/privacy' : `/${locale}/privacy`} className={styles.link}>{t('footer.privacy')}</Link>
            <Link href={locale === 'en' ? '/terms' : `/${locale}/terms`} className={styles.link}>{t('footer.terms')}</Link>
          </div>

          {/* Column 3: Contact */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>{t('footer.contact')}</h4>
            <a href="mailto:support@getyourchinesename.com" className={styles.link}>
              support@getyourchinesename.com
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomContainer}`}>
          <p className={styles.copyright}>
            {t('footer.copyright').replace('2026', currentYear.toString())}
          </p>
          <p className={styles.disclaimer}>
            {t('footer.disclaimer')}
          </p>
        </div>
      </div>
    </footer>
  );
}
