'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import RitualScene from './RitualScene';
import styles from './NameRitual.module.css';

export interface RitualResult {
  fullName: string;
  pinyin?: string;
}

interface NameRitualProps {
  open: boolean;
  result: RitualResult | null;
  error: string | null;
  onReveal: () => void;
  onDismissError: () => void;
}

type Phase = 'invoke' | 'cast' | 'summon' | 'reveal' | 'depart';

const PAGE_CHARS = [
  '名', '德', '和', '雅', '明', '安', '远', '清', '宁', '慧', '文',
  '瑞', '岚', '辰', '熙', '嘉', '月', '云', '泽', '思', '言', '善',
];

const ORBIT_PAGES = PAGE_CHARS.map((char, index) => {
  const angle = (index * 137.5) % 360;
  const radius = 96 + (index % 6) * 25;
  const duration = 3.8 + (index % 5) * 0.75;
  const delay = -((index * 0.47) % 4.4);
  return { char, angle, radius, duration, delay };
});

const MIN_RITUAL_MS = 3000;

export default function NameRitual({
  open,
  result,
  error,
  onReveal,
  onDismissError,
}: NameRitualProps) {
  const t = useTranslations('generator');
  const tCommon = useTranslations('common');
  const [phase, setPhase] = useState<Phase>('invoke');
  const [reducedMotion, setReducedMotion] = useState(false);
  const startRef = useRef(0);
  const departTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revealRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Bring the inline ritual stage into view when the ritual starts.
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      rootRef.current?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [open, reducedMotion]);

  // Enter → cast → summon timeline.
  useEffect(() => {
    if (!open) return;
    startRef.current = performance.now();
    setPhase('invoke');

    const castAt = reducedMotion ? 40 : 650;
    const summonAt = reducedMotion ? 90 : 1500;
    const castTimer = setTimeout(() => setPhase('cast'), castAt);
    const summonTimer = setTimeout(() => setPhase('summon'), summonAt);

    return () => {
      clearTimeout(castTimer);
      clearTimeout(summonTimer);
    };
  }, [open, reducedMotion]);

  // Reveal only once the API result is back AND the ritual has had time to unfold.
  useEffect(() => {
    if (!open || phase !== 'summon' || !result) return;
    const minimumAt = startRef.current + (reducedMotion ? 120 : MIN_RITUAL_MS);
    const wait = Math.max(0, minimumAt - performance.now());
    const timer = setTimeout(() => setPhase('reveal'), wait);
    return () => clearTimeout(timer);
  }, [open, phase, result, reducedMotion]);

  useEffect(() => {
    if (phase === 'reveal') {
      revealRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  useEffect(() => {
    return () => {
      if (departTimerRef.current) clearTimeout(departTimerRef.current);
    };
  }, []);

  const active = open || phase === 'depart';
  const displayedPhase =
    phase === 'depart' ? 'depart' : !open ? 'idle' : error ? 'error' : phase;
  const statusText = error
    ? t('ritual.interrupted')
    : phase === 'reveal'
      ? t('ritual.reveal')
      : t('ritual.weaving');

  const handleReveal = () => {
    if (phase !== 'reveal' || !result) return;
    setPhase('depart');
    departTimerRef.current = setTimeout(
      () => onReveal(),
      reducedMotion ? 60 : 620
    );
  };

  const nameLength = result ? Array.from(result.fullName).length : 0;

  return (
    <div
      ref={rootRef}
      className={styles.overlay}
      data-phase={displayedPhase}
      role={active ? 'region' : undefined}
      aria-live={active ? 'polite' : 'off'}
      aria-label={active ? statusText : undefined}
    >
      <div className={styles.ritualSigil} aria-hidden="true">
        <span>五行</span>
      </div>

      <div className={styles.ritualInner}>
        <div className={styles.sceneWrap} aria-hidden="true">
          <RitualScene />
          <div className={styles.pageCloud}>
            {ORBIT_PAGES.map((page, index) => (
              <span
                key={index}
                className={styles.orbit}
                style={
                  {
                    '--angle': `${page.angle}deg`,
                    '--r': `${page.radius}px`,
                    '--dur': `${page.duration}s`,
                    '--delay': `${page.delay}s`,
                  } as CSSProperties
                }
              >
                <span className={styles.flyingPage}>
                  <span className={styles.pageGlyph}>{page.char}</span>
                </span>
              </span>
            ))}
          </div>
        </div>

        {result && (
          <button
            ref={revealRef}
            type="button"
            className={styles.revealCard}
            data-long={nameLength >= 4 ? 'true' : undefined}
            disabled={phase !== 'reveal'}
            tabIndex={phase === 'reveal' ? 0 : -1}
            onClick={handleReveal}
            aria-label={`${t('ritual.reveal')}: ${result.fullName}`}
          >
            <span className={styles.cardPulse} aria-hidden="true" />
            <span className={styles.cardBody}>
              <span className={styles.cardSeal} aria-hidden="true">名</span>
              <span className={styles.cardName}>{result.fullName}</span>
              {result.pinyin && <span className={styles.cardPinyin}>{result.pinyin}</span>}
              <span className={styles.cardRule} aria-hidden="true" />
              <span className={styles.cardHint}>{t('ritual.reveal')}</span>
            </span>
          </button>
        )}

        {active && (
          <p className={styles.status} role="status" aria-live="polite">
            {statusText}
          </p>
        )}
      </div>

      {error && (
        <div className={styles.errorPanel} role="alert">
          <span className={styles.errorTitle}>{t('ritual.interrupted')}</span>
          <span className={styles.errorMsg}>{error}</span>
          <button
            type="button"
            className={styles.errorBtn}
            onClick={onDismissError}
            autoFocus
          >
            {tCommon('tryAgain')}
          </button>
        </div>
      )}
    </div>
  );
}
