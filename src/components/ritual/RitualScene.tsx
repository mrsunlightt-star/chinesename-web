'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import styles from './NameRitual.module.css';

export type RitualPhase = 'idle' | 'openBook' | 'form' | 'returnForm' | 'weaving' | 'scroll';

interface RitualSceneProps {
  open: boolean;
  submitted: boolean;
  error: boolean;
  reducedMotion: boolean;
  startLabel: string;
  revealLabel: string;
  onStart: () => void;
  onReveal: () => void;
  onPhase: (phase: RitualPhase) => void;
  children: ReactNode;
}

const SCENE_W = 1000;
const SCENE_H = 571;
const PAGE_COUNT = 14;
const DUST_COUNT = 24;

// 八卦三爻（1 阳 0 阴），纯几何线条，无汉字
const TRIGRAMS = [
  [1, 1, 1], [1, 1, 0], [1, 0, 1], [1, 0, 0],
  [0, 1, 1], [0, 1, 0], [0, 0, 1], [0, 0, 0],
];
// 五行方位光点（以颜色象征，不出现文字）
const WUXING_DOTS = ['#fff0c4', '#9ee8a0', '#ff8c69', '#eec27a', '#8fd4ff'];

function mulberry(seed: number): () => number {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}
function easeOutCubic(x: number): number {
  return 1 - Math.pow(1 - x, 3);
}
function easeInCubic(x: number): number {
  return x * x * x;
}
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export default function RitualScene({
  open,
  submitted,
  error,
  reducedMotion,
  startLabel,
  revealLabel,
  onStart,
  onReveal,
  onPhase,
  children,
}: RitualSceneProps) {
  const [stage, setStage] = useState<RitualPhase>('idle');
  const stageRef = useRef<RitualPhase>('idle');
  const stageStartRef = useRef(performance.now());
  const lastFrameRef = useRef(performance.now());
  const spinRef = useRef({ outer: 0, mid: 0, inner: 0, bagua: 0, dots: 0 });
  const phaseCbRef = useRef(onPhase);
  phaseCbRef.current = onPhase;

  const frameRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const linesRootRef = useRef<SVGGElement>(null);
  const flatGRef = useRef<SVGGElement>(null);
  const outerGRef = useRef<SVGGElement>(null);
  const midGRef = useRef<SVGGElement>(null);
  const innerGRef = useRef<SVGGElement>(null);
  const baguaGRef = useRef<SVGGElement>(null);
  const dotsGRef = useRef<SVGGElement>(null);
  const dotRefs = useRef<Array<SVGCircleElement | null>>([]);
  const bookLeafRef = useRef<HTMLDivElement>(null);
  const formSheetRef = useRef<HTMLDivElement>(null);
  const formBodyRef = useRef<HTMLDivElement>(null);
  const scrollPageRef = useRef<HTMLButtonElement>(null);
  const pageRefs = useRef<Array<HTMLDivElement | null>>([]);

  const pageSpecs = useRef(
    Array.from({ length: PAGE_COUNT }, (_, i) => {
      const rnd = mulberry(20261225 + i * 31);
      return {
        curled: i % 3 === 1,
        a: 0.25 + i * 0.155,
        ang0: (i * 2.399) % (Math.PI * 2),
        rJitter: 0.78 + rnd() * 0.45,
        dir: rnd() > 0.5 ? 1 : -1,
        flipSpeed: 220 + rnd() * 180,
        tilt: (rnd() - 0.5) * 28,
        yLift: 60 + rnd() * 90,
      };
    })
  ).current;
  const dustSpecs = useRef(
    (() => {
      const rnd = mulberry(77);
      return Array.from({ length: DUST_COUNT }, () => ({
        x: 38 + rnd() * 25,
        s: 1.5 + rnd() * 2.5,
        d: 4 + rnd() * 4,
        dl: -rnd() * 8,
        dx: (rnd() - 0.5) * 120,
      }));
    })()
  ).current;

  const enter = useCallback((next: RitualPhase) => {
    if (stageRef.current === next) return;
    stageRef.current = next;
    stageStartRef.current = performance.now();
    setStage(next);
    phaseCbRef.current(next);
  }, []);

  // 外部状态 → 阶段
  useEffect(() => {
    if (!open) {
      if (stageRef.current !== 'idle') enter('idle');
      return;
    }
    if (error) return;
    if (submitted) {
      if (reducedMotion) {
        if (stageRef.current !== 'scroll') enter('scroll');
      } else if (stageRef.current === 'form' || stageRef.current === 'openBook') {
        enter('returnForm');
      }
    } else if (stageRef.current === 'idle') {
      enter(reducedMotion ? 'form' : 'openBook');
    }
  }, [open, submitted, error, reducedMotion, enter]);

  // 单一逻辑时钟：rAF 驱动全部场景，阶段切换零竞态
  useEffect(() => {
    if (error) return;
    let raf = 0;
    lastFrameRef.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;
      const t = (now - stageStartRef.current) / 1000;
      const st = stageRef.current;
      const frame = frameRef.current;
      const W = frame?.clientWidth || 1000;
      const H = frame?.clientHeight || 571;

      // 自动推进阶段
      if (!reducedMotion) {
        if (st === 'openBook' && t >= 1.6) enter('form');
        else if (st === 'returnForm' && t >= 0.85) enter('weaving');
        else if (st === 'weaving' && t >= 3.2) enter('scroll');
      }

      // 阵图转动速度：提交后迅速加速旋转
      const boost =
        st === 'weaving' && !reducedMotion
          ? t < 1.2
            ? 1 + 8 * easeOutCubic(t / 1.2)
            : lerp(9, 3, clamp((t - 1.2) / 2, 0, 1))
          : st === 'returnForm'
            ? 1.5
            : 1;
      const f = reducedMotion ? 0 : dt * boost;
      spinRef.current.outer += f * 11;
      spinRef.current.mid -= f * 16;
      spinRef.current.inner += f * 24;
      spinRef.current.bagua -= f * 9;
      spinRef.current.dots += f * 7;
      const s = spinRef.current;

      // 书光
      const lightBase = st === 'idle' ? 0.42 : 1;
      const lightBurst = st === 'weaving' ? 0.25 * Math.sin(clamp(t / 3.2, 0, 1) * Math.PI) : 0;
      const lightOn = reducedMotion ? 1 : clamp(t / 1.4, 0, 1);
      const breath = 0.9 + 0.1 * Math.sin(now / 380);
      if (glowRef.current) {
        glowRef.current.style.opacity = clamp(lightBase * lightOn * breath + lightBurst, 0, 1).toFixed(3);
      }
      if (beamRef.current) {
        beamRef.current.style.opacity = clamp((st === 'idle' ? 0.25 : 0.85) * lightOn + lightBurst, 0, 1).toFixed(3);
      }
      if (bgRef.current && !reducedMotion) {
        bgRef.current.style.transform = `scale(${(1 + 0.045 * clamp(now / 22000, 0, 1)).toFixed(4)})`;
      }

      // 五行八卦阵
      if (linesRootRef.current) {
        linesRootRef.current.style.opacity = st === 'idle' ? '0.62' : '1';
      }
      if (outerGRef.current) outerGRef.current.setAttribute('transform', `rotate(${s.outer.toFixed(2)})`);
      if (midGRef.current) midGRef.current.setAttribute('transform', `rotate(${s.mid.toFixed(2)})`);
      if (innerGRef.current) innerGRef.current.setAttribute('transform', `rotate(${s.inner.toFixed(2)})`);
      if (baguaGRef.current) baguaGRef.current.setAttribute('transform', `rotate(${s.bagua.toFixed(2)})`);
      if (dotsGRef.current) dotsGRef.current.setAttribute('transform', `rotate(${s.dots.toFixed(2)})`);
      if (flatGRef.current) {
        flatGRef.current.setAttribute('transform', `translate(500 372) scale(1 0.34)`);
      }
      const activeDot = Math.floor(now / 1800) % 5;
      for (let i = 0; i < 5; i++) {
        const dot = dotRefs.current[i];
        if (dot) {
          dot.setAttribute('r', i === activeDot ? '9' : '6');
          dot.setAttribute('opacity', i === activeDot ? '1' : '0.42');
        }
      }

      // 书展开翻页（openBook 0~0.8s）
      if (bookLeafRef.current) {
        if (st === 'openBook' && !reducedMotion) {
          const p = easeOutCubic(clamp(t / 0.8, 0, 1));
          bookLeafRef.current.style.opacity = (Math.sin(p * Math.PI) * 0.95).toFixed(3);
          bookLeafRef.current.style.transform = `rotateY(${(-168 * p).toFixed(1)}deg)`;
        } else {
          bookLeafRef.current.style.opacity = '0';
        }
      }

      // 表单书页：展开平铺飞出居中 → 停住 → 提交后缩回书里
      if (formSheetRef.current) {
        const sheet = formSheetRef.current;
        const bookDy = H * 0.075;
        if (st === 'openBook' && !reducedMotion) {
          const p = easeOutCubic(clamp((t - 0.45) / 1.15, 0, 1));
          sheet.style.opacity = clamp((t - 0.45) / 0.35, 0, 1).toFixed(3);
          sheet.style.transform =
            `translate(-50%,-50%) translate(0,${(bookDy * (1 - p)).toFixed(1)}px) ` +
            `scale(${lerp(0.14, 1, p).toFixed(4)}) rotateY(${lerp(-58, 0, p).toFixed(1)}deg)`;
        } else if (st === 'form') {
          sheet.style.opacity = '1';
          sheet.style.transform = 'translate(-50%,-50%) scale(1) rotateY(0deg)';
        } else if (st === 'returnForm' && !reducedMotion) {
          const p = easeInCubic(clamp(t / 0.85, 0, 1));
          sheet.style.opacity = (1 - clamp((t - 0.4) / 0.45, 0, 1)).toFixed(3);
          sheet.style.transform =
            `translate(-50%,-50%) translate(0,${(bookDy * p).toFixed(1)}px) ` +
            `scale(${lerp(1, 0.12, p).toFixed(4)}) rotateY(${lerp(0, -75, p).toFixed(1)}deg)`;
        } else {
          sheet.style.opacity = '0';
        }
      }

      // 飞页（真实纸页纹理，螺旋散出）
      for (let i = 0; i < pageSpecs.length; i++) {
        const p = pageSpecs[i];
        const el = pageRefs.current[i];
        if (!el) continue;
        const u = (t - p.a) / 1.9;
        if (st !== 'weaving' || reducedMotion || u <= 0 || u >= 1) {
          el.style.opacity = '0';
          continue;
        }
        const ang = p.ang0 + u * Math.PI * 4.2 + s.outer * 0.012;
        const rad = (18 + 280 * easeOutCubic(u)) * p.rJitter;
        const x = W * 0.5 + Math.cos(ang) * rad;
        const y = H * 0.53 - p.yLift * easeOutCubic(u) + Math.sin(ang) * rad * 0.52;
        const rotY = u * p.flipSpeed * p.dir;
        const scale = (0.34 + 0.66 * easeOutCubic(clamp(u / 0.28, 0, 1))) * (1 - 0.22 * u);
        const bright = 0.74 + 0.26 * Math.abs(Math.cos((rotY * Math.PI) / 180));
        const op = clamp(u / 0.1, 0, 1) * (1 - clamp((u - 0.72) / 0.28, 0, 1));
        el.style.opacity = op.toFixed(3);
        el.style.zIndex = String(10 + Math.round(30 + 30 * Math.sin(ang)));
        el.style.filter = `brightness(${bright.toFixed(2)})`;
        el.style.transform =
          `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) ` +
          `rotateZ(${(p.tilt + u * 34 * p.dir).toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) ` +
          `scale(${scale.toFixed(3)})`;
      }

      // 最后一张微卷的书页
      if (scrollPageRef.current) {
        const el = scrollPageRef.current;
        if (st === 'scroll') {
          const p = reducedMotion ? 1 : easeOutCubic(clamp(t / 0.95, 0, 1));
          const float = reducedMotion ? 0 : Math.sin(t * 1.9) * 0.012;
          el.style.opacity = reducedMotion ? '1' : clamp(t / 0.35, 0, 1).toFixed(3);
          el.style.transform =
            `translate(-50%,-50%) translate(0,${(H * 0.075 * (1 - p)).toFixed(1)}px) ` +
            `rotateZ(${lerp(-8, -2.5, p).toFixed(1)}deg) scale(${(lerp(0.22, 1, p) + float).toFixed(4)})`;
        } else {
          el.style.opacity = '0';
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [error, reducedMotion, enter, pageSpecs]);

  return (
    <>
    <div ref={frameRef} className={styles.sceneFrame} data-phase={stage}>
      <img ref={bgRef} className={styles.bg} src="/ritual/circle-scene-hooded.webp" alt="" aria-hidden="true" />

      {/* 五行八卦阵：只有几何爻纹与五行色光点，不含文字 */}
      <svg className={`${styles.array} ${styles.arrayLines}`} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} aria-hidden="true">
        <defs>
          <radialGradient id="ritualOccG" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#000" stopOpacity="1" />
            <stop offset="60%" stopColor="#000" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ritualEdgeSoftG" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="74%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="ritualGroundMask" maskUnits="userSpaceOnUse" x="0" y="0" width={SCENE_W} height={SCENE_H}>
            <rect x="0" y="0" width={SCENE_W} height={SCENE_H} fill="#000" />
            <ellipse cx="500" cy="380" rx="490" ry="250" fill="url(#ritualEdgeSoftG)" />
            <g fill="url(#ritualOccG)">
              <ellipse cx="168" cy="390" rx="84" ry="122" />
              <ellipse cx="344" cy="228" rx="78" ry="94" />
              <ellipse cx="640" cy="222" rx="78" ry="94" />
              <ellipse cx="812" cy="382" rx="84" ry="122" />
              <ellipse cx="380" cy="452" rx="106" ry="108" />
              <ellipse cx="500" cy="360" rx="90" ry="54" />
            </g>
          </mask>
        </defs>
        <g ref={linesRootRef} style={{ opacity: 0.62 }}>
          <g ref={flatGRef} transform="translate(500 372) scale(1 0.34)" mask="url(#ritualGroundMask)">
            <g ref={outerGRef}>
              <circle cx="0" cy="0" r="420" fill="none" stroke="#e2b45c" strokeWidth="3" strokeOpacity="0.6" />
              <circle cx="0" cy="0" r="400" fill="none" stroke="#e2b45c" strokeWidth="1.6" strokeOpacity="0.45" strokeDasharray="12 9" />
              <circle cx="0" cy="0" r="378" fill="none" stroke="#e2b45c" strokeWidth="8" strokeOpacity="0.36" strokeDasharray="3 29.4" />
            </g>
            <g ref={midGRef}>
              <circle cx="0" cy="0" r="330" fill="none" stroke="#e2b45c" strokeWidth="2.6" strokeOpacity="0.46" strokeDasharray="150 50" />
              <circle cx="0" cy="0" r="316" fill="none" stroke="#e2b45c" strokeWidth="1.2" strokeOpacity="0.32" />
            </g>
            <g ref={innerGRef}>
              <circle cx="0" cy="0" r="246" fill="none" stroke="#e2b45c" strokeWidth="2" strokeOpacity="0.36" strokeDasharray="26 14 4 14" />
            </g>
            {/* 八卦三爻 */}
            <g ref={baguaGRef}>
              {TRIGRAMS.map((lines, k) => (
                <g key={k} transform={`rotate(${k * 45}) translate(0 -284)`}>
                  {lines.map((solid, row) => {
                    const y = -9 + row * 9;
                    return solid ? (
                      <rect key={row} x="-17" y={y} width="34" height="3.6" rx="1.2" fill="#f0cb7a" opacity="0.82" />
                    ) : (
                      <g key={row} fill="#f0cb7a" opacity="0.82">
                        <rect x="-17" y={y} width="13.5" height="3.6" rx="1.2" />
                        <rect x="3.5" y={y} width="13.5" height="3.6" rx="1.2" />
                      </g>
                    );
                  })}
                </g>
              ))}
            </g>
            {/* 五行色光点（无文字） */}
            <g ref={dotsGRef}>
              {WUXING_DOTS.map((color, i) => {
                const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
                return (
                  <circle
                    key={color}
                    ref={(el) => { dotRefs.current[i] = el; }}
                    cx={Math.cos(ang) * 356}
                    cy={Math.sin(ang) * 356}
                    r="6"
                    fill={color}
                    opacity="0.42"
                  />
                );
              })}
            </g>
          </g>
        </g>
      </svg>

      <div ref={glowRef} className={styles.glow} aria-hidden="true" />
      <div ref={beamRef} className={styles.beam} aria-hidden="true" />
      <div className={styles.dust} aria-hidden="true">
        {dustSpecs.map((d, i) => (
          <i
            key={i}
            style={
              {
                '--x': `${d.x.toFixed(2)}%`,
                '--s': `${d.s.toFixed(1)}px`,
                '--d': `${d.d.toFixed(2)}s`,
                '--dl': `${d.dl.toFixed(2)}s`,
                '--dx': `${d.dx.toFixed(0)}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* 书页翻开的瞬间 */}
      <div ref={bookLeafRef} className={styles.bookLeaf} aria-hidden="true" />

      <div className={styles.pages} aria-hidden="true">
        {pageSpecs.map((p, i) => (
          <div
            key={i}
            ref={(el) => { pageRefs.current[i] = el; }}
            className={`${styles.pg} ${p.curled ? styles.pgCurled : styles.pgFlat}`}
          />
        ))}
      </div>

      <div className={styles.vignette} aria-hidden="true" />
    </div>

    {/* 展开平铺书页：以视口为基准居中，承载表单 */}
      <div
        ref={formSheetRef}
        className={styles.formSheet}
        data-interactive={stage === 'form' ? 'true' : undefined}
      >
        <div ref={formBodyRef} className={styles.formBody}>
          {stage === 'form' || stage === 'returnForm' ? children : null}
        </div>
      </div>

      {/* 最后一张微卷书页：点击跳转 */}
      <button
        ref={scrollPageRef}
        type="button"
        className={styles.scrollPage}
        disabled={stage !== 'scroll'}
        tabIndex={stage === 'scroll' ? 0 : -1}
        onClick={() => { if (stage === 'scroll') onReveal(); }}
        aria-label={revealLabel}
      />

      {/* 开场 start 按钮 */}
      {stage === 'idle' && (
        <button type="button" className={styles.startBtn} onClick={onStart}>
          {startLabel}
        </button>
      )}
    </>
  );
}
