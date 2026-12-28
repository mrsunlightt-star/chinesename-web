"use client";

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      console.error(error);
    }
  }, [error]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        style={{
          margin: 0,
          backgroundColor: 'var(--background-color, #FBF5E8)',
          fontFamily:
            "'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          color: 'var(--text-primary, #544B3B)',
        }}
      >
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div style={{ maxWidth: '520px', textAlign: 'center' }}>
            <span
              style={{
                display: 'block',
                fontSize: 'var(--text-eyebrow)',
                fontWeight: 'var(--weight-strong)',
                lineHeight: 'var(--leading-eyebrow)',
                letterSpacing: 'var(--tracking-eyebrow)',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
                marginBottom: '12px',
              }}
            >
              Unexpected Error
            </span>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif",
                fontSize: 'var(--text-h1)',
                fontWeight: 'var(--weight-serif)',
                color: 'var(--text-strong)',
                margin: '0 0 16px',
                lineHeight: 'var(--leading-h1)',
                letterSpacing: 'var(--tracking-h1)',
              }}
            >
              Something went wrong
            </h1>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: 'var(--text-body)',
                lineHeight: 'var(--leading-body)',
                margin: '0 0 32px',
              }}
            >
              An unexpected error occurred. Please reload the page to continue. If the
              problem persists, please try again later.
            </p>
            <button
              onClick={() => reset()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#D32F2F',
                color: 'var(--text-on-primary)',
                fontWeight: 'var(--weight-strong)',
                lineHeight: 'var(--leading-button)',
                padding: '14px 32px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                fontSize: 'var(--text-button)',
              }}
            >
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
