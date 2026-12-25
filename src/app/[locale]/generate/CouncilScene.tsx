'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import BaguaArray from './BaguaArray';
import type { IntroPhase } from './RitualOpening';
import styles from './page.module.css';

/**
 * 议会场景：把透明底插画拆成六张图层（五位术士 + 中央命运之书），
 * 在页面里各自呼吸、轻晃，叠加灯火/书光/金尘与鼠标视差；
 * 脚下铺开缓缓旋转的五行八卦阵。
 *
 * 图层坐标都以原图 2080×1152 为基准，用百分比定位，
 * 所以任意尺寸下都与原画严丝合缝。
 */
const ART_W = 2080;
const ART_H = 1152;

const pct = (value: number, base: number) => `${((value / base) * 100).toFixed(3)}%`;

interface FigureSpec {
  key: string;
  src: string;
  x: number;
  y: number;
  w: number;
  depth: number;
  delay: number;
  dur: number;
  lift: number;
  sway: number;
}

const FIGURES: FigureSpec[] = [
  { key: 'left', src: '/ritual/council/figure-left.webp', x: 0, y: 218, w: 537, depth: 2.4, delay: -0.8, dur: 7.9, lift: 1.6, sway: 0.12 },
  { key: 'wood', src: '/ritual/council/figure-wood.webp', x: 384, y: 179, w: 437, depth: 3.2, delay: -3.1, dur: 8.4, lift: 2.0, sway: 0.16 },
  { key: 'center', src: '/ritual/council/figure-center.webp', x: 815, y: 218, w: 509, depth: 4.2, delay: -1.7, dur: 7.2, lift: 2.2, sway: 0.1 },
  { key: 'fire', src: '/ritual/council/figure-fire.webp', x: 1320, y: 222, w: 372, depth: 3.4, delay: -4.3, dur: 8.1, lift: 1.8, sway: 0.15 },
  { key: 'earth', src: '/ritual/council/figure-earth.webp', x: 1612, y: 218, w: 468, depth: 2.6, delay: -2.4, dur: 8.8, lift: 1.6, sway: 0.13 },
];

const BOOK = { src: '/ritual/council/book.webp', x: 759, y: 696, w: 580 };

// 八卦爻线：1 为阳爻（整线），0 为阴爻（断线）
const TRIGRAMS: number[][] = [
  [1, 1, 1],
  [0, 1, 1],
  [1, 0, 1],
  [0, 0, 1],
  [1, 1, 0],
  [0, 1, 0],
  [1, 0, 0],
  [0, 0, 0],
];

// 固定种子的金尘，避免每次刷新位置乱跳（也避免 SSR/CSR 不一致）
function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const EMBERS = (() => {
  const rnd = seededRandom(20261225);
  return Array.from({ length: 20 }, () => ({
    left: 38 + rnd() * 27,
    delay: -(rnd() * 10),
    dur: 5.4 + rnd() * 5.2,
    size: 0.42 + rnd() * 0.78,
    dx: (rnd() - 0.5) * 18,
    rise: 18 + rnd() * 26,
  }));
})();

const asVars = (vars: Record<string, string | number>) => vars as CSSProperties;

interface CouncilSceneProps {
  phase: IntroPhase;
  bookHint: string;
  startLabel: string;
  onStart: () => void;
}

export default function CouncilScene({
  phase,
  bookHint,
  startLabel,
  onStart,
}: CouncilSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const isBookOpen = phase !== 'idle';

  // 指针视差 + 跟随光斑：触屏与“减少动态效果”下完全关闭
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)');
    if (reduce.matches || coarse.matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const step = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      el.style.setProperty('--px', cx.toFixed(4));
      el.style.setProperty('--py', cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(step);
      } else {
        raf = 0;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      tx = Math.max(-1, Math.min(1, (nx - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, (ny - 0.5) * 2));
      el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
      el.style.setProperty('--glow', '1');
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      el.style.setProperty('--glow', '0');
      kick();
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={styles.sceneWrap}>
      <div className={styles.scene} ref={sceneRef} data-phase={phase}>
        {/* 五位术士脚下的巨型五行八卦阵 */}
        <BaguaArray phase={phase} />

        {/* 五位术士：各自独立图层，缓慢呼吸 */}
        {FIGURES.map((fig) => (
          <div
            key={fig.key}
            className={styles.layer}
            style={asVars({
              left: pct(fig.x, ART_W),
              top: pct(fig.y, ART_H),
              width: pct(fig.w, ART_W),
              '--depth': `${(-fig.depth).toFixed(1)}px`,
            })}
          >
            <img
              src={fig.src}
              alt=""
              aria-hidden="true"
              draggable={false}
              decoding="async"
              className={styles.figureImg}
              style={asVars({
                '--delay': `${fig.delay}s`,
                '--dur': `${fig.dur}s`,
                '--lift-1': `${(fig.lift * -0.25).toFixed(2)}px`,
                '--lift-2': `${(fig.lift * -1).toFixed(2)}px`,
                '--lift-3': `${(fig.lift * -0.35).toFixed(2)}px`,
                '--sway-1': `${(fig.sway * -0.7).toFixed(3)}deg`,
                '--sway-2': `${(fig.sway * 0.7).toFixed(3)}deg`,
              })}
            />
          </div>
        ))}

        {/* 灯火与玉佩的微光 */}
        <div className={styles.lanternGlow} aria-hidden="true" />
        <div className={styles.jadeGlow} aria-hidden="true" />

        {/* 从书页升起的金色光柱与开场爆发光 */}
        <div className={styles.beam} aria-hidden="true" />
        <div className={styles.openBurst} aria-hidden="true" />
        <div className={styles.openColumn} aria-hidden="true" />

        {/* 中央命运之书：点击「开始」后展开 */}
        <div
          className={styles.bookLayer}
          data-council-book=""
          data-open={isBookOpen ? 'true' : undefined}
          style={asVars({
            left: pct(BOOK.x, ART_W),
            top: pct(BOOK.y, ART_H),
            width: pct(BOOK.w, ART_W),
            '--depth': '-7px',
          })}
        >
          <div className={styles.bookFloat}>
            <button
              type="button"
              className={styles.bookButton}
              onClick={onStart}
              disabled={phase !== 'idle'}
              aria-label={bookHint}
            >
              <span className={styles.bookVisual}>
                <span className={styles.bookGlow} aria-hidden="true" />
                <img
                  src={BOOK.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className={styles.bookImg}
                />
                <svg
                  className={styles.baguaRing}
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="100" cy="100" r="94" opacity=".55" />
                    <circle cx="100" cy="100" r="76" strokeDasharray="2 5" opacity=".5" />
                    <circle cx="100" cy="100" r="56" opacity=".4" />
                  </g>
                  {TRIGRAMS.map((bits, i) => (
                    <g
                      key={i}
                      transform={`rotate(${i * 45} 100 100)`}
                      stroke="currentColor"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                    >
                      {bits.map((solid, j) =>
                        solid ? (
                          <line key={j} x1="82" x2="118" y1={25 + j * 9} y2={25 + j * 9} />
                        ) : (
                          <g key={j}>
                            <line x1="82" x2="96" y1={25 + j * 9} y2={25 + j * 9} />
                            <line x1="104" x2="118" y1={25 + j * 9} y2={25 + j * 9} />
                          </g>
                        )
                      )}
                    </g>
                  ))}
                </svg>
                <span className={styles.startPlaque} aria-hidden="true">
                  <svg viewBox="0 0 12 12" width="10" height="10" focusable="false">
                    <path d="M2.5 1.4 L10.2 6 L2.5 10.6 Z" fill="currentColor" />
                  </svg>
                  {startLabel}
                </span>
              </span>
            </button>

            {/* 展开后的书页：两页羊皮纸向外翻开，中间升起光柱 */}
            <div className={styles.bookOpen} aria-hidden="true">
              <span className={styles.openGlow} />
              <span className={styles.openCover} />
              <span className={`${styles.openPage} ${styles.openPageLeft}`} />
              <span className={`${styles.openPage} ${styles.openPageRight}`} />
              <span className={styles.openSpine} />
            </div>
          </div>
        </div>

        {/* 升腾的金色微尘 */}
        <div className={styles.embers} aria-hidden="true">
          {EMBERS.map((e, i) => (
            <i
              key={i}
              style={asVars({
                '--x': `${e.left.toFixed(2)}%`,
                '--d': `${e.dur.toFixed(2)}s`,
                '--dl': `${e.delay.toFixed(2)}s`,
                '--s': `${(e.size * 1.15).toFixed(2)}cqw`,
                '--dx': `${e.dx.toFixed(1)}cqw`,
                '--rise': `-${e.rise.toFixed(1)}cqw`,
              })}
            />
          ))}
        </div>

        {/* 跟随指针的柔光 */}
        <div className={styles.cursorGlow} aria-hidden="true" />
      </div>

      <button
        type="button"
        className={styles.sceneHint}
        onClick={onStart}
        disabled={phase !== 'idle'}
        aria-hidden={phase !== 'idle' || undefined}
        tabIndex={phase === 'idle' ? 0 : -1}
      >
        {bookHint}
      </button>
    </div>
  );
}
