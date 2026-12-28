import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });

  return pageMetadata({
    locale,
    path: '/about',
    title: t('title'),
    description: t('subtitle'),
  });
}

/**
 * About 页原本是同步 Server Component + `useTranslations`。
 *
 * `useTranslations` 在服务端渲染时要从请求头 x-next-intl-locale 里取 locale，
 * 一碰 headers 就 opt-in 动态渲染 —— 即使 layout 已经 generateStaticParams，
 * 这一页仍然被标成 ƒ (Dynamic)，全站 11 个语种里它一个 HTML 都预渲染不出来。
 * 改成 getTranslations({ locale }) 后 locale 由构建期传参决定，
 * 页面变成 ● (SSG)，与 blog / pricing 等页面一致。
 *
 * Paper & Ink 改版：阅读面统一走全局 .reading（Open Sans 19px / 1.75 / 64ch）
 * 与 .reading-accent（Poppins Light Italic），结构类样式收进 page.module.css，
 * 不再逐段写内联 fontFamily / fontSize / lineHeight。
 */
export default async function AboutPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });
  const tResult = await getTranslations({ locale, namespace: 'result' });

  // Helper to dynamically match subheadings localized values
  const isSubheading = (paragraph: string, sectionKey: string) => {
    try {
      const subheadingsObj = t.raw(`sections.${sectionKey}.subheadings`);
      if (subheadingsObj && typeof subheadingsObj === 'object') {
        return Object.values(subheadingsObj).some(
          (val) => typeof val === 'string' && val.trim() === paragraph.trim()
        );
      }
    } catch (e) {
      // Fallback
    }
    return false;
  };

  return (
    <article className={styles.page}>
      {/* Band 1 · 暖纸：Hero + Chapter 1 Tradition */}
      <section className="band band-paper">
        <div className={styles.bandInner}>
      {/* Editorial hero — left aligned, no centering */}
      <header className={`editorial-header ${styles.header}`}>
        <span className="ghost-character" aria-hidden="true">名</span>
        <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>
          {t('sections.tradition.metaTag')}
        </span>
        <h1 className="editorial-title" style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', margin: '16px 0' }}>{t('title')}</h1>
        <p className={styles.headerSubtitle}>{t('subtitle')}</p>
      </header>

      {/* Tradition */}
      <section className={styles.section}>
        <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>道</span>
        <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>
          {t('sections.tradition.chapter')}
        </span>
        <h2 className={`editorial-title ${styles.sectionTitle}`}>{t('sections.tradition.title')}</h2>
        <p className={`reading-accent ${styles.sectionLead}`}>
          {t('sections.tradition.italic')}
        </p>
        {t('sections.tradition.content').split('\n\n').map((paragraph, index) => (
          <p key={index} className={`reading ${styles.sectionBody}`}>
            {paragraph}
          </p>
        ))}
      </section>

        </div>
      </section>

      {/* Band 2 · 暖白：Chapter 2 Name Structure */}
      <section className="band band-white">
        <div className={styles.bandInner}>
      {/* Name Structure */}
      <section className={styles.section}>
        <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>名</span>
        <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>
          {t('sections.structure.chapter')}
        </span>
        <h2 className={`editorial-title ${styles.sectionTitle}`}>{t('sections.structure.title')}</h2>
        <p className={`reading-accent ${styles.sectionLead}`}>
          {t('sections.structure.italic')}
        </p>
        {t('sections.structure.content').split('\n\n').map((paragraph, index) => {
          if (isSubheading(paragraph, 'structure')) {
            return (
              <h3 key={index} className={`editorial-title ${styles.subheading}`}>
                {paragraph}
              </h3>
            );
          }
          return (
            <p key={index} className={`reading ${styles.sectionBody}`}>
              {paragraph}
            </p>
          );
        })}

        <div className={styles.cardGridMid}>
          <div className="editorial-grid-row" style={{ padding: '24px', alignItems: 'center' }}>
            <div className="editorial-character-box">姓</div>
            <div>
              <div className={styles.nameCardLabel}>
                {t('sections.structure.familyName')}
              </div>
              <div className={styles.nameCardDesc}>
                {t('sections.structure.familyNameDesc')}
              </div>
            </div>
          </div>
          <div className="editorial-grid-row" style={{ padding: '24px', alignItems: 'center' }}>
            <div className="editorial-character-box" style={{ color: 'var(--primary-color)' }}>名</div>
            <div>
              <div className={styles.nameCardLabel}>
                {t('sections.structure.givenName')}
              </div>
              <div className={styles.nameCardDesc}>
                {t('sections.structure.givenNameDesc')}
              </div>
            </div>
          </div>
        </div>
      </section>

        </div>
      </section>

      {/* Band 3 · 暖纸：Chapter 3 Surname Origin */}
      <section className="band band-paper">
        <div className={styles.bandInner}>
      {/* Surname Origin */}
      <section className={styles.section}>
        <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>姓</span>
        <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>
          {t('sections.surnameOrigin.chapter')}
        </span>
        <h2 className={`editorial-title ${styles.sectionTitle}`}>{t('sections.surnameOrigin.title')}</h2>
        <p className={`reading-accent ${styles.sectionLead}`}>
          {t('sections.surnameOrigin.italic')}
        </p>
        {t('sections.surnameOrigin.content').split('\n\n').map((paragraph, index) => {
          if (isSubheading(paragraph, 'surnameOrigin')) {
            return (
              <h3 key={index} className={`editorial-title ${styles.subheading}`}>
                {paragraph}
              </h3>
            );
          }
          return (
            <p key={index} className={`reading ${styles.sectionBody}`}>
              {paragraph}
            </p>
          );
        })}

        <div className={styles.cardGridWide}>
          <div className="editorial-frame" style={{ padding: '32px' }}>
            <h3 className={`editorial-title ${styles.cardTitle}`}>
              {t('sections.surnameOrigin.xingTitle')}
            </h3>
            <p className={styles.cardDesc}>
              {t('sections.surnameOrigin.xingDesc')}
            </p>
          </div>
          <div className="editorial-frame" style={{ padding: '32px', borderColor: 'var(--primary-color)' }}>
            <h3 className={`editorial-title ${styles.cardTitle}`} style={{ color: 'var(--primary-color)' }}>
              {t('sections.surnameOrigin.shiTitle')}
            </h3>
            <p className={styles.cardDesc}>
              {t('sections.surnameOrigin.shiDesc')}
            </p>
          </div>
        </div>
      </section>

        </div>
      </section>

      {/* Band 4 · 暖白：Chapter 4 Yin-Yang Origin */}
      <section className="band band-white">
        <div className={styles.bandInner}>
      {/* Yin-Yang Origin */}
      <section className={styles.section}>
        <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>陰</span>
        <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>
          {t('sections.yinyangOrigin.chapter')}
        </span>
        <h2 className={`editorial-title ${styles.sectionTitle}`}>{t('sections.yinyangOrigin.title')}</h2>
        <p className={`reading-accent ${styles.sectionLead}`}>
          {t('sections.yinyangOrigin.italic')}
        </p>
        {t('sections.yinyangOrigin.content').split('\n\n').map((paragraph, index) => {
          if (isSubheading(paragraph, 'yinyangOrigin')) {
            return (
              <h3 key={index} className={`editorial-title ${styles.subheading}`}>
                {paragraph}
              </h3>
            );
          }
          return (
            <p key={index} className={`reading ${styles.sectionBody}`}>
              {paragraph}
            </p>
          );
        })}

        <div className={styles.yinYangRow}>
          <svg width="120" height="120" viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
            {/* 传统的黑白配色太极图案 */}
            <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#111111" strokeWidth="3"/>
            <path d="M 50,2 A 24,24 0 0,0 50,50 A 24,24 0 0,1 50,98 A 48,48 0 0,0 50,2" fill="#111111"/>
            <circle cx="50" cy="26" r="6" fill="#FFFFFF" />
            <circle cx="50" cy="74" r="6" fill="#111111" />
          </svg>
          <div className={styles.yinYangText}>
            <h3 className={`editorial-title ${styles.cardTitle}`}>
              {t('sections.yinyangOrigin.universeTitle')}
            </h3>
            <p className={styles.cardDesc}>
              {t('sections.yinyangOrigin.universeDesc')}
            </p>
          </div>
        </div>
      </section>

        </div>
      </section>

      {/* Band 5 · 暖纸：Chapter 5 Five Elements */}
      <section className="band band-paper">
        <div className={styles.bandInner}>
      {/* Five Elements */}
      <section className={styles.section}>
        <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>元</span>
        <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>
          {t('sections.fiveElements.chapter')}
        </span>
        <h2 className={`editorial-title ${styles.sectionTitle}`}>{t('sections.fiveElements.title')}</h2>
        <p className={`reading-accent ${styles.sectionLead}`}>
          {t('sections.fiveElements.italic')}
        </p>
        {t('sections.fiveElements.content').split('\n\n').map((paragraph, index) => {
          if (isSubheading(paragraph, 'fiveElements')) {
            return (
              <h3 key={index} className={`editorial-title ${styles.subheading}`}>
                {paragraph}
              </h3>
            );
          }
          return (
            <p key={index} className={`reading ${styles.sectionBody}`}>
              {paragraph}
            </p>
          );
        })}

        <div className={styles.elementRow}>
          {[
            { key: 'wood', zh: '木' },
            { key: 'fire', zh: '火' },
            { key: 'earth', zh: '土' },
            { key: 'metal', zh: '金' },
            { key: 'water', zh: '水' },
          ].map(el => (
            <div key={el.key} className={styles.elementItem}>
              <div
                className={`editorial-character-box ${styles.elementBox}`}
                style={{ borderColor: `var(--element-${el.key})`, color: `var(--element-${el.key})` }}
              >
                {el.zh}
              </div>
              <span className="editorial-meta-tag" style={{ border: 'none', background: 'transparent' }}>
                {tResult(`elements.${el.key}`)}
              </span>
            </div>
          ))}
        </div>
      </section>

        </div>
      </section>

      {/* Band 6 · 暖白：Chapter 6 Naming Association Methods */}
      <section className="band band-white">
        <div className={styles.bandInner}>
      {/* Naming Association Methods */}
      <section className={styles.section}>
        <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>法</span>
        <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>
          {t('sections.namingAssociation.chapter')}
        </span>
        <h2 className={`editorial-title ${styles.sectionTitle}`}>{t('sections.namingAssociation.title')}</h2>
        <p className={`reading-accent ${styles.sectionLead}`}>
          {t('sections.namingAssociation.italic')}
        </p>
        {t('sections.namingAssociation.content').split('\n\n').map((paragraph, index) => {
          if (isSubheading(paragraph, 'namingAssociation')) {
            return (
              <h3 key={index} className={`editorial-title ${styles.subheading}`}>
                {paragraph}
              </h3>
            );
          }
          return (
            <p key={index} className={`reading ${styles.sectionBody}`}>
              {paragraph}
            </p>
          );
        })}

        <div className={styles.cardGridSmall}>
          <div className="editorial-frame" style={{ padding: '32px', background: 'var(--surface-elevated)' }}>
            <div style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
              </svg>
            </div>
            <h3 className={`editorial-title ${styles.cardTitleSm}`}>
              {t('sections.namingAssociation.strokeTitle')}
            </h3>
            <p className={styles.cardDescSm}>
              {t('sections.namingAssociation.strokeDesc')}
            </p>
          </div>
          <div className="editorial-frame" style={{ padding: '32px', background: 'var(--surface-elevated)' }}>
            <div style={{ marginBottom: '16px', color: 'var(--element-wood)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20"/><path d="m17 12-5-5-5 5"/>
              </svg>
            </div>
            <h3 className={`editorial-title ${styles.cardTitleSm}`}>
              {t('sections.namingAssociation.radicalTitle')}
            </h3>
            <p className={styles.cardDescSm}>
              {t('sections.namingAssociation.radicalDesc')}
            </p>
          </div>
          <div className="editorial-frame" style={{ padding: '32px', background: 'var(--surface-elevated)' }}>
            <div style={{ marginBottom: '16px', color: 'var(--secondary-color)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
              </svg>
            </div>
            <h3 className={`editorial-title ${styles.cardTitleSm}`}>
              {t('sections.namingAssociation.toneTitle')}
            </h3>
            <p className={styles.cardDescSm}>
              {t('sections.namingAssociation.toneDesc')}
            </p>
          </div>
        </div>
      </section>
        </div>
      </section>
    </article>
  );
}
