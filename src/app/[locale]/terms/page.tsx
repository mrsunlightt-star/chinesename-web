"use client";
/* eslint-disable react/no-unescaped-entities */

import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { localePath } from '@/lib/seo';

export default function TermsPage() {
  const locale = useLocale();
  const t = useTranslations('common');

  return (
    <div className="container" style={{ padding: '0 24px', maxWidth: '720px' }}>
      <div style={{ padding: '60px 0 36px' }}>
        <Link href={localePath(locale, '') || '/'} style={{ fontSize: 'var(--text-label)', lineHeight: 'var(--leading-label)', color: 'var(--primary-color)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
          ← Back to Home
        </Link>
        <h1 style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--text-strong)', marginTop: '16px', marginBottom: '8px' }}>
          Terms of Service
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
          Last updated: June 12, 2026
        </p>
        {locale !== 'en' && (
          <p
            role="note"
            style={{
              marginTop: '12px',
              padding: '10px 14px',
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border-color)',
              fontSize: 'var(--text-small)',
              lineHeight: 'var(--leading-small)',
              color: 'var(--text-secondary)',
            }}
          >
            {t('legalEnglishNote')}
          </p>
        )}
      </div>

      {/* 每个 <section> 由 .legalProse 做成暖纸 / 暖白交替的通栏带 */}
      <div className="prose legalProse">
        
        <>
            <p>
              Welcome to <strong>ChineseName</strong>. These Terms of Service ("Terms") govern your access to and use of our name generation service, personalized seals, and high-resolution mobile wallpapers. By using our website, you agree to follow and be bound by these Terms.
            </p>

            <section>
              <h2>
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing ChineseName, you confirm that you have read, understood, and agreed to these Terms, including our Privacy Policy. If you do not agree, please cease using our platform immediately.
              </p>
            </section>

            <section>
              <h2>
                2. Licenses and Intellectual Property Rights
              </h2>
              <p>
                All generated names, analysis documents, downloadable mobile wallpapers, and SVG vector personal seal stamps are digital assets processed dynamically:
              </p>
              <ul>
                <li><strong>Personal License:</strong> When you unlock digital wallpapers and seals, you are granted a worldwide, non-exclusive, perpetual, royalty-free license to use, display, print, and share the assets for non-commercial personal usage.</li>
                <li><strong>Commercial License:</strong> You may use the generated names and vector stamps as logos or digital signatures for your business branding, but you may not resell, distribute, or sub-license the raw wallpaper/seal template files themselves.</li>
              </ul>
            </section>

            <section>
              <h2>
                3. Payments and Refund Policy
              </h2>
              <p>
                We charge one-time fees to unlock special cultural analysis features and high-resolution assets. Both plans below are <strong>one-time, non-recurring payments</strong> — we do not offer auto-renewing subscriptions:
              </p>
              <ul>
                <li><strong>24-Hour Day Pass ($1.99):</strong> Unlocks all premium features for 24 hours from the time of purchase.</li>
                <li><strong>30-Day Pass ($4.99):</strong> Unlocks all premium features for 30 days from the time of purchase. This is a one-time payment and will <strong>not</strong> auto-renew. To continue using premium features after expiration, a new pass must be purchased.</li>
                <li><strong>No-Refund Policy:</strong> Due to the digital nature of our assets (wallpapers and vector stamps are instantly generated and downloadable), all purchases are final. Once an asset is unlocked or downloaded, we do not issue refunds under standard circumstances.</li>
              </ul>
            </section>

            <section>
              <h2>
                4. Professional Disclaimer (Entertainment Purpose Only)
              </h2>
              <p>
                All analyses regarding Yin-Yang balance, the Five Elements (Wu Xing), the I Ching, and Eight Trigrams are generated dynamically based on traditional folk practices and algorithmic approximations. These interpretations are provided strictly for cultural research, self-exploration, and entertainment purposes. They do not constitute scientific, psychological, health, or financial advice.
              </p>
            </section>

            <section>
              <h2>
                5. Limitation of Liability
              </h2>
              <p>
                ChineseName and its operators shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use or inability to use the generated names, digital seals, or the interpretations provided on the platform.
              </p>
            </section>
          </>
        
      </div>
    </div>
  );
}
