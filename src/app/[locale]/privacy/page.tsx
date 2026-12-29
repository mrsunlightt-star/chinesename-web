"use client";

import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import ProtectedEmail, { EMAIL_LOCAL_SUPPORT, EMAIL_LOCAL_PRIVACY } from '@/components/ProtectedEmail';
import { localePath } from '@/lib/seo';

export default function PrivacyPage() {
  const locale = useLocale();
  const t = useTranslations('common');

  return (
    <div className="container" style={{ padding: '0 24px', maxWidth: '720px' }}>
      <div style={{ padding: '60px 0 36px' }}>
        <Link href={localePath(locale, '') || '/'} style={{ fontSize: 'var(--text-label)', lineHeight: 'var(--leading-label)', color: 'var(--primary-color)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
          ← Back to Home
        </Link>
        <h1 style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--text-strong)', marginTop: '16px', marginBottom: '8px' }}>
          Privacy Policy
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
              Welcome to <strong>ChineseName</strong>. We respect your privacy and are committed to protecting your personal data in accordance with the <strong>General Data Protection Regulation (GDPR)</strong> and the <strong>California Consumer Privacy Act (CCPA)</strong>. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
            </p>

            <section>
              <h2>
                1. Information We Collect
              </h2>
              <p>
                We only collect minimal data necessary to provide and improve our name-generation service:
              </p>
              <ul>
                <li><strong>User Inputs:</strong> Your gender, birth date, and zodiac sign (if provided) which are processed to customize name recommendations.</li>
                <li><strong>Account & Payment Data:</strong> If you upgrade to a Premium plan, transactions are processed securely via PayPal. We do NOT store or see your credit card credentials.</li>
                <li><strong>Technical Data:</strong> Your IP address, browser type, and operating system collected for security and traffic analytics.</li>
              </ul>
            </section>

            <section>
              <h2>
                1a. Public Name Pages
              </h2>
              <p>
                Every name you generate gets its own page so you can share it with friends and family. Those pages are <strong>public</strong>: anyone with the link can open them, and we list them in our sitemap so search engines may index them.
              </p>
              <p>
                A public name page shows only the generated Chinese name, its pinyin, and the cultural analysis. Your <strong>birth date is never published</strong> — it is stored separately and returned only to the signed-in owner of the record. Your email address, IP address and payment details are never included.
              </p>
              <p>
                Signed-in users can delete any name they own from its result page (&ldquo;Delete this name&rdquo;); deletion removes the public page, the stored birth date, and any favorites pointing at it. Deleting your account removes all of your name pages.
              </p>
            </section>

            <section>
              <h2>
                2. How We Use Your Information
              </h2>
              <p>
                We use your data solely to generate and analyze names, process payment transactions, maintain website security, and monitor server traffic. We will never sell or share your data with advertisers.
              </p>
            </section>

            <section>
              <h2>
                3. Third-Party Services
              </h2>
              <p>
                We rely on verified third parties to guarantee secure operations: PayPal (PCI-DSS compliant checkout), Clerk (authentication services), Cloudflare (edge hosting and data storage), and Google Fonts (typography assets). These platforms process technical details strictly under secure compliance guidelines.
              </p>
            </section>

            <section>
              <h2>
                4. Your Rights (GDPR & CCPA Compliance)
              </h2>
              <p>
                If you are a resident of the European Union or California, you are entitled to the following rights:
              </p>
              <ul>
                <li><strong>Right of Access & Portability:</strong> You can request a summary of the personal data we hold about you.</li>
                <li><strong>Right to Erasure (Right to be Forgotten):</strong> You have the right to request that we delete your personal information and transaction logs from our systems.</li>
                <li><strong>Right to Opt-Out:</strong> We do not sell user data, but you can opt out of any analytical tracking.</li>
              </ul>
              <p>
                To exercise any of these rights, please email us directly at <ProtectedEmail local={EMAIL_LOCAL_SUPPORT} buttonLabel="Click to reveal email" strong />. We respond to all requests within 30 days.
              </p>
            </section>

            <section>
              <h2>
                5. Contact Us
              </h2>
              <p>
                For any privacy queries, please write to us at: <ProtectedEmail local={EMAIL_LOCAL_PRIVACY} buttonLabel="Click to reveal email" strong />.
              </p>
            </section>
          </>
        
      </div>
    </div>
  );
}
