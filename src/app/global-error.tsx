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
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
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
                fontSize: 'var(--text-xs)',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#D32F2F',
                marginBottom: '12px',
              }}
            >
              Unexpected Error
            </span>
            <h1
              style={{
                fontFamily: "'Ma Shan Zheng', serif",
                fontSize: 'var(--text-4xl)',
                color: '#D32F2F',
                margin: '0 0 16px',
                lineHeight: 1.2,
              }}
            >
              Something went wrong
            </h1>
            <p
              style={{
                color: '#757575',
                fontSize: 'var(--text-lg)',
                lineHeight: 1.7,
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
                color: '#ffffff',
                fontWeight: 600,
                padding: '14px 32px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                fontSize: 'var(--text-base)',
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
