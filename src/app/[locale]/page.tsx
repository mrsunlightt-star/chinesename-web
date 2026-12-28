import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '../../components/ui/Button';
import { localePath, pageMetadata } from '../../lib/seo';
import styles from './page.module.css';

/*
 * 首页也需要自己的 alternates：根 layout 已经不写 canonical 了（写了会被所有
 * 子页面继承成「首页是正本」）。这里给的是「首页是首页的正本」。
 *
 * 必须先 setRequestLocale：generateMetadata 里的 getTranslations 不设 locale
 * 会退回读 headers()，整棵树从 ● SSG 变 ƒ Dynamic —— Cloudflare 免费版
 * 10ms CPU 预算下会直接 1102。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'home' });
  const meta = await getTranslations({ locale, namespace: 'common' });

  return {
    ...pageMetadata({
      locale,
      path: '',
      title: `${meta('siteName')} — ${t('hero.title')}`,
      description: t('hero.subtitle'),
    }),
    // 首页标题不需要站点名后缀（否则变成 "ChineseName — … | ChineseName"）
    title: { absolute: `${meta('siteName')} — ${t('hero.title')}` },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('home');
  const tCommon = await getTranslations('common');

  const siteUrl = 'https://getyourchinesename.com';

  // Requesting Google Font directly in the page for the calligraphy style
  // Using Zhi Mang Xing for display text
  return (
    <>
      {/* JSON-LD 结构化数据:三种 schema 一起注入,提升富摘要 + 品牌知识面板概率 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "ChineseName",
              "operatingSystem": "All",
              "applicationCategory": "EducationalApplication",
              // 英语站不带 /en 前缀，JSON-LD 的 url 也不能写成 /en（会指向 302）
              "url": `${siteUrl}${localePath(locale, '')}`,
              "offers": {
                "@type": "Offer",
                "price": "0.00",
                "priceCurrency": "USD"
              },
              "description": t('hero.subtitle'),
              "featureList": "Authentic Chinese name generation, Calligraphy templates, Yin-Yang & Five Elements report, Interactive Stroke Guide, Customizable Seals & Wallpapers."
            },
            {
              // WebSite schema: 有助于 Google 在搜索结果展示 sitelinks search box
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "ChineseName",
              "url": siteUrl,
              "description": t('hero.subtitle'),
              "inLanguage": locale,
              "publisher": {
                "@type": "Organization",
                "name": "ChineseName"
              }
            },
            {
              // Organization schema: 有助于 Google 品牌知识面板
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "ChineseName",
              "url": siteUrl,
              "logo": `${siteUrl}/images/og-card.jpg`,
              "description": t('hero.subtitle'),
              "sameAs": [
                // 后续若有官方社交账号,在此补充
              ]
            }
          ]).replace(/</g, '\\u003c')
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
              <div className={styles.ctaGroup + ' animate-fade-in'} style={{ animationDelay: '0.2s' }}>
                <Link href={`${localePath(locale, '/generate')}?new=true`}>
                  <Button size="lg">{t('hero.cta')}</Button>
                </Link>
                <Link href={localePath(locale, '/about')}>
                  <Button size="lg">{tCommon('learnMore')}</Button>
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
                  style={{
                    fontSize: 'var(--text-name-hero)',
                    color: 'var(--text-strong)',
                    lineHeight: 'var(--leading-name)',
                    letterSpacing: 'var(--tracking-name)',
                  }}
                >
                  名字
                </div>
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--text-pinyin)',
                  fontWeight: 'var(--weight-regular)',
                  lineHeight: 'var(--leading-pinyin)',
                  color: 'var(--text-secondary)',
                  marginTop: '16px',
                  letterSpacing: 'var(--tracking-pinyin)',
                }}>
                  míng zì
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 完整故宫/长城画面：保持 2048×972 比例，避免二次缩放造成接缝。
          图在 CSS 里，浏览器要等 CSS 解析完才发现它 —— 实测 LCP 卡在这张图上
          （3236ms，下载完成 2946ms）。加 preload 让它和 CSS 并行。
          media 必须与 CSS 一致：这张图在 ≤992px 是 display:none（移动端紧凑布局），
          只在 ≥993px 才算 1440 档的可见元素；窄屏 preload 全量是无意义的下载。 */}
      <link
        rel="preload"
        as="image"
        href="/images/hero/forbidden-city-great-wall-band-1440.webp"
        media="(min-width: 993px)"
      />
      <section className={styles.landscapeBand} aria-hidden="true" />
    </>
  );
}
