import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '../../components/ui/Button';
import { localePath, pageMetadata } from '../../lib/seo';
import { PRICING, formatUsd } from '../../lib/pricing';
import { HOME_EXAMPLES, type HomeExampleScenario } from '../../data/home-examples';
import HeroExampleCard, { type HeroExampleCardItem } from './HeroExampleCard';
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

const BAIMIAO_1280 = '/ritual/baimiao/baimiao-register-1280.webp';
const BAIMIAO_2048 = '/ritual/baimiao/baimiao-register.webp';

type MeaningMap = Record<string, { meaning?: string } | undefined>;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'home' });
  const tGen = await getTranslations({ locale, namespace: 'generator' });
  const tPricing = await getTranslations({ locale, namespace: 'pricing' });
  const tAll = await getTranslations({ locale });

  const siteUrl = 'https://getyourchinesename.com';
  const genHref = (from: string) =>
    `${localePath(locale, '/generate')}?new=true&from=${encodeURIComponent(from)}`;
  const pricingHref = `${localePath(locale, '/pricing')}?from=home-pricing`;
  const termsHref = localePath(locale, '/terms');

  // 示例名字的逐字释义走站内已有译文，与结果页同源
  const surnamesTr = (tAll.raw('surnames') ?? {}) as MeaningMap;
  const givenNamesTr = (tAll.raw('givenNames') ?? {}) as MeaningMap;
  const scenarioLabels: Record<HomeExampleScenario, string> = {
    business: t('examples.scenarios.business'),
    baby: t('examples.scenarios.baby'),
    art: t('examples.scenarios.art'),
    student: t('examples.scenarios.student'),
  };
  const allExamples: HeroExampleCardItem[] = HOME_EXAMPLES.map((ex) => ({
    key: ex.key,
    sourceName: ex.sourceName,
    scenarioLabel: scenarioLabels[ex.scenario],
    fullName: ex.fullName,
    pinyin: ex.pinyin,
    chars: [
      {
        ...ex.surname,
        meaning: surnamesTr[ex.surname.character]?.meaning || ex.surname.meaning,
      },
      ...ex.givenName.map((c) => ({
        ...c,
        meaning: givenNamesTr[c.character]?.meaning || c.meaning,
      })),
    ],
  }));
  const heroExamples = allExamples.slice(0, 3);

  const steps = [
    { key: 'open', title: tGen('act.open'), body: t('steps.report') },
    { key: 'choose', title: tGen('act.choose'), body: t('steps.ponder') },
    { key: 'write', title: tGen('act.write'), body: t('steps.write') },
  ];

  const features = [
    { key: 'calligraphy', title: t('features.calligraphy.title'), description: t('features.calligraphy.description') },
    { key: 'meaning', title: t('features.meaning.title'), description: t('features.meaning.description') },
    { key: 'pinyin', title: t('features.pinyin.title'), description: t('features.pinyin.description') },
    { key: 'share', title: t('features.share.title'), description: t('features.share.description') },
  ];

  const freeFeatures = tPricing.raw('free.features') as string[];
  const premiumFeatures = tPricing.raw('dayPass.features') as string[];
  const premiumAllFeatures = tPricing.raw('premium.features') as string[];
  const compareRows = [
    { label: t('compare.rows.generations'), free: freeFeatures[0], premium: premiumAllFeatures[0] },
    { label: t('compare.rows.meanings'), free: freeFeatures[1], premium: freeFeatures[1] },
    { label: t('compare.rows.pinyin'), free: freeFeatures[2], premium: freeFeatures[2] },
    { label: t('compare.rows.calligraphy'), free: freeFeatures[3], premium: freeFeatures[3] },
    { label: t('compare.rows.advanced'), free: null, premium: premiumFeatures[1] },
    { label: t('compare.rows.analysis'), free: null, premium: premiumFeatures[2] },
    {
      label: t('compare.rows.downloads'),
      free: null,
      premium: `${premiumFeatures[3]} · ${premiumFeatures[4]} · ${premiumFeatures[5]}`,
    },
    { label: t('compare.rows.surname'), free: null, premium: premiumFeatures[6] },
  ];

  const passes = [
    {
      key: 'free',
      name: tPricing('free.name'),
      price: formatUsd(0, locale),
      period: tPricing('free.period'),
      cta: tPricing('free.cta'),
      href: genHref('home-pricing'),
      accent: false,
    },
    {
      key: 'day',
      name: tPricing('dayPass.name'),
      price: formatUsd(PRICING.day_pass.amountCents, locale),
      period: tPricing('dayPass.period'),
      cta: tPricing('dayPass.cta'),
      href: pricingHref,
      accent: true,
    },
    {
      key: 'monthly',
      name: tPricing('premium.name'),
      price: formatUsd(PRICING.monthly_premium.amountCents, locale),
      period: tPricing('premium.period'),
      cta: tPricing('premium.cta'),
      href: pricingHref,
      accent: false,
    },
  ];

  const faqItems = tPricing.raw('faq.items') as Array<{ question: string; answer: string }>;

  return (
    <>
      {/* JSON-LD 结构化数据：三组基础 schema + FAQPage（文案与定价页 FAQ 同源） */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'ChineseName',
              operatingSystem: 'All',
              applicationCategory: 'EducationalApplication',
              url: `${siteUrl}${localePath(locale, '')}`,
              offers: {
                '@type': 'Offer',
                price: '0.00',
                priceCurrency: 'USD',
              },
              description: t('hero.subtitle'),
              featureList:
                'Chinese name generation, Calligraphy display, Five Elements name notes (a cultural reading), Interactive Stroke Guide, Customizable Seals & Wallpapers.',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'ChineseName',
              url: siteUrl,
              description: t('hero.subtitle'),
              inLanguage: locale,
              publisher: { '@type': 'Organization', name: 'ChineseName' },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ChineseName',
              url: siteUrl,
              logo: `${siteUrl}/images/og-card.jpg`,
              description: t('hero.subtitle'),
              sameAs: [],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqItems.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            },
          ]).replace(/</g, '\\u003c'),
        }}
      />

      {/* 首屏 LCP 候选：白描静帧，按断点取 1280 / 2048 两档，不预载视频 */}
      <link rel="preload" as="image" href={BAIMIAO_1280} media="(max-width: 768px)" />
      <link rel="preload" as="image" href={BAIMIAO_2048} media="(min-width: 769px)" />

      {/* ---------- 1 · Hero：白描书房 + 题字 + 真实示例 ---------- */}
      <section className={styles.hero}>
        <div className={styles.heroBackdrop}>
          <picture>
            <source media="(max-width: 768px)" srcSet={BAIMIAO_1280} />
            <img
              src={BAIMIAO_2048}
              alt={t('hero.imageAlt')}
              width={2048}
              height={1152}
              fetchPriority="high"
              decoding="async"
              draggable={false}
            />
          </picture>
        </div>

        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <h1>{t('hero.title')}</h1>
            <p className={styles.heroSubtitle}>{t('hero.subtitle')}</p>
            <div className={styles.ctaGroup}>
              <Link href={genHref('home-hero')}>
                <Button size="lg">{t('hero.cta')}</Button>
              </Link>
              <a href="#examples" className={styles.secondaryCta}>
                {t('hero.secondaryCta')}
              </a>
            </div>
          </div>

          <div className={styles.heroCardWrap}>
            <HeroExampleCard
              examples={heroExamples}
              label={t('hero.exampleLabel')}
              pauseLabel={t('hero.pauseExamples')}
              playLabel={t('hero.playExamples')}
            />
          </div>
        </div>
      </section>

      {/* ---------- 2 · 三步流程 ---------- */}
      <section className={`band band-paper ${styles.stepsSection}`} id="how-it-works">
        <div className={`container ${styles.sectionInner}`}>
          <header className={styles.sectionHead}>
            <h2>{t('steps.title')}</h2>
          </header>
          <ol className={styles.steps}>
            {steps.map((step, i) => (
              <li key={step.key} className={styles.step}>
                <span className={styles.stepMark} aria-hidden="true">
                  <span className={styles.stepIndex}>{String(i + 1).padStart(2, '0')}</span>
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 3 · 示例名字墙 ---------- */}
      <section className={`band band-white ${styles.examplesSection}`} id="examples">
        <div className={`container ${styles.sectionInner}`}>
          <header className={styles.sectionHead}>
            <h2>{t('examples.title')}</h2>
            <p>{t('examples.subtitle')}</p>
          </header>
          <ul className={styles.exampleWall}>
            {allExamples.map((ex) => (
              <li key={ex.key} className={styles.exampleCard}>
                <div className={styles.exampleCardTop}>
                  <span className={styles.exampleScenario}>{ex.scenarioLabel}</span>
                  <span className={styles.exampleSeal} lang="zh" aria-hidden="true">印</span>
                </div>
                <p className={styles.exampleSource}>
                  <span>{ex.sourceName}</span>
                  <span aria-hidden="true">→</span>
                </p>
                <p className={styles.exampleName} lang="zh">{ex.fullName}</p>
                <p className={styles.examplePinyin}>{ex.pinyin}</p>
                <ul className={styles.exampleGlosses}>
                  {ex.chars.map((c, i) => (
                    <li key={`${ex.key}-${c.character}-${i}`}>
                      <span className={styles.exampleChar} lang="zh">{c.character}</span>
                      <span className={styles.exampleCharPinyin}>{c.pinyin}</span>
                      <span className={styles.exampleMeaning}>{c.meaning}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className={styles.examplesCta}>
            <Link href={genHref('home-examples')}>
              <Button size="lg">{t('examples.cta')}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 4 · 为什么可信（features；无真实数字，stats 不渲染） ---------- */}
      <section className={`band band-paper ${styles.featuresSection}`} id="features">
        <div className={`container ${styles.sectionInner}`}>
          <header className={styles.sectionHead}>
            <h2>{t('features.title')}</h2>
          </header>
          <ul className={styles.featuresGrid}>
            {features.map((f, i) => (
              <li key={f.key} className={styles.featureItem}>
                <span className={styles.featureIndex} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 5 · 免费 / 会员对比 + 定价预览 ---------- */}
      <section className={`band band-white ${styles.compareSection}`} id="pricing">
        <div className={`container ${styles.sectionInner}`}>
          <header className={styles.sectionHead}>
            <h2>{t('compare.title')}</h2>
            <p>{t('compare.subtitle')}</p>
          </header>

          <div className={styles.compareTable} role="table" aria-label={t('compare.title')}>
            <div className={`${styles.compareRow} ${styles.compareHeadRow}`} role="row">
              <span role="columnheader" className={styles.compareFeatureLabel}>
                {t('compare.featureLabel')}
              </span>
              <span role="columnheader" className={styles.compareFreeHead}>{tPricing('free.name')}</span>
              <span role="columnheader" className={styles.comparePremiumHead}>{t('compare.premiumLabel')}</span>
            </div>
            {compareRows.map((row) => (
              <div key={row.label} className={styles.compareRow} role="row">
                <span role="rowheader" className={styles.compareFeatureLabel}>{row.label}</span>
                <span role="cell" className={styles.compareFreeCell} data-label={tPricing('free.name')}>
                  {row.free ?? <span className={styles.compareDash} aria-label={t('compare.notIncluded')}>—</span>}
                </span>
                <span role="cell" className={styles.comparePremiumCell} data-label={t('compare.premiumLabel')}>
                  {row.premium}
                </span>
              </div>
            ))}
          </div>
          <p className={styles.compareNote}>{t('compare.passNote')}</p>

          <ul className={styles.passGrid}>
            {passes.map((pass) => (
              <li key={pass.key} className={`${styles.passCard} ${pass.accent ? styles.passCardAccent : ''}`}>
                <h3>{pass.name}</h3>
                <p className={styles.passPrice}>
                  <span>{pass.price}</span>
                  <span className={styles.passPeriod}>/ {pass.period}</span>
                </p>
                <Link href={pass.href} className={styles.passCta}>
                  {pass.cta}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.trustLine}>
            <span>{t('compare.trustPaypal')}</span>
            <span aria-hidden="true">·</span>
            <span>{tPricing('preview.oneTimePayment').replace(/^\*\s*/, '')}</span>
            <span aria-hidden="true">·</span>
            <Link href={termsHref}>{t('compare.terms')}</Link>
          </div>
        </div>
      </section>

      {/* ---------- 6 · FAQ（与定价页共用 pricing.faq.items） ---------- */}
      <section className={`band band-paper ${styles.faqSection}`} id="faq">
        <div className={`container ${styles.sectionInner} ${styles.faqInner}`}>
          <header className={styles.sectionHead}>
            <h2>{t('faq.title')}</h2>
          </header>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.question} className={styles.faqItem} open={i === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          <div className={styles.faqCta}>
            <Link href={genHref('home-faq')}>
              <Button size="lg">{t('hero.cta')}</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
