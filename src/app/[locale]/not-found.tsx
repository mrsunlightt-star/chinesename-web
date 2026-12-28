"use client";

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { localePath } from '@/lib/seo';

export default function NotFound() {
  const t = useTranslations('common');
  const locale = useLocale();

  return (
    <div
      className="container"
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
      }}
    >
      <div
        className="editorial-layout"
        style={{
          position: 'relative',
          textAlign: 'center',
          alignItems: 'center',
          maxWidth: '560px',
        }}
      >
        <span
          className="ghost-character"
          aria-hidden="true"
          style={{ right: '-40px', top: '-60px' }}
        >
          無
        </span>
        <span className="section-eyebrow" style={{ textAlign: 'center' }}>
          404 · Lost in Translation
        </span>
        <h1 className="editorial-title" style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', marginTop: '8px' }}>
          Page Not Found
        </h1>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-body)',
            lineHeight: 'var(--leading-body)',
            marginTop: '12px',
          }}
        >
          The page you are looking for has wandered off the brushstroke path. It may
          have been moved, renamed, or never existed.
        </p>
        <div className="stroke-divider" style={{ margin: '32px auto' }} />
        <Link
          href={localePath(locale, '') || '/'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--primary-color)',
            color: 'var(--text-on-primary)',
            fontSize: 'var(--text-button)',
            lineHeight: 'var(--leading-button)',
            letterSpacing: 'var(--tracking-button)',
            fontWeight: 'var(--weight-strong)',
            padding: '14px 32px',
            borderRadius: 'var(--radius-full)',
            textDecoration: 'none',
            transition: 'all var(--transition-fast)',
          }}
        >
          {t('nav.home')}
        </Link>
      </div>
    </div>
  );
}
