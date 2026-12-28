"use client";

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('common');

  useEffect(() => {
    // 生产环境仅上报服务端，开发环境打印到控制台便于调试
    if (process.env.NODE_ENV !== 'production') {
      console.error(error);
    }
  }, [error]);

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
          誤
        </span>
        <span className="section-eyebrow" style={{ textAlign: 'center' }}>
          Unexpected · 意外
        </span>
        <h1 className="editorial-title" style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', marginTop: '8px' }}>
          {t('error')}
        </h1>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-body)',
            lineHeight: 'var(--leading-body)',
            marginTop: '12px',
          }}
        >
          Something went wrong while rendering this page. Please try again — if the
          problem persists, return home to continue your journey.
        </p>
        <div className="stroke-divider" style={{ margin: '32px auto' }} />
        <button
          onClick={reset}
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
            border: 'none',
            cursor: 'pointer',
            transition: 'all var(--transition-fast)',
          }}
        >
          {t('tryAgain')}
        </button>
      </div>
    </div>
  );
}
