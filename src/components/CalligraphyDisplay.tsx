/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect, useRef } from 'react';
import { supportsCalligraphy } from '@/lib/calligraphy';

interface CalligraphyDisplayProps {
  name: string;
}

export function CalligraphyDisplay({ name }: CalligraphyDisplayProps) {
  // P7 修复: 删除未使用的 bgText 死代码(167字符兰亭集序,从未被引用)
  // 将背景字、名字和“印”字一起去重加载，以确保背景字能成功渲染为行草书法体
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 每次更换中文名时重置可见性，以便切换时可以重新播放展开动画
    setIsVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // 触发一次后即可解绑，保留打开状态
          if (containerRef.current) {
            observer.unobserve(containerRef.current);
          }
        }
      },
      {
        threshold: 0.15, // 当 15% 的元素进入视窗时触发
        rootMargin: '0px 0px -40px 0px' // 向下微调 40px 缓冲，保证用户滚动到该位置能看清开画动画
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [name]);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        .scroll-stage {
          /* 去卡片化：不再套白色圆角容器，卷轴与书法暗纹直接落在版面上 */
          width: 100%;
          padding: 32px 16px;
          background: transparent;
          border: none;
          border-radius: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
          box-shadow: none;
          min-height: 300px;
        }

        /* 虚化模糊背景书法暗纹 */
        .scroll-stage-bg-text {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          flex-direction: row-reverse;
          justify-content: center;
          gap: 28px;
          padding: 20px;
          pointer-events: none;
          z-index: 1;
          user-select: none;
        }

        .bg-text-col {
          writing-mode: vertical-rl;
          font-family: var(--font-calligraphy);
          font-size: var(--text-h2);
          font-weight: var(--weight-regular);
          letter-spacing: var(--tracking-eyebrow);
          color: var(--text-secondary);
          opacity: 0.16;
          filter: blur(0.6px);
          height: 100%;
          white-space: nowrap;
        }

        .scroll-wrapper {
          position: relative;
          width: 100%;
          max-width: 660px;
          height: 260px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .scroll-paper {
          position: absolute;
          top: 6px;
          bottom: 6px;
          left: 16px;
          right: 16px;
          background-color: var(--surface-color);
          box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.03), 0 8px 16px rgba(0, 0, 0, 0.08);
          overflow: hidden;
          z-index: 5;
          clip-path: inset(0 50% 0 50%); /* 初始裁剪为闭合状态 */
          
          /* 上下装裱丝绸边 */
          border-top: 10px solid #8e2a2a;
          border-bottom: 10px solid #8e2a2a;
        }

        /* 丝绸滚边与宣纸之间的金色分割线 */
        .scroll-paper::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #d4af37;
          z-index: 6;
        }
        .scroll-paper::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #d4af37;
          z-index: 6;
        }

        .scroll-content {
          position: absolute;
          top: 10px;
          bottom: 10px;
          left: 0;
          right: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 7;
          opacity: 1;
        }

        .scroll-rod {
          position: absolute;
          top: 0px;
          bottom: 0px;
          width: 16px;
          background: linear-gradient(to right, #3d1b18, #5a2520 25%, #8c3b32 50%, #5a2520 75%, #3d1b18);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          z-index: 10;
          border-radius: 2px;
          will-change: left;
        }

        .scroll-rod::before,
        .scroll-rod::after {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 22px;
          height: 12px;
          background: linear-gradient(to right, #b8860b, #ffd700 50%, #b8860b);
          border-radius: 3px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.15);
        }
        .scroll-rod::before {
          top: -12px;
          border-bottom: 1.5px solid #3d1b18;
        }
        .scroll-rod::after {
          bottom: -12px;
          border-top: 1.5px solid #3d1b18;
        }

        .scroll-rod-left {
          left: 50%;
          transform: translateX(-50%);
        }

        .scroll-rod-right {
          left: 50%;
          transform: translateX(-50%);
        }

        /* 仅在滚动进入视口 (.is-visible) 后触发相应的动画效果 */
        .scroll-stage.is-visible .scroll-paper {
          animation: scroll-paper-open 5.6s cubic-bezier(0.25, 1, 0.3, 1) forwards;
        }

        .scroll-stage.is-visible .scroll-rod-left {
          animation: scroll-open-left 5.6s cubic-bezier(0.25, 1, 0.3, 1) forwards;
        }

        .scroll-stage.is-visible .scroll-rod-right {
          animation: scroll-open-right 5.6s cubic-bezier(0.25, 1, 0.3, 1) forwards;
        }

        .scroll-bg-pattern {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 160px;
          height: 160px;
          opacity: 0.025;
          pointer-events: none;
          z-index: 6;
          color: #8e2a2a;
        }

        .scroll-seal {
          position: absolute;
          bottom: 24px;
          right: 32px;
          width: 38px;
          height: 70px;
          border: 2.5px solid #c92a2a;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c92a2a;
          background-color: rgba(201, 42, 42, 0.04);
          box-shadow: 0 0 2px rgba(201, 42, 42, 0.15);
          z-index: 8;
          opacity: 0.95;
        }

        .scroll-text {
          font-family: var(--font-calligraphy);
          font-size: var(--text-name-result);
          font-weight: var(--weight-regular);
          color: var(--text-strong);
          line-height: var(--leading-name);
          text-shadow: 1px 1px 2px rgba(0,0,0,0.06);
          letter-spacing: var(--tracking-name);
          padding-left: 0.02em;
          z-index: 7;
          white-space: nowrap;
        }

        @keyframes scroll-open-left {
          0% {
            left: 50%;
          }
          10% {
            left: 48%;
          }
          65% {
            left: 11px;
          }
          80% {
            left: 18px;
          }
          91% {
            left: 15px;
          }
          100% {
            left: 16px;
          }
        }

        @keyframes scroll-open-right {
          0% {
            left: 50%;
          }
          10% {
            left: 52%;
          }
          65% {
            left: calc(100% - 11px);
          }
          80% {
            left: calc(100% - 18px);
          }
          91% {
            left: calc(100% - 15px);
          }
          100% {
            left: calc(100% - 16px);
          }
        }

        @keyframes scroll-paper-open {
          0% {
            clip-path: inset(0 50% 0 50%);
          }
          10% {
            clip-path: inset(0 47% 0 47%);
          }
          65% {
            clip-path: inset(0 0% 0 0%);
          }
          100% {
            clip-path: inset(0 0% 0 0%);
          }
        }
      ` }} />
      <div
        ref={containerRef}
        className={`scroll-stage ${isVisible ? 'is-visible' : ''}`}
        key={name}
      >
        {/* 背景虚化毛笔字暗纹，营造写有书法字的纸张背景韵味 */}
        <div className="scroll-stage-bg-text">
          <div className="bg-text-col">永和九年岁在癸丑暮春之初会于会稽山阴之兰亭修禊事也</div>
          <div className="bg-text-col">群贤毕至少长咸集此地有崇山峻岭茂林修竹又有清流激湍</div>
          <div className="bg-text-col">映带左右引以为流觞曲水列坐其次虽无丝竹管弦之盛一觞</div>
          <div className="bg-text-col">一咏亦足以畅叙幽情是日也天朗气清惠风和畅仰观宇宙之</div>
          <div className="bg-text-col">大俯察品类之盛所以游目骋怀足以极视听之娱信可乐也</div>
          <div className="bg-text-col">夫人之相与俯仰一世或取诸怀抱悟言一室之内或因寄所托</div>
          <div className="bg-text-col">放浪形骸之外虽趣舍万殊静躁不同当其欣于所遇暂得于己</div>
          <div className="bg-text-col">快然自足不知老之将至及其所之既倦情随事迁感慨系之</div>
          <div className="bg-text-col">向之所欣俯仰之间已为陈迹犹不能不以之兴怀况修短随化</div>
          <div className="bg-text-col">终期于尽古人云死生亦大矣岂不痛哉每揽昔人兴感之由若</div>
        </div>

        <div className="scroll-wrapper">
          {/* Left Scroll Rod */}
          <div className="scroll-rod scroll-rod-left" />

          {/* Scroll Paper */}
          <div className="scroll-paper">
            {/* Background Pattern */}
            <svg className="scroll-bg-pattern" viewBox="0 0 100 100" fill="currentColor">
              <path d="M 50,20 C 58.3,20 65,26.7 65,35 C 65,41.2 61.2,46.5 55.8,48.7 C 58,50 59.5,52.3 59.5,55 C 59.5,59.1 56.1,62.5 52,62.5 C 51.1,62.5 50.3,62.3 49.5,62 C 48.7,62.3 47.9,62.5 47,62.5 C 42.9,62.5 39.5,59.1 39.5,55 C 39.5,52.3 41,50 43.2,48.7 C 37.8,46.5 34,41.2 34,35 C 34,26.7 40.7,20 50,20 Z" />
            </svg>

            {/* Content (Name & Seal) */}
            <div className="scroll-content">
              {/* Calligraphy Name — 含书法字体无法覆盖的字符时整名降级宋体，避免同名字混排割裂 */}
              <div
                className="scroll-text"
                style={{ fontFamily: supportsCalligraphy(name) ? 'var(--font-calligraphy)' : 'var(--font-serif-cn)' }}
              >
                {name}
              </div>

              {/* Red Seal with "中国" (Zhongguo) Seal Script */}
              <div className="scroll-seal">
                <svg viewBox="0 0 40 80" width="28" height="56" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  {/* 中 (Top Character in Seal Script) */}
                  <path d="M20 6v28" />
                  <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" />

                  {/* 國 (Bottom Character in Seal Script) */}
                  {/* Outer Box */}
                  <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" />
                  {/* Inner Core */}
                  <path d="M14 49h12" />
                  <path d="M14 57h12" />
                  <path d="M20 46v22" />
                  <path d="M14 65h12" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Scroll Rod */}
          <div className="scroll-rod scroll-rod-right" />
        </div>
      </div>
    </>
  );
}
