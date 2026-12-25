'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import RitualScene from './RitualScene';
import type { RitualPhase } from './RitualScene';
import styles from './NameRitual.module.css';

export interface RitualResult {
  fullName: string;
  pinyin?: string;
}

interface NameRitualProps {
  open: boolean;
  submitted: boolean;
  error: string | null;
  onStart: () => void;
  onReveal: () => void;
  onDismissError: () => void;
  children: ReactNode;
}

export default function NameRitual({
  open,
  submitted,
  error,
  onStart,
  onReveal,
  onDismissError,
  children,
}: NameRitualProps) {
  const t = useTranslations('generator');
  const tCommon = useTranslations('common');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [phase, setPhase] = useState<RitualPhase>('idle');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // 整页沉浸暗场
  useEffect(() => {
    document.documentElement.setAttribute('data-ritual', 'active');
    return () => document.documentElement.removeAttribute('data-ritual');
  }, []);

  // 预加载场景与两种真实纸页素材
  useEffect(() => {
    ['/ritual/circle-scene-hooded.webp', '/ritual/paper-flat.webp', '/ritual/paper-curled.webp'].forEach(
      (src) => { new Image().src = src; }
    );
  }, []);

  const handlePhase = useCallback((next: RitualPhase) => setPhase(next), []);

  const statusText = error
    ? t('ritual.interrupted')
    : phase === 'weaving' || phase === 'returnForm'
      ? t('ritual.weaving')
      : phase === 'scroll'
        ? t('ritual.reveal')
        : '';

  return (
    <div className={styles.overlay} data-phase={error ? 'error' : phase}>
      <RitualScene
        open={open}
        submitted={submitted}
        error={!!error}
        reducedMotion={reducedMotion}
        startLabel={t('form.submit')}
        revealLabel={t('ritual.reveal')}
        onStart={onStart}
        onReveal={onReveal}
        onPhase={handlePhase}
      >
        {children}
      </RitualScene>

      {statusText && (
        <p className={styles.status} role="status" aria-live="polite">
          {statusText}
        </p>
      )}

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
