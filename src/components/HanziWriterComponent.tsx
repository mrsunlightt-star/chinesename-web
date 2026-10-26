'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import React, { useEffect, useRef, useState } from 'react';

interface HanziWriterComponentProps {
  character: string;
}

type LoadStatus = 'loading' | 'ready' | 'error';

export function HanziWriterComponent({ character }: HanziWriterComponentProps) {
  // 稳定的 wrapper ref:React 只管理这一个 div,永远不会把它的子节点交给 HanziWriter
  const wrapperRef = useRef<HTMLDivElement>(null);
  // 当前动态创建的 inner div(专属 HanziWriter 的容器)
  // cleanup 时把它从 wrapper 中移除,即使 Effect 1 的 HanziWriter 后来异步挂载 SVG,
  // 也是挂载到这个已脱离 DOM 的 inner div 上,不会污染 Effect 2 的 SVG
  const innerDivRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<InstanceType<typeof import('hanzi-writer')['default']> | null>(null);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // 局部 cancelled 标志:用于阻止 Effect 1 的异步操作污染 Effect 2
    let cancelled = false;
    setStatus('loading');
    setIsAnimating(false);
    setIsPaused(false);

    if (!wrapperRef.current) return;

    // 清空 wrapper(保险:cleanup 已会移除 inner div,这里再清一次)
    wrapperRef.current.replaceChildren();

    // 动态创建独立的 inner div 作为 HanziWriter 的容器
    // 这一步是关键:cleanup 时把 inner div 整个移除,Effect 1 的 HanziWriter
    // 后续挂载的 SVG 会附着到一个已脱离 DOM 的 inner div 上,无法影响 Effect 2
    const innerDiv = document.createElement('div');
    innerDiv.style.width = '100%';
    innerDiv.style.height = '100%';
    innerDiv.style.position = 'relative';
    innerDiv.style.overflow = 'hidden';
    wrapperRef.current.appendChild(innerDiv);
    innerDivRef.current = innerDiv;

    async function initWriter() {
      try {
        const mod = await import('hanzi-writer');
        // 官方类型将 HanziWriter 类作为 default 导出;?? mod 兼容无 default 的打包形态
        const HanziWriter = mod.default ?? mod;

        // 严格检查 cancelled:StrictMode 下第一个 effect 已被 cleanup
        if (cancelled) return;

        // 检查 innerDiv 是否还在 DOM 中(被 Effect 2 替换过则跳过)
        if (!innerDiv.isConnected) return;

        writerRef.current = HanziWriter.create(innerDiv, character, {
          width: 100,
          height: 100,
          padding: 5,
          strokeColor: '#D32F2F',
          outlineColor: '#DDD',
          drawingColor: '#333333',
          showOutline: true,
          // 初始不显示完整红字,只显示浅灰轮廓
          // animateCharacter 会从空白逐笔绘制,这是 HanziWriter 最稳定的动画模式
          showCharacter: false,
          // 从 CDN 加载汉字笔顺数据,按国内可达性排序多源容错
          // 返回 Promise 模式(HanziWriter 最稳定支持方式)
          charDataLoader: (char: string) => {
            const cdnUrls = [
              `https://gcore.jsdelivr.net/npm/hanzi-writer-data@2.0/${char}.json`,
              `https://fastly.jsdelivr.net/npm/hanzi-writer-data@2.0/${char}.json`,
              `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${char}.json`,
              `https://unpkg.com/hanzi-writer-data@2.0/${char}.json`,
            ];
            return (async () => {
              // C11 修复: AbortSignal.timeout 在 Safari < 16.4 不支持,做特性检测
              const signal = typeof AbortSignal.timeout === 'function'
                ? AbortSignal.timeout(8000)
                : undefined;
              for (const url of cdnUrls) {
                try {
                  const res = await fetch(url, signal ? { signal } : {});
                  if (res.ok) {
                    return await res.json();
                  }
                } catch {
                  // 当前 CDN 失败,尝试下一个
                }
              }
              throw new Error(`No CDN available for char ${char}`);
            })();
          },
          onLoadCharDataSuccess: () => {
            if (!cancelled) setStatus('ready');
          },
          onLoadCharDataError: () => {
            if (!cancelled) {
              setStatus('error');
            }
          },
        });

        // 创建后再次检查:如果 effect 已被 cleanup(StrictMode 双调用),
        // 立即清空 innerDiv 防止后续 setCharacter.then 异步挂载 SVG 到 DOM
        if (cancelled) {
          try {
            innerDiv.replaceChildren();
          } catch { /* 忽略 */ }
          writerRef.current = null;
        }
      } catch {
        if (!cancelled) setStatus('error');
      }
    }

    initWriter();

    return () => {
      cancelled = true;
      // 暂停动画,阻止 HanziWriter 内部 RAF/回调继续操作 DOM
      try {
        if (writerRef.current && typeof writerRef.current.pauseAnimation === 'function') {
          writerRef.current.pauseAnimation();
        }
      } catch { /* 忽略 */ }
      writerRef.current = null;
      // 关键:把 inner div 整个从 wrapper 中移除
      // 这样即使 Effect 1 的 HanziWriter 后续 setCharacter.then 异步执行挂载,
      // 也是挂载到这个已脱离 DOM 的 inner div 上,不会污染 Effect 2 的 inner div
      if (innerDivRef.current && innerDivRef.current.isConnected) {
        try {
          wrapperRef.current?.removeChild(innerDivRef.current);
        } catch { /* 已被移除 */ }
      }
      innerDivRef.current = null;
    };
  }, [character]);

  const handleAnimate = () => {
    const writer = writerRef.current;
    if (status !== 'ready' || !writer) return;
    try {
      setIsPaused(false);
      setIsAnimating(true);
      writer.animateCharacter({
        onComplete: () => {
          setIsAnimating(false);
        }
      });
    } catch {
      setStatus('error');
      setIsAnimating(false);
    }
  };

  const handleLoop = () => {
    const writer = writerRef.current;
    if (status !== 'ready' || !writer) return;
    try {
      setIsPaused(false);
      setIsAnimating(true);
      writer.loopCharacterAnimation();
    } catch {
      setStatus('error');
      setIsAnimating(false);
    }
  };

  const togglePause = () => {
    if (!writerRef.current) return;
    try {
      if (isPaused) {
        writerRef.current.resumeAnimation();
        setIsPaused(false);
      } else {
        writerRef.current.pauseAnimation();
        setIsPaused(true);
      }
    } catch { /* 忽略 */ }
  };

  const btnDisabled = status !== 'ready';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
      {/* 外层只负责样式与定位,React 不在此 div 内渲染/移除子节点,
          避免 React reconciliation 与 HanziWriter 的 DOM 操作冲突 */}
      <div
        style={{
          background: '#FAF9F6',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-sm)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.03)',
          /* 流体尺寸:小屏 96px,大屏 120px,避免 3 字姓名在小屏溢出 */
          width: 'clamp(96px, 30vw, 120px)',
          height: 'clamp(96px, 30vw, 120px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* wrapperRef:稳定的容器,React 永远不在此 div 内管理子节点。
            inner div 由 effect 动态创建并 appendChild,cleanup 时 removeChild。
            这样即使 React StrictMode 双调用导致 Effect 1 的 HanziWriter 后续异步挂载 SVG,
            也是挂载到已脱离 DOM 的 inner div 上,不会影响 Effect 2 的 SVG。 */}
        <div
          ref={wrapperRef}
          style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
        />

        {/* overlay 提示层:绝对定位,与 HanziWriter 容器分离 */}
        {status === 'loading' && (
          <span style={{
            position: 'absolute',
            fontSize: 'var(--text-sm)',
            color: 'var(--text-secondary)',
            pointerEvents: 'none'
          }}>加载中…</span>
        )}
        {status === 'error' && (
          <span style={{
            position: 'absolute',
            fontSize: '3rem',
            fontFamily: 'var(--font-kaiti)',
            color: 'var(--primary-color)',
            pointerEvents: 'none'
          }}>{character}</span>
        )}
      </div>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={handleAnimate}
          disabled={btnDisabled}
          style={{
            padding: '10px 16px',
            fontSize: 'var(--text-base)',
            background: btnDisabled ? '#ccc' : 'var(--primary-color)',
            color: 'var(--text-on-primary)',
            border: 'none',
            borderRadius: '4px',
            cursor: btnDisabled ? 'not-allowed' : 'pointer',
            fontWeight: 600,
            opacity: btnDisabled ? 0.6 : 1,
            minHeight: '44px'
          }}
        >
          {status === 'loading' ? '⏳ 加载中' : '▶ Play'}
        </button>

        {isAnimating && (
          <button
            onClick={togglePause}
            style={{
              padding: '10px 16px',
              fontSize: 'var(--text-base)',
              background: '#E0E0E0',
              color: '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              minHeight: '44px'
            }}
          >
            {isPaused ? '▶ Resume' : '⏸ Pause'}
          </button>
        )}

        <button
          onClick={handleLoop}
          disabled={btnDisabled}
          style={{
            padding: '10px 16px',
            fontSize: 'var(--text-base)',
            background: 'transparent',
            color: btnDisabled ? '#aaa' : 'var(--text-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '4px',
            cursor: btnDisabled ? 'not-allowed' : 'pointer',
            fontWeight: 500,
            opacity: btnDisabled ? 0.6 : 1,
            minHeight: '44px'
          }}
        >
          🔁 Loop
        </button>
      </div>
    </div>
  );
}
