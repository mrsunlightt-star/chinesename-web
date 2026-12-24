/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { localePath } from '@/lib/seo';
import { useAuthoritativePremium } from '@/lib/use-authoritative-premium';
import { FreeGenerateForm, PremiumGenerateForm } from './GenerateForms';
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
    <div className="container">
      <div className={`${styles.pageWrapper} editorial-layout`}>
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

        <div className="editorial-header" style={{ textAlign: 'left', borderBottom: 'none', paddingBottom: '16px' }}>
          <span className="ghost-character" aria-hidden="true">筆</span>
          <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: '0.1em' }}>{t('eyebrow')}</span>
          <h1 className="editorial-title" style={{ fontSize: 'var(--text-page-title)', marginTop: '16px' }}>{t('title')}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', marginTop: '12px', lineHeight: 1.6 }}>{t('subtitle')}</p>
        </div>

        {!membershipReady ? (
          <GenerateFormSkeleton label={tCommon('loading')} />
        ) : isPremiumUser ? (
          <PremiumGenerateForm />
        ) : (
          <FreeGenerateForm />
        )}
      </div>
    </div>
  );
}
