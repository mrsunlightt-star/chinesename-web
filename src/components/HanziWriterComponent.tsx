'use client';

import React, { useEffect, useRef, useState } from 'react';

interface HanziWriterComponentProps {
  character: string;
}

export function HanziWriterComponent({ character }: HanziWriterComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function initWriter() {
      if (!containerRef.current) return;
      
      // Clear previous instances
      containerRef.current.innerHTML = '';
      
      try {
        const HanziWriter = (await import('hanzi-writer')).default;
        
        if (!active || !containerRef.current) return;

        writerRef.current = HanziWriter.create(containerRef.current, character, {
          width: 120,
          height: 120,
          padding: 5,
          strokeColor: '#D32F2F', // Primary brand red
          outlineColor: '#EEEEEE',
          drawingColor: '#333333',
          showOutline: true,
          // Use jsdelivr CDN for strokes data to avoid bundling massive databases
          charDataLoader: (char) => {
            return fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${char}.json`)
              .then(res => {
                if (!res.ok) {
                  throw new Error(`Character ${char} data not found on CDN`);
                }
                return res.json();
              })
              .catch(err => {
                console.error(`Error loading data for character ${char}:`, err);
                if (active) {
                  setError(true);
                  if (containerRef.current) {
                    containerRef.current.innerHTML = ''; // 清空可能残留的 canvas 框架
                  }
                }
                throw err;
              });
          }
        });
      } catch (err) {
        console.error('Failed to initialize HanziWriter:', err);
        if (active) setError(true);
      }
    }

    initWriter();

    return () => {
      active = false;
    };
  }, [character]);

  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAnimate = () => {
    if (writerRef.current) {
      setIsPaused(false);
      setIsAnimating(true);
      writerRef.current.animateCharacter({
        onComplete: () => {
          setIsAnimating(false);
        }
      });
    }
  };

  const handleLoop = () => {
    if (writerRef.current) {
      setIsPaused(false);
      setIsAnimating(true);
      writerRef.current.loopCharacterAnimation();
    }
  };

  const togglePause = () => {
    if (!writerRef.current) return;
    if (isPaused) {
      writerRef.current.resumeAnimation();
      setIsPaused(false);
    } else {
      writerRef.current.pauseAnimation();
      setIsPaused(true);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
      <div 
        ref={containerRef} 
        style={{ 
          background: '#FAF9F6', 
          border: '1px solid var(--border-color)', 
          borderRadius: 'var(--radius-sm)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.03)',
          width: '120px',
          height: '120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {error && <span style={{ fontSize: '3rem', fontFamily: 'var(--font-kaiti)' }}>{character}</span>}
      </div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={handleAnimate}
          style={{
            padding: '4px 8px',
            fontSize: '0.75rem',
            background: 'var(--primary-color)',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          ▶ Play
        </button>
        
        {isAnimating && (
          <button
            onClick={togglePause}
            style={{
              padding: '4px 8px',
              fontSize: '0.75rem',
              background: '#E0E0E0',
              color: '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {isPaused ? '▶ Resume' : '⏸ Pause'}
          </button>
        )}

        <button
          onClick={handleLoop}
          style={{
            padding: '4px 8px',
            fontSize: '0.75rem',
            background: 'transparent',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          🔁 Loop
        </button>
      </div>
    </div>
  );
}
