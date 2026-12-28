/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { localePath } from '@/lib/seo';
import { useAuthoritativePremium } from '@/lib/use-authoritative-premium';
import type { GeneratedName } from '@/lib/name-generator';
import { FreeGenerateForm, PremiumGenerateForm } from './GenerateForms';
import { CATEGORY_CANDIDATES, type GenerateFormCallbacks } from './useGenerateForm';
import BaimiaoStage, {
  type CandidateFlash,
  type CeremonyPhase,
  type IntroState,
} from './BaimiaoStage';
import ResultStrip from './ResultStrip';
import styles from './page.module.css';

/** 已完整看过一次命名礼（localStorage，不依赖账号状态） */
const SEEN_KEY = 'baimiao_naming_full_seen_v1';
/** 从结果页按浏览器后退回来时，不再把用户弹回结果页 */
const BACK_FLAG = 'baimiao_back_to_form';

// 视频 8s 内的节拍边界（秒）
const ACT_OPEN_END = 2.2;
const VIDEO_FLIP_END = 4.5;
const VIDEO_INK_END = 6.5;
/** 表单字段依次飞入书页的总时长；动画结束后再启动人物场景 */
const FLIGHT_MS = 1250;

type GeneratedResult = { target: string; data: GeneratedName };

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

  // 若已生成过名字且未点击重置，自动重定向到上次的名字结果页。
  // 从命名礼的结果条点「查看完整释义」后按后退时用 BACK_FLAG 放行，回到表单而不是来回弹。
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.search.includes('new=true')) {
      sessionStorage.removeItem('latestNameId');
      sessionStorage.removeItem(BACK_FLAG);
      return;
    }
    if (sessionStorage.getItem(BACK_FLAG) === '1') {
      sessionStorage.removeItem(BACK_FLAG);
      return;
    }
    const latestNameId = sessionStorage.getItem('latestNameId');
    if (latestNameId) {
      const hasData = sessionStorage.getItem(`name_${latestNameId}`);
      if (hasData) {
        router.replace(localePath(locale, `/result/${latestNameId}`));
      }
    }
  }, [router, locale]);

  // ---------- 会员身份权威判定（保持原有逻辑） ----------
  const [isDev, setIsDev] = useState(false);
  const [devIsPremium, setDevIsPremium] = useState(true);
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

  // ---------- 白描命名礼状态机 ----------
  const [phase, setPhase] = useState<CeremonyPhase>('form');
  const [generated, setGenerated] = useState<GeneratedResult | null>(null);
  const [listening, setListening] = useState(false);
  const [candidate, setCandidate] = useState<CandidateFlash | null>(null);
  const [thinking, setThinking] = useState(false);
  const [runId, setRunId] = useState(0);

  // 环境能力：首次进入才播入场勾勒；省流量/降动效不加载视频
  const [envReady, setEnvReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [seenFull, setSeenFull] = useState(false);
  const [intro, setIntro] = useState<IntroState>('pending');
  const videoEnabled = envReady && !reducedMotion && !saveData;

  // 视频播放
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoTime, setVideoTime] = useState(0);
  const [videoRunning, setVideoRunning] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const pendingSeekRef = useRef(false);
  const skipTimerRef = useRef<number | null>(null);
  const flightTimerRef = useRef<number | null>(null);

  // 表单焦点
  const panelRef = useRef<HTMLDivElement>(null);
  const panelHeadingRef = useRef<HTMLHeadingElement>(null);
  const focusPanelOnNextFormRef = useRef(false);
  const candidateSeqRef = useRef(0);
  const stageRef = useRef<HTMLElement>(null);
  const prevPhaseRef = useRef<CeremonyPhase>('form');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncReduced = () => setReducedMotion(mq.matches);
    syncReduced();

    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const prefersSaveData = nav.connection?.saveData === true;
    setSaveData(prefersSaveData);

    let seen = false;
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === '1';
    } catch {
      // 隐私模式等 localStorage 不可用：按首次访问处理
    }
    setSeenFull(seen);
    // 入场墨线显现只在首次进入播放；prefers-reduced-motion 直接呈现
    setIntro(seen || mq.matches ? 'done' : 'play');
    setEnvReady(true);

    mq.addEventListener?.('change', syncReduced);
    return () => {
      mq.removeEventListener?.('change', syncReduced);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (skipTimerRef.current) window.clearTimeout(skipTimerRef.current);
      if (flightTimerRef.current) window.clearTimeout(flightTimerRef.current);
    };
  }, []);

  // 某些浏览器（尤其 iOS）对 muted 属性有兼容差异，挂载后直接写 DOM 属性兜底
  useEffect(() => {
    if (!videoEnabled) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
  }, [videoEnabled]);

  // 候选字 1.2s 后隐去（快速连选直接覆盖上一条）
  useEffect(() => {
    if (!candidate) return;
    const id = window.setTimeout(() => setCandidate(null), 1250);
    return () => window.clearTimeout(id);
  }, [candidate]);

  const markSeen = useCallback(() => {
    try {
      window.localStorage.setItem(SEEN_KEY, '1');
    } catch {
      // localStorage 不可用时忽略，不影响流程
    }
    setSeenFull(true);
  }, []);

  const resetVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    try {
      v.currentTime = 0;
    } catch {
      // 元数据尚未就绪时忽略
    }
  };

  // API 慢时，视频播完（或跳过/降级进入等待）超过 4s 显示低调的「先生斟酌中…」
  useEffect(() => {
    if (phase !== 'poised' || generated || !videoEnded) {
      setThinking(false);
      return;
    }
    const id = window.setTimeout(() => setThinking(true), 4000);
    return () => window.clearTimeout(id);
  }, [phase, generated, videoEnded]);

  // 视频播完（或已跳过、降级）且 API 已返回 → 立即落笔
  useEffect(() => {
    if (phase !== 'poised') return;
    if (!generated || !videoEnded) return;
    setPhase('writing');
  }, [phase, generated, videoEnded]);

  // 落笔时长：每字 0.75s + 字间 0.25s 提笔停顿（每字 1s 的节奏）
  useEffect(() => {
    if (phase !== 'writing' || !generated) return;
    const n = Math.max(1, Array.from(generated.data.fullName).length);
    const writeMs = reducedMotion ? 60 : (n - 1) * 850 + 720;
    const beforeSeal = reducedMotion ? 0 : 360;
    const id = window.setTimeout(() => setPhase('sealing'), writeMs + beforeSeal);
    return () => window.clearTimeout(id);
  }, [phase, generated, reducedMotion]);

  // 落印约 0.35s，完成后自动进入结果（无需再点揭晓）
  useEffect(() => {
    if (phase !== 'sealing') return;
    const id = window.setTimeout(() => {
      setPhase('result');
      markSeen();
    }, reducedMotion ? 220 : 380);
    return () => window.clearTimeout(id);
  }, [phase, reducedMotion, markSeen]);

  // 「再请先生赐一个」回到表单后，把焦点和滚动带回表单（保留已填内容）
  useEffect(() => {
    if (phase !== 'form' || !focusPanelOnNextFormRef.current) return;
    focusPanelOnNextFormRef.current = false;
    panelHeadingRef.current?.focus({ preventScroll: true });
    const panel = panelRef.current;
    if (panel) {
      const header = document.querySelector<HTMLElement>('header');
      const headerOffset = (header?.getBoundingClientRect().height ?? 0) + 6;
      const top = panel.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [phase, reducedMotion]);

  // 表单在小屏或短视口下需要滚动才能点到提交；一旦进入仪式就把舞台带回视口，
  // 让用户完整看到先生与命名册（页眉是 sticky 的，按它的实际高度留出间隙）。
  useEffect(() => {
    const prev = prevPhaseRef.current;
    prevPhaseRef.current = phase;
    if (prev !== 'form' || phase === 'form') return;
    const stage = stageRef.current;
    if (!stage) return;
    const header = document.querySelector<HTMLElement>('header');
    const headerOffset = (header?.getBoundingClientRect().height ?? 0) + 6;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    let top = Math.max(0, stageTop - headerOffset);
    // 书页在短视口里会落到折叠线以下：把落笔点滚到视口约 62% 高度，
    // 保证“字段飞入 → 书页落墨”这一段全程可见，同时让先生的脸留在画面内。
    const target = stage.querySelector<HTMLElement>('[data-book-target]');
    if (target) {
      const targetPageY = target.getBoundingClientRect().top + window.scrollY;
      if (targetPageY - top > window.innerHeight * 0.84) {
        top = Math.max(0, targetPageY - window.innerHeight * 0.62);
      }
    }
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [phase, reducedMotion]);

  // 降级：视频被拒/加载失败 → 静帧 + 落笔，不弹全屏、不报错
  const handleVideoFallback = () => {
    setVideoFailed(true);
    setVideoRunning(false);
    setVideoEnded(true);
    setSkipping(false);
    pendingSeekRef.current = false;
    if (skipTimerRef.current) {
      window.clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    setPhase(prev =>
      prev === 'flipping' || prev === 'inking' || prev === 'poised' ? 'poised' : prev
    );
  };

  const handleVideoTimeUpdate = (time: number) => {
    setVideoTime(time);
    setPhase(prev => {
      if (prev === 'flipping') {
        if (time >= VIDEO_INK_END) return 'poised';
        if (time >= VIDEO_FLIP_END) return 'inking';
        return prev;
      }
      if (prev === 'inking' && time >= VIDEO_INK_END) return 'poised';
      return prev;
    });
  };

  const handleVideoEnded = () => {
    setVideoRunning(false);
    setVideoEnded(true);
    setSkipping(false);
    pendingSeekRef.current = false;
    if (skipTimerRef.current) {
      window.clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    setVideoTime(8);
    setPhase(prev =>
      prev === 'flipping' || prev === 'inking' || prev === 'poised' ? 'poised' : prev
    );
  };

  const handleVideoError = () => {
    if (videoEnabled) handleVideoFallback();
  };

  const handleVideoSeeked = () => {
    if (!pendingSeekRef.current) return;
    pendingSeekRef.current = false;
    if (skipTimerRef.current) {
      window.clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    setSkipping(false);
    setVideoRunning(false);
    setVideoEnded(true);
    setVideoTime(8);
    setPhase(prev =>
      prev === 'flipping' || prev === 'inking' || prev === 'poised' ? 'poised' : prev
    );
  };

  // 跳过：直接跳到视频末帧（笔尖悬停册页），API 未返回则等 API
  const handleSkip = () => {
    if (!(phase === 'flipping' || phase === 'inking' || phase === 'poised')) return;
    if (skipping) return;
    const v = videoRef.current;
    if (videoEnabled && v && !videoFailed) {
      const duration = v.duration;
      if (Number.isFinite(duration) && duration > 0) {
        setSkipping(true);
        setVideoRunning(false);
        pendingSeekRef.current = true;
        try {
          v.pause();
          v.currentTime = Math.max(0, duration - 0.04);
        } catch {
          pendingSeekRef.current = false;
          setSkipping(false);
          handleVideoFallback();
          return;
        }
        skipTimerRef.current = window.setTimeout(() => {
          if (!pendingSeekRef.current) return;
          pendingSeekRef.current = false;
          setSkipping(false);
          handleVideoFallback();
        }, 450);
        return;
      }
    }
    handleVideoFallback();
  };

  // ---------- 表单回调 ----------
  const handleCeremonyStart = () => {
    setGenerated(null);
    setThinking(false);
    setListening(false);
    setCandidate(null);
    setVideoTime(0);
    setVideoEnded(false);
    setSkipping(false);
    pendingSeekRef.current = false;
    if (skipTimerRef.current) {
      window.clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    if (flightTimerRef.current) {
      window.clearTimeout(flightTimerRef.current);
      flightTimerRef.current = null;
    }
    setRunId(n => n + 1);

    const beginScene = () => {
      const focused = document.activeElement;
      if (focused instanceof HTMLElement && panelRef.current?.contains(focused)) {
        focused.blur();
      }
      setPhase('flipping');
      const v = videoRef.current;
      if (videoEnabled && v && !videoFailed) {
        try {
          v.pause();
          v.currentTime = 0;
        } catch {
          // 忽略尚未加载元数据时的 seek 异常
        }
        try {
          const playResult = v.play();
          if (playResult && typeof playResult.then === 'function') {
            playResult
              .then(() => setVideoRunning(true))
              .catch(() => handleVideoFallback());
          } else {
            setVideoRunning(true);
          }
        } catch {
          handleVideoFallback();
        }
      } else {
        // 省流量 / reduced-motion / 视频不可用：静帧 + 直接进入落笔等待
        setVideoEnded(true);
        setPhase('poised');
      }
    };

    // 降动效：跳过飞入动画，直接进人物场景
    if (reducedMotion) {
      beginScene();
      return;
    }

    setPhase('sending');

    // 量取每个表单字段与书页落笔点的位置差，让字段沿各自的轨迹飞入书页。
    const form = panelRef.current?.querySelector('form');
    const target = document.querySelector<HTMLElement>('[data-book-target]');
    if (form && target) {
      const targetRect = target.getBoundingClientRect();
      const tx = targetRect.left + targetRect.width / 2;
      const ty = targetRect.top + targetRect.height / 2;
      Array.from(form.children).forEach((child, index) => {
        const el = child as HTMLElement;
        const rect = el.getBoundingClientRect();
        const dx = tx - (rect.left + rect.width / 2);
        const dy = ty - (rect.top + rect.height / 2);
        el.style.setProperty('--fly-dx', `${dx}px`);
        el.style.setProperty('--fly-dy', `${dy}px`);
        el.style.setProperty('--fly-delay', `${index * 55}ms`);
        el.style.setProperty('--fly-rot', `${(index % 2 === 0 ? 1 : -1) * (2 + (index % 3))}deg`);
      });
    }

    flightTimerRef.current = window.setTimeout(() => {
      flightTimerRef.current = null;
      beginScene();
    }, FLIGHT_MS);
  };

  const handleApiSuccess = (target: string, data: GeneratedName) => {
    setGenerated({ target, data });
    // 视频还在播时先把书法字体（名字用字）拉下来，落笔开始时不至于先出系统楷体
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.load('400 64px "Zhi Mang Xing Names"', data.fullName).catch(() => {});
    }
  };

  // API 失败：先生停笔，表单淡回并显示错误（错误文案由 hook 写入 formError）
  const handleApiError = () => {
    resetVideo();
    if (skipTimerRef.current) {
      window.clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    if (flightTimerRef.current) {
      window.clearTimeout(flightTimerRef.current);
      flightTimerRef.current = null;
    }
    pendingSeekRef.current = false;
    setSkipping(false);
    setVideoRunning(false);
    setVideoEnded(false);
    setVideoTime(0);
    setGenerated(null);
    setThinking(false);
    setPhase('form');
  };

  const handleListeningChange = (value: boolean) => {
    setListening(value);
  };

  const handleCategoryAdd = (category: string) => {
    const pair = CATEGORY_CANDIDATES[category];
    if (!pair) return;
    candidateSeqRef.current += 1;
    setCandidate({ chars: pair.join(''), id: candidateSeqRef.current });
  };

  const formCallbacks: GenerateFormCallbacks = {
    onStart: handleCeremonyStart,
    onSuccess: handleApiSuccess,
    onError: handleApiError,
    onListeningChange: handleListeningChange,
    onCategoryAdd: handleCategoryAdd,
  };

  const handleAgain = () => {
    resetVideo();
    if (skipTimerRef.current) {
      window.clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    if (flightTimerRef.current) {
      window.clearTimeout(flightTimerRef.current);
      flightTimerRef.current = null;
    }
    pendingSeekRef.current = false;
    setSkipping(false);
    setVideoRunning(false);
    setVideoEnded(false);
    setVideoFailed(false);
    setVideoTime(0);
    setGenerated(null);
    setThinking(false);
    setListening(false);
    setCandidate(null);
    focusPanelOnNextFormRef.current = true;
    setPhase('form');
  };

  const handleViewMeaning = () => {
    if (!generated) return;
    try {
      sessionStorage.setItem(BACK_FLAG, '1');
    } catch {
      // 忽略
    }
    router.push(generated.target);
  };

  // ---------- 派生展示状态 ----------
  const homeHref = localePath(locale, '') || '/';
  const actsLabels = [
    t('act.open'),
    t('act.choose'),
    t('act.ink'),
    t('act.write'),
    t('act.seal'),
  ];
  const activeAct =
    phase === 'form' || phase === 'sending' ? -1
      : phase === 'flipping' ? (videoTime >= ACT_OPEN_END ? 1 : 0)
        : phase === 'inking' || phase === 'poised' ? 2
          : phase === 'writing' ? 3
            : 4;
  const liveMessage =
    phase === 'result' && generated
      ? `${actsLabels[4]} — ${generated.data.fullName}`
      : activeAct >= 0
        ? actsLabels[activeAct]
        : '';
  const showVideo = videoEnabled && !videoFailed && phase !== 'form' && phase !== 'sending';
  const skipVisible =
    videoEnabled && !videoFailed && videoRunning && !skipping &&
    (phase === 'flipping' || phase === 'inking' || phase === 'poised');

  return (
    <div className={styles.page}>
      {isDev && (
        <div className={styles.devBanner}>
          <span className={styles.devBannerText}>
            🧪 测试工具栏 (Developer Mode): 模拟会员身份来测试高级定制起名
          </span>
          <button
            type="button"
            className={styles.devBannerBtn}
            onClick={() => setDevIsPremium(prev => !prev)}
          >
            {isPremiumUser ? '切换为普通用户 (Free)' : '切换为已付费会员 (Premium)'}
          </button>
        </div>
      )}

      <section ref={stageRef} className={styles.stage} data-phase={phase} aria-label={t('title')}>
        <BaimiaoStage
          phase={phase}
          activeAct={activeAct}
          fullName={generated?.data.fullName ?? ''}
          charsVersion={runId}
          listening={listening}
          candidate={candidate}
          intro={intro}
          videoEnabled={videoEnabled}
          videoFailed={videoFailed}
          showVideo={showVideo}
          sealing={phase === 'sealing' || phase === 'result'}
          videoRef={videoRef}
          onVideoTimeUpdate={handleVideoTimeUpdate}
          onVideoEnded={handleVideoEnded}
          onVideoError={handleVideoError}
          onVideoSeeked={handleVideoSeeked}
          actsLabels={actsLabels}
          skipVisible={skipVisible}
          skipProminent={seenFull}
          onSkip={handleSkip}
          skipLabel={t('skip')}
          thinking={thinking && !generated}
          thinkingLabel={t('thinking')}
          exitHref={homeHref}
          exitLabel={tCommon('nav.home')}
          liveMessage={liveMessage}
        />

        {/* 标题与表单长在左侧留白里（移动端在舞台下方）；hidden 真切换，不可聚焦 */}
        <div
          className={styles.panel}
          data-away={phase !== 'form' && phase !== 'sending' ? 'true' : 'false'}
          data-leaving={phase === 'sending' ? 'true' : 'false'}
          aria-hidden={phase !== 'form' && phase !== 'sending' ? true : undefined}
          ref={panelRef}
        >
          <Link href={homeHref} className={styles.backLink}>
            <span aria-hidden="true">←</span> {tCommon('nav.home')}
          </Link>
          <header className={styles.panelHead}>
            <h1 ref={panelHeadingRef} tabIndex={-1} className={styles.title}>
              {t('title')}
            </h1>
            <p className={styles.subtitle}>{t('subtitle')}</p>
            <p
              className={styles.listeningHint}
              role="status"
              aria-live="polite"
              data-on={listening ? 'true' : 'false'}
            >
              {listening ? t('listening') : '\u00A0'}
            </p>
          </header>

          <div className={styles.formWrap}>
            {!membershipReady ? (
              <GenerateFormSkeleton label={tCommon('loading')} />
            ) : isPremiumUser ? (
              <PremiumGenerateForm callbacks={formCallbacks} />
            ) : (
              <FreeGenerateForm callbacks={formCallbacks} />
            )}
          </div>
        </div>
      </section>

      {phase === 'result' && generated && (
        <ResultStrip
          data={generated.data}
          onAgain={handleAgain}
          onViewMeaning={handleViewMeaning}
        />
      )}
    </div>
  );
}
