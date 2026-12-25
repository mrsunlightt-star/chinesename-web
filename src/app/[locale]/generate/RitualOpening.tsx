'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import styles from './page.module.css';

export type IntroPhase =
  | 'idle'
  | 'book'
  | 'form'
  | 'returning'
  | 'summon'
  | 'scroll';

interface RitualOpeningProps {
  phase: IntroPhase;
  scrollHint: string;
  onScrollReveal: () => void;
}

interface FlyPageSpec {
  delay: number;
  life: number;
  ang0: number;
  turns: number;
  dir: 1 | -1;
  rMul: number;
  ySquash: number;
  size: number;
  spin: number;
  tilt: number;
}

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const PAGE_SPECS: FlyPageSpec[] = (() => {
  const rnd = seeded(20261225);
  return Array.from({ length: 24 }, (_, i) => ({
    delay: 0.04 + (i / 24) * 0.42 + rnd() * 0.08,
    life: 1.65 + rnd() * 0.85,
    ang0: rnd() * Math.PI * 2,
    turns: 1.55 + rnd() * 1.1,
    dir: rnd() > 0.22 ? 1 : -1,
    rMul: 0.68 + rnd() * 0.6,
    ySquash: 0.62 + rnd() * 0.28,
    size: 38 + rnd() * 30,
    spin: 230 + rnd() * 300,
    tilt: (rnd() - 0.5) * 46,
  }));
})();

const asVars = (vars: Record<string, string | number>) => vars as CSSProperties;

export default function RitualOpening({
  phase,
  scrollHint,
  onScrollReveal,
}: RitualOpeningProps) {
  const pageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollBtnRef = useRef<HTMLButtonElement>(null);
  const originRef = useRef<{ x: number; y: number } | null>(null);
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);

  // 记录书本中心在视口中的位置，作为飞页与卷轴的出发点
  useEffect(() => {
    if (phase !== 'book' && phase !== 'summon' && phase !== 'scroll') return;
    const el = document.querySelector<HTMLElement>('[data-council-book]');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const next = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    originRef.current = next;
    setOrigin(next);
  }, [phase]);

  // 卷页到达后把焦点交给它，键盘用户按 Enter/Space 即可展开
  useEffect(() => {
    if (phase !== 'scroll') return;
    const id = window.setTimeout(() => {
      scrollBtnRef.current?.focus({ preventScroll: true });
    }, 380);
    return () => window.clearTimeout(id);
  }, [phase]);

  // 飞页：从书心涌出，绕整个网页盘旋几圈后散开淡出
  useEffect(() => {
    if (phase !== 'summon' || !origin) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const cx = W * 0.5;
    const cy = H * 0.46;
    const baseR = Math.min(W, H) * 0.34;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const from = originRef.current;
      if (from) {
        for (let i = 0; i < PAGE_SPECS.length; i++) {
          const el = pageRefs.current[i];
          if (!el) continue;
          const s = PAGE_SPECS[i];
          const p = (t - s.delay) / s.life;
          if (p <= 0 || p >= 1) {
            el.style.opacity = '0';
            continue;
          }
          const launch = Math.min(1, p / 0.16);
          const ease = 1 - Math.pow(1 - p, 2.1);
          const radius = baseR * s.rMul + Math.max(W, H) * 0.22 * ease * ease;
          const ang = s.ang0 + s.dir * s.turns * Math.PI * 2 * (p * (0.62 + 0.38 * p));
          const orbitX = cx + Math.cos(ang) * radius;
          const orbitY = cy + Math.sin(ang) * radius * s.ySquash;
          const x = from.x + (orbitX - from.x) * launch;
          const y = from.y + (orbitY - from.y) * launch;
          const opacity =
            Math.min(1, p / 0.09) * (1 - Math.max(0, (p - 0.82) / 0.18));
          const depth = 0.8 + 0.24 * Math.sin(ang);
          const scale = (0.34 + 0.78 * launch) * depth;
          const rotY = s.spin * t * s.dir + s.ang0 * 57;
          const rotZ = s.tilt + Math.sin(ang + 1.2) * 18;
          el.style.opacity = opacity.toFixed(3);
          el.style.transform =
            `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ` +
            `translate(-50%, -50%) rotateY(${rotY.toFixed(1)}deg) ` +
            `rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.zIndex = String(Math.round(30 + 18 * Math.sin(ang)));
        }
      }
      if (t < 2.85) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, origin]);

  const scrollVars = useMemo(() => {
    if (typeof window === 'undefined' || !origin) return {};
    return asVars({
      '--fx': `${(origin.x - window.innerWidth / 2).toFixed(1)}px`,
      '--fy': `${(origin.y - window.innerHeight / 2).toFixed(1)}px`,
    });
  }, [origin]);

  const showFlatPage = phase === 'book';
  const showPages = phase === 'summon';
  const showScroll = phase === 'scroll';

  return (
    <>
      {/* 书展开后飞出一张展开平铺的书页，居中停住，不带飞舞 */}
      {showFlatPage && (
        <div className={styles.flatRevealStage} style={scrollVars}>
          <div className={styles.flatRevealPage} />
        </div>
      )}

      {/* 阵图疾转时飞出一连串真实纸页 */}
      {showPages && (
        <div className={styles.introPages} aria-hidden="true">
          {PAGE_SPECS.map((s, i) => (
            <div
              key={i}
              ref={(el) => {
                pageRefs.current[i] = el;
              }}
              className={styles.flyingPage}
              style={{
                width: `${s.size.toFixed(1)}px`,
                height: `${(s.size * 1.38).toFixed(1)}px`,
                backgroundImage: `url('/ritual/${i % 3 === 1 ? 'paper-curled' : 'paper-flat'}.webp')`,
              }}
            />
          ))}
        </div>
      )}

      {/* 最后一张微卷的书页：点击跳转到名字结果页 */}
      {showScroll && (
        <div className={styles.scrollStage}>
          <button
            ref={scrollBtnRef}
            type="button"
            className={styles.summonScroll}
            data-state={phase}
            style={scrollVars}
            onClick={onScrollReveal}
            aria-label={scrollHint}
          >
            <span className={styles.summonAura} aria-hidden="true" />
            <img
              src="/ritual/paper-curled.webp"
              alt=""
              aria-hidden="true"
              className={styles.summonPaperImg}
            />
          </button>
          {phase === 'scroll' && <p className={styles.summonHint}>{scrollHint}</p>}
        </div>
      )}
    </>
  );
}
