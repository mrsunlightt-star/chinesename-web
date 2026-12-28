'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';

export interface HeroExampleChar {
  character: string;
  pinyin: string;
  meaning: string;
}

export interface HeroExampleCardItem {
  key: string;
  sourceName: string;
  scenarioLabel: string;
  fullName: string;
  pinyin: string;
  chars: HeroExampleChar[];
}

interface HeroExampleCardProps {
  examples: HeroExampleCardItem[];
  label: string;
  pauseLabel: string;
  playLabel: string;
}

const ROTATE_MS = 5200;

/**
 * 首页 Hero 的真实名字示例卡：2–4 个真实结果轮换淡入淡出。
 * 首帧静态渲染第一个示例（SSG 直出，CLS≈0）；prefers-reduced-motion 时不轮换。
 */
export default function HeroExampleCard({
  examples,
  label,
  pauseLabel,
  playLabel,
}: HeroExampleCardProps) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || hovered || userPaused || examples.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % examples.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, hovered, userPaused, examples.length]);

  if (examples.length === 0) return null;
  const active = examples[index] ?? examples[0];
  const canRotate = examples.length > 1 && !reducedMotion;

  return (
    <figure
      className={styles.heroCard}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.heroCardHead}>
        <span className={styles.heroCardLabel}>{label}</span>
        <span className={styles.heroCardSeal} lang="zh" aria-hidden="true">名</span>
      </div>

      <div key={active.key} className={styles.heroCardBody}>
        <p className={styles.heroCardSource}>
          <span>{active.sourceName}</span>
          <span aria-hidden="true" className={styles.heroCardArrow}>→</span>
          <span className={styles.heroCardScenario}>{active.scenarioLabel}</span>
        </p>
        <p className={styles.heroCardName} lang="zh">{active.fullName}</p>
        <p className={styles.heroCardPinyin}>{active.pinyin}</p>
        <ul className={styles.heroCardGlosses}>
          {active.chars.map((c, i) => (
            <li key={`${active.key}-${c.character}-${i}`}>
              <span className={styles.heroCardChar} lang="zh">{c.character}</span>
              <span className={styles.heroCardCharPinyin}>{c.pinyin}</span>
              <span className={styles.heroCardMeaning}>{c.meaning}</span>
            </li>
          ))}
        </ul>
      </div>

      {canRotate && (
        <div className={styles.heroCardFoot}>
          <span className={styles.heroCardCount} aria-hidden="true">
            {String(index + 1).padStart(2, '0')} / {String(examples.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className={styles.heroCardToggle}
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? playLabel : pauseLabel}
            aria-pressed={userPaused}
          >
            {userPaused ? '▶' : 'Ⅱ'}
          </button>
        </div>
      )}
    </figure>
  );
}
