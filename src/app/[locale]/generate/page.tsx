/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { localePath } from '@/lib/seo';
import { useAuthoritativePremium } from '@/lib/use-authoritative-premium';
import { FreeGenerateForm, PremiumGenerateForm } from './GenerateForms';
import CouncilScene from './CouncilScene';
import RitualOpening, { type IntroPhase } from './RitualOpening';
import styles from './page.module.css';

function GenerateFormSkeleton({ label }: { label: string }) {
  return (
    <div
      className={styles.formSkeleton}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
    >
      <div className={styles.skeletonLabel} />
      <div className={styles.skeletonInput} />
      <div className={styles.skeletonLabel} style={{ width: '22%' }} />
      <div className={styles.skeletonChips}>
        <div className={styles.skeletonChip} />
        <div className={styles.skeletonChip} />
        <div className={styles.skeletonChip} />
      </div>
      <div className={styles.skeletonLabel} style={{ width: '26%' }} />
      <div className={styles.skeletonChips}>
        <div className={styles.skeletonChip} />
        <div className={styles.skeletonChip} />
        <div className={styles.skeletonChip} />
        <div className={styles.skeletonChip} />
      </div>
    </div>
  );
}

export default function GeneratePage() {
  const t = useTranslations('generator');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const metadataPremium = user?.publicMetadata?.isPremium === true;
  const metadataUntil = user?.publicMetadata?.premiumUntil as number | undefined;
  const { serverPremium, serverChecked } = useAuthoritativePremium({
    isLoaded,
    userId: user?.id,
    metadataPremium,
    metadataUntil,
  });

  // 若已生成过名字且未点击重置，自动重定向到上次的名字结果页
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.location.search.includes('new=true')) {
        sessionStorage.removeItem('latestNameId');
        return;
      }
      const latestNameId = sessionStorage.getItem('latestNameId');
      if (latestNameId) {
        const hasData = sessionStorage.getItem(`name_${latestNameId}`);
        if (hasData) {
          const targetPath = localePath(locale, `/result/${latestNameId}`);
          router.replace(targetPath);
        }
      }
    }
  }, [router, locale]);

  const [isDev, setIsDev] = useState(false);
  const [devIsPremium, setDevIsPremium] = useState(true);
  // 两段式流程：
  // 点 start → 书展开、飞出一张展开平铺书页（表单居中）→ 提交后表单回书
  // → 阵图疾转、飞出一连串书页 → 一张微卷书页落定 → 点击跳转到名字结果页
  const [phase, setPhase] = useState<IntroPhase>('idle');
  const timersRef = useRef<number[]>([]);
  const resultTargetRef = useRef<string | null>(null);
  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleStart = () => {
    if (phase !== 'idle') return;
    if (prefersReduced()) {
      setPhase('form');
      return;
    }
    setPhase('book');
    timersRef.current.push(window.setTimeout(() => setPhase('form'), 1500));
  };

  const handleSubmitted = (target: string) => {
    resultTargetRef.current = target;
    if (prefersReduced()) {
      setPhase('scroll');
      return;
    }
    setPhase('returning');
    timersRef.current.push(
      window.setTimeout(() => setPhase('summon'), 850),
      window.setTimeout(() => setPhase('scroll'), 3550)
    );
  };

  const handleScrollReveal = () => {
    if (phase !== 'scroll') return;
    const target = resultTargetRef.current;
    if (target) router.push(target);
  };

  // 表单书页落定后聚焦名字输入框
  useEffect(() => {
    if (phase !== 'form') return;
    const id = window.setTimeout(() => {
      document.getElementById('generate-name')?.focus({ preventScroll: true });
    }, prefersReduced() ? 0 : 260);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);
  // 默认先隐藏表单：会员身份确认前不能错误展示免费/会员任意一套
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [membershipReady, setMembershipReady] = useState(false);

  useEffect(() => {
    const dev = window.location.hostname === 'localhost' ||
                window.location.hostname === '127.0.0.1';
    setIsDev(dev);

    if (dev) {
      setIsPremiumUser(devIsPremium);
      setMembershipReady(true);
      if (devIsPremium) {
        localStorage.removeItem('last_gen_date');
      }
      return;
    }

    if (!isLoaded) {
      setMembershipReady(false);
      return;
    }

    if (!user) {
      setIsPremiumUser(false);
      setMembershipReady(true);
      return;
    }

    const premiumUntil = user.publicMetadata?.premiumUntil as number | undefined;
    const nowSec = Math.floor(Date.now() / 1000);
    const metadataActive =
      user.publicMetadata?.isPremium === true &&
      (!premiumUntil || nowSec < premiumUntil);

    if (metadataActive) {
      setIsPremiumUser(true);
      setMembershipReady(true);
      return;
    }

    // metadata 未显示有效会员时，必须等 D1 权威状态回来再决定展示哪套表单，
    // 否则“D1 已是会员但 Clerk 缓存落后”的用户会先闪一下免费表单。
    if (!serverChecked) {
      setMembershipReady(false);
      return;
    }

    setIsPremiumUser(serverPremium);
    setMembershipReady(true);
  }, [devIsPremium, isLoaded, user, serverPremium, serverChecked]);

  return (
    <div className={styles.stage} data-phase={phase}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.runes} aria-hidden="true" />

      <div className={styles.shell}>
        {/* Developer Testing Banner */}
        {isDev && (
          <div className={styles.devBanner}>
            <span className={styles.devBannerText}>
              🧪 测试工具栏 (Developer Mode): 模拟会员身份来测试高级定制起名
            </span>
            <button
              className={styles.devBannerBtn}
              onClick={() => {
                setDevIsPremium(prev => !prev);
              }}
            >
              {isPremiumUser ? '切换为普通用户 (Free)' : '切换为已付费会员 (Premium)'}
            </button>
          </div>
        )}

        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow} aria-hidden="true">✦</span>
            <h1 className={styles.title}>{t('title')}</h1>
            <p className={styles.subtitle}>{t('subtitle')}</p>
          </div>

          <CouncilScene
            phase={phase}
            bookHint={t('scene.bookHint')}
            startLabel={t('scene.start')}
            onStart={handleStart}
          />
        </section>

        {(phase === 'form' || phase === 'returning') && (
          <section
            className={styles.formSheetStage}
            data-returning={phase === 'returning' ? 'true' : undefined}
          >
            <div className={styles.formSheet}>
              <div className={`${styles.formSheetInner} ${styles.scrollBody}`}>
                <div className={styles.scrollOrnament} aria-hidden="true">
                  <svg viewBox="0 0 168 24" width="168" height="24" focusable="false">
                    <path d="M2 12H66M102 12H166" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                    <path d="M84 2.5L94.5 12L84 21.5L73.5 12Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="84" cy="12" r="3" fill="currentColor" opacity=".8" />
                    <circle cx="68.5" cy="12" r="1.6" fill="currentColor" opacity=".7" />
                    <circle cx="99.5" cy="12" r="1.6" fill="currentColor" opacity=".7" />
                  </svg>
                </div>

                {!membershipReady ? (
                  <GenerateFormSkeleton label={tCommon('loading')} />
                ) : isPremiumUser ? (
                  <PremiumGenerateForm onSubmitted={handleSubmitted} />
                ) : (
                  <FreeGenerateForm onSubmitted={handleSubmitted} />
                )}
              </div>
            </div>
          </section>
        )}
      </div>

      <RitualOpening
        phase={phase}
        scrollHint={t('ritual.reveal')}
        onScrollReveal={handleScrollReveal}
      />
    </div>
  );
}
