'use client';

import Link from 'next/link';
import type { CSSProperties, RefObject } from 'react';
import { supportsCalligraphy } from '@/lib/calligraphy';
import styles from './page.module.css';

export type CeremonyPhase =
  | 'form'
  | 'sending'
  | 'flipping'
  | 'inking'
  | 'poised'
  | 'writing'
  | 'sealing'
  | 'result';

export type IntroState = 'pending' | 'play' | 'done';

export interface CandidateFlash {
  chars: string;
  id: number;
}

/** 内容哈希（四份素材合并计算）；素材更新时同步替换，配合 _headers 的 immutable 长缓存。 */
export const BAIMIAO_ASSET_VERSION = 'fdf18f13ec';

const BASE = '/ritual/baimiao';
const V = `?v=${BAIMIAO_ASSET_VERSION}`;
const IMG_2048 = `${BASE}/baimiao-register.webp${V}`;
const IMG_1280 = `${BASE}/baimiao-register-1280.webp${V}`;
const MP4 = `${BASE}/baimiao-register.mp4${V}`;
const WEBM = `${BASE}/baimiao-register.webm${V}`;

/** 与结果页 PremiumFeatures 的印章字格逻辑保持一致。 */
function buildSealChars(fullName: string): string[] {
  const char1 = fullName[0] || '';
  const char2 = fullName[1] || '';
  if (fullName.length === 2) {
    return ['之', char1, '印', char2];
  }
  return [fullName[2] || '印', char1, '印', char2];
}

interface BaimiaoStageProps {
  phase: CeremonyPhase;
  activeAct: number;
  fullName: string;
  charsVersion: number;
  listening: boolean;
  candidate: CandidateFlash | null;
  intro: IntroState;
  videoEnabled: boolean;
  videoFailed: boolean;
  showVideo: boolean;
  sealing: boolean;
  videoRef: RefObject<HTMLVideoElement | null>;
  onVideoTimeUpdate: (currentTime: number) => void;
  onVideoEnded: () => void;
  onVideoError: () => void;
  onVideoSeeked: () => void;
  actsLabels: string[];
  skipVisible: boolean;
  skipProminent: boolean;
  onSkip: () => void;
  skipLabel: string;
  thinking: boolean;
  thinkingLabel: string;
  exitHref: string;
  exitLabel: string;
  liveMessage: string;
}

export default function BaimiaoStage({
  phase,
  activeAct,
  fullName,
  charsVersion,
  listening,
  candidate,
  intro,
  videoEnabled,
  videoFailed,
  showVideo,
  sealing,
  videoRef,
  onVideoTimeUpdate,
  onVideoEnded,
  onVideoError,
  onVideoSeeked,
  actsLabels,
  skipVisible,
  skipProminent,
  onSkip,
  skipLabel,
  thinking,
  thinkingLabel,
  exitHref,
  exitLabel,
  liveMessage,
}: BaimiaoStageProps) {
  const nameChars = Array.from(fullName);
  const nameCount = nameChars.length || 1;
  // 2–4 字自适应：三字名占满右页宽度，1 字与 5 字以上也有兜底排版。
  // 页内竖排小字：只求像真实落墨，不追求可读；字数多时自动缩小到书页以内。
  const nameFontCqw = Math.min(nameCount <= 2 ? 2.8 : 3.0, 6.6 / nameCount);
  const dryDelaySec = ((nameCount - 1) * 0.85 + 0.72).toFixed(2);
  const nameStyle = {
    '--name-fs': `${nameFontCqw.toFixed(3)}cqw`,
    '--dry-delay': `${dryDelaySec}s`,
    // 页内小字同样整名统一字体：缺字时整名落宋体，不在书页里混排
    fontFamily: supportsCalligraphy(fullName)
      ? 'var(--font-calligraphy)'
      : 'var(--font-serif-cn)',
  } as CSSProperties;

  const showName =
    fullName.length > 0 &&
    (phase === 'writing' || phase === 'sealing' || phase === 'result');

  return (
    <div className={styles.sceneArea}>
      <div className={styles.imageBox}>
        <div className={styles.sceneShake} data-sealing={sealing ? 'true' : 'false'}>
          <img
            className={styles.sceneImg}
            src={IMG_2048}
            srcSet={`${IMG_1280} 1280w, ${IMG_2048} 2048w`}
            sizes="(max-width: 1024px) 133vw, 100vw"
            alt=""
            aria-hidden="true"
            draggable={false}
            decoding="async"
            fetchPriority="high"
            data-intro={intro}
            width={2048}
            height={1152}
          />

          {videoEnabled && (
            <video
              ref={videoRef}
              className={styles.videoLayer}
              data-active={showVideo && !videoFailed ? 'true' : 'false'}
              muted
              playsInline
              preload="auto"
              poster={IMG_2048}
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
              onTimeUpdate={e => onVideoTimeUpdate(e.currentTarget.currentTime)}
              onEnded={onVideoEnded}
              onError={onVideoError}
              onSeeked={onVideoSeeked}
            >
              <source src={WEBM} type="video/webm" />
              <source src={MP4} type="video/mp4" />
            </video>
          )}

          {/* 油灯暖光：英文名输入框聚焦时克制地亮起 */}
          <div className={styles.lampGlow} data-on={listening ? 'true' : 'false'} aria-hidden="true" />

          {/* 选中寓意时在册页上方淡墨浮现的候选字 */}
          {candidate && phase === 'form' && (
            <div key={candidate.id} className={styles.candidateFlash} aria-hidden="true">
              {candidate.chars}
            </div>
          )}

          {/* 字段飞入的终点：右页落笔处（供表单飞行动画测量坐标） */}
          <span className={styles.bookTarget} data-book-target aria-hidden="true" />

          {/* 字段落入书页时，右页上浮出一段极淡的墨迹 */}
          <div
            className={styles.inkLanding}
            data-state={phase === 'sending' ? 'landing' : 'idle'}
            aria-hidden="true"
          >
            <svg viewBox="0 0 60 80" fill="none">
              <path
                className={styles.inkScribble}
                d="M18 8c9 6-7 14 3 23 8 7-7 15 3 24 6 6-4 11 0 18"
                pathLength={1}
              />
              <path
                className={styles.inkScribble}
                d="M40 12c7 7-5 14 3 22 7 7-5 14 2 22"
                pathLength={1}
              />
            </svg>
          </div>

          {/* 代码实时写在命名册右页上的名字 + 落印 */}
          {showName && (
            <div className={styles.namePage} key={charsVersion} aria-hidden="true">
              <div className={styles.nameTilt}>
                <div className={styles.nameText} style={nameStyle} lang="zh">
                  {nameChars.map((ch, i) => (
                    <span
                      key={i}
                      className={styles.nameChar}
                      style={{ '--i': i } as CSSProperties}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
                <div className={styles.seal} data-on={sealing ? 'true' : 'false'}>
                  {buildSealChars(fullName).map((ch, i) => (
                    <span key={i} className={styles.sealGlyph}>{ch}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 五幕竖排旁白 */}
      <div className={styles.acts} aria-hidden="true">
        {actsLabels.map((label, i) => (
          <span
            key={i}
            className={styles.act}
            data-state={
              activeAct < 0 ? 'idle' : i === activeAct ? 'active' : i < activeAct ? 'done' : 'idle'
            }
          >
            {label}
          </span>
        ))}
      </div>

      {thinking && (
        <p className={styles.thinking} aria-hidden="true">{thinkingLabel}</p>
      )}

      {skipVisible && (
        <button
          type="button"
          className={`${styles.skipBtn} ${skipProminent ? styles.skipProminent : ''}`}
          onClick={onSkip}
        >
          {skipLabel}
        </button>
      )}

      {phase !== 'form' && (
        <Link href={exitHref} className={styles.exitLink}>
          <span aria-hidden="true">←</span> {exitLabel}
        </Link>
      )}

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </p>
    </div>
  );
}
