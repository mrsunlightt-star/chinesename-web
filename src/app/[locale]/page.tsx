import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Button } from '../../components/ui/Button';
import styles from './page.module.css';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('home');
  const tCommon = await getTranslations('common');

  // Requesting Google Font directly in the page for the calligraphy style
  // Using Zhi Mang Xing for display text
  return (
    <>
      {/* JSON-LD 结构化数据 (SoftwareApplication) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "ChineseName",
            "operatingSystem": "All",
            "applicationCategory": "EducationalApplication",
            "offers": {
              "@type": "Offer",
              "price": "0.00",
              "priceCurrency": "USD"
            },
            "description": t('hero.subtitle'),
            "featureList": "Authentic Chinese name generation, Calligraphy templates, Yin-Yang & Five Elements report, Interactive Stroke Guide, Customizable Seals & Wallpapers."
          }).replace(/</g, '\\u003c')
        }}
      />
      
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className="animate-fade-in">{t('hero.title')}</h1>
              <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                {t('hero.subtitle')}
              </p>
              <p className={styles.heroTagline + ' animate-fade-in'} style={{ animationDelay: '0.15s' }}>
                {t('hero.tagline')}
              </p>
              <div className={styles.ctaGroup + ' animate-fade-in'} style={{ animationDelay: '0.2s' }}>
                <Link href={`/${locale}/generate?new=true`}>
                  <Button size="lg">{t('hero.cta')}</Button>
                </Link>
                <Link href={`/${locale}/about`}>
                  <Button variant="outline" size="lg">{tCommon('learnMore')}</Button>
                </Link>
              </div>
            </div>
            
            <div className={styles.heroVisual + ' animate-fade-in'} style={{ animationDelay: '0.3s' }}>
              <div className="glass-panel" style={{ padding: 'clamp(16px, 5vw, 48px)', textAlign: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 20, right: 20, opacity: 0.9 }}>
                  <div style={{
                    width: '32px',
                    height: '58px',
                    border: '2px solid var(--primary-color)',
                    borderRadius: '3px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <svg viewBox="0 0 40 80" width="22" height="46" fill="none" stroke="var(--primary-color)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      {/* 中 (Top Character in Seal Script) */}
                      <path d="M20 6v28" />
                      <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" />
                      
                      {/* 國 (Bottom Character in Seal Script) */}
                      {/* Outer Box */}
                      <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" />
                      {/* Inner Core */}
                      <path d="M14 49h12" />
                      <path d="M14 57h12" />
                      <path d="M20 46v22" />
                      <path d="M14 65h12" />
                    </svg>
                  </div>
                </div>
                <div
                  className="calligraphy-text"
                  style={{ fontSize: 'clamp(64px, 18vw, 120px)', color: 'var(--text-primary)', lineHeight: 1 }}
                >
                  名字
                </div>
                <div style={{ fontSize: 'clamp(16px, 4vw, 24px)', color: 'var(--text-secondary)', marginTop: '16px', letterSpacing: 'clamp(2px, 1.5vw, 8px)' }}>
                  míng zì
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
