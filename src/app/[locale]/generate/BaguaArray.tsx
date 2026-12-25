'use client';

import { useEffect, useRef } from 'react';
import styles from './page.module.css';

/**
 * 五行八卦阵：铺在五位术士脚下的地面法阵。
 * 外圈刻度、八卦爻线、五行相生圈、太极各自以不同速度旋转；
 * 五行方位以纯几何光点呈现，不出现汉字。
 * 开场动画（opening / swirling）时通过 Web Animations API 平滑加速。
 */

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

const TICKS = Array.from({ length: 64 }, (_, i) => i * 5.625);

const ELEMENTS = [
  { color: '#9ee8a0' },
  { color: '#ff8c69' },
  { color: '#eec27a' },
  { color: '#fff0c4' },
  { color: '#8fd4ff' },
] as const;

const CENTER = 500;
const ELEMENT_R = 228;

const elementPoints = ELEMENTS.map((el, i) => {
  const angle = ((-90 + i * 72) * Math.PI) / 180;
  return {
    ...el,
    x: CENTER + Math.cos(angle) * ELEMENT_R,
    y: CENTER + Math.sin(angle) * ELEMENT_R,
  };
});

const pentagonPoints = elementPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
const controlLines = elementPoints.map((p, i) => {
  const q = elementPoints[(i + 2) % 5];
  return { x1: p.x, y1: p.y, x2: q.x, y2: q.y };
});

interface BaguaArrayProps {
  phase: string;
}

type AnimWithRate = Animation & { updatePlaybackRate?: (rate: number) => void };

export default function BaguaArray({ phase }: BaguaArrayProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const svgs = Array.from(root.querySelectorAll('svg'));
    const anims = svgs.flatMap((svg) => svg.getAnimations()) as AnimWithRate[];
    if (anims.length === 0) return;

    const fast = phase === 'returning' || phase === 'summon';
    const target = fast ? 26 : 1;
    const from = anims.map((a) => a.playbackRate || 1);
    if (from.every((r) => Math.abs(r - target) < 0.01)) return;

    const started = performance.now();
    const duration = fast ? 520 : 900;
    let raf = 0;

    const step = (now: number) => {
      const p = Math.min(1, (now - started) / duration);
      const eased = fast ? 1 - Math.pow(1 - p, 3) : p * p * (3 - 2 * p);
      anims.forEach((a, i) => {
        const rate = from[i] + (target - from[i]) * eased;
        if (a.updatePlaybackRate) a.updatePlaybackRate(rate);
        else a.playbackRate = rate;
      });
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  return (
    <div className={styles.baguaField} ref={rootRef} aria-hidden="true">
      <div className={styles.baguaDisc}>
        {/* 外圈刻度与轨道 */}
        <svg className={`${styles.baguaLayer} ${styles.baguaOuter}`} viewBox="0 0 1000 1000">
          <g fill="none" stroke="#e2b45c">
            <circle cx="500" cy="500" r="478" strokeWidth="3" strokeOpacity=".55" />
            <circle cx="500" cy="500" r="456" strokeWidth="1.4" strokeOpacity=".45" strokeDasharray="4 10" />
            <circle cx="500" cy="500" r="414" strokeWidth="1.4" strokeOpacity=".3" />
            {TICKS.map((angle, i) => (
              <line
                key={angle}
                x1="500"
                x2="500"
                y1={i % 8 === 0 ? 30 : 40}
                y2="56"
                strokeWidth={i % 8 === 0 ? 3 : 1.5}
                strokeOpacity={i % 8 === 0 ? 0.6 : 0.36}
                transform={`rotate(${angle} 500 500)`}
              />
            ))}
          </g>
        </svg>

        {/* 八卦爻线 */}
        <svg className={`${styles.baguaLayer} ${styles.baguaTrigrams}`} viewBox="0 0 1000 1000">
          <g fill="none" stroke="#e2b45c">
            <circle cx="500" cy="500" r="396" strokeWidth="2.2" strokeOpacity=".48" />
            <circle cx="500" cy="500" r="300" strokeWidth="1.6" strokeOpacity=".36" strokeDasharray="10 8" />
          </g>
          {TRIGRAMS.map((bits, i) => (
            <g key={i} transform={`rotate(${i * 45} 500 500)`}>
              <circle cx="500" cy="94" r="5" fill="#ffd98c" opacity=".8" />
              {bits.map((solid, j) => {
                const y = 120 + j * 19;
                return solid ? (
                  <line
                    key={j}
                    x1="464"
                    x2="536"
                    y1={y}
                    y2={y}
                    stroke="#f4d492"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                ) : (
                  <g key={j} stroke="#f4d492" strokeWidth="7" strokeLinecap="round">
                    <line x1="464" x2="493" y1={y} y2={y} />
                    <line x1="507" x2="536" y1={y} y2={y} />
                  </g>
                );
              })}
            </g>
          ))}
        </svg>

        {/* 五行相生五边形与相克内星 */}
        <svg className={`${styles.baguaLayer} ${styles.baguaCycle}`} viewBox="0 0 1000 1000">
          <g fill="none">
            <polygon points={pentagonPoints} stroke="#e2b45c" strokeWidth="2" strokeOpacity=".5" />
            {controlLines.map((l, i) => (
              <line
                key={i}
                x1={l.x1}
                y1={l.y1}
                x2={l.x2}
                y2={l.y2}
                stroke="#ff9b78"
                strokeWidth="1.2"
                strokeOpacity=".26"
                strokeDasharray="6 9"
              />
            ))}
            <circle cx="500" cy="500" r="286" stroke="#ffd98c" strokeWidth="1.4" strokeOpacity=".35" strokeDasharray="2 12" />
          </g>
          {elementPoints.map((p, i) => {
            const next = elementPoints[(i + 1) % 5];
            const mx = (p.x + next.x) / 2;
            const my = (p.y + next.y) / 2;
            return (
              <g key={i}>
                <circle cx={mx} cy={my} r="4.5" fill="#ffd98c" opacity=".7" />
                <circle cx={p.x} cy={p.y} r="62" fill="none" stroke={p.color} strokeWidth="1.4" strokeOpacity=".32" />
              </g>
            );
          })}
        </svg>

        {/* 五行文字节点（正立，不旋转） */}
        <svg className={`${styles.baguaLayer} ${styles.baguaNodes}`} viewBox="0 0 1000 1000">
          {elementPoints.map((p, i) => (
            <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
              <circle className={styles.baguaNodeHalo} r="72" fill={p.color} opacity=".18" />
              <circle r="46" fill="#090d18" fillOpacity=".72" stroke={p.color} strokeWidth="1.8" strokeOpacity=".75" />
              <circle r="34" fill="none" stroke={p.color} strokeWidth="1" strokeOpacity=".45" strokeDasharray="3 6" />
              <circle r="10" fill={p.color} opacity=".9" />
              <circle r="4" fill="#fff8e6" opacity=".95" />
            </g>
          ))}
        </svg>

        {/* 太极核心 */}
        <svg className={`${styles.baguaLayer} ${styles.baguaTaiji}`} viewBox="0 0 1000 1000">
          <g fill="none" stroke="#e2b45c">
            <circle cx="500" cy="500" r="152" strokeWidth="2" strokeOpacity=".45" />
            <circle cx="500" cy="500" r="136" strokeWidth="1" strokeOpacity=".35" strokeDasharray="3 6" />
          </g>
          <circle cx="500" cy="500" r="102" fill="#080c17" fillOpacity=".88" stroke="#e2b45c" strokeWidth="3" />
          <path
            d="M500 398 A102 102 0 0 1 500 602 A51 51 0 0 1 500 500 A51 51 0 0 0 500 398 Z"
            fill="#f0dcae"
            opacity=".84"
          />
          <circle cx="500" cy="449" r="13.5" fill="#090d18" />
          <circle cx="500" cy="551" r="13.5" fill="#f0dcae" opacity=".86" />
        </svg>
      </div>
    </div>
  );
}
