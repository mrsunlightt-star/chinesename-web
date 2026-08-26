"use client";

import { useCallback } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { GeneratedName } from '../lib/name-generator';
import styles from './ChapterEnd.module.css';

interface ChapterEndProps {
  data: GeneratedName;
}

export function ChapterEnd({ data }: ChapterEndProps) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations('result');

  const goPricing = useCallback(() => {
    router.push(locale === 'en' ? '/pricing' : `/${locale}/pricing`);
  }, [locale, router]);

  return (
    <section className={styles.shell} aria-label={t('chapterEnd.cta')}>
      <div className={styles.card}>
        <span className={styles.watermark} aria-hidden="true">续</span>

        <div className={styles.content}>
          <p className={styles.label}>{t('chapterEnd.label')}</p>
          <p className={styles.opening}>{t('chapterEnd.opening', { name: data.fullName })}</p>

          <div className={styles.divider} aria-hidden="true">
            <span className={styles.line} />
            <span className={styles.diamond}>◆</span>
            <span className={styles.line} />
          </div>

          <p className={styles.hook}>{t('chapterEnd.hook')}</p>
          <button
            className={styles.cta}
            onClick={goPricing}
            type="button"
          >
            <span>{t('chapterEnd.cta')}</span>
            <span className={styles.ctaArrow} aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}