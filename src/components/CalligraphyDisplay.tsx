import React from 'react';

interface CalligraphyDisplayProps {
  name: string;
}

export function CalligraphyDisplay({ name }: CalligraphyDisplayProps) {
  // Use Google Fonts parameter to load only the specific characters
  // We add '印' (seal) just in case we want to use it
  const charactersToLoad = encodeURIComponent(name + '印');
  const fontUrl = `https://fonts.googleapis.com/css2?family=Zhi+Mang+Xing&text=${charactersToLoad}&display=swap`;

  return (
    <>
      <link href={fontUrl} rel="stylesheet" />
      <div style={{
        padding: '48px 24px',
        background: '#FAF9F6',
        border: '1px solid rgba(0,0,0,0.06)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'inset 0 0 20px rgba(0,0,0,0.02), var(--shadow-sm)'
      }}>
        {/* Background decorative circle */}
        <div style={{
          position: 'absolute',
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(211,47,47,0.03) 0%, rgba(255,255,255,0) 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 0
        }} />
        
        {/* Red Seal */}
        <div style={{
          position: 'absolute',
          bottom: '16px',
          right: '16px',
          width: '44px',
          height: '80px',
          border: '3px solid var(--primary-color)',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary-color)',
          opacity: 0.9,
        }}>
          <svg viewBox="0 0 40 80" width="32" height="68" fill="none" stroke="var(--primary-color)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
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
 
        {/* The Name */}
        <div 
          style={{
            fontFamily: "'Zhi Mang Xing', cursive",
            fontSize: '80px',
            color: '#111111',
            lineHeight: 1.1,
            zIndex: 1,
            textShadow: '1px 1px 2px rgba(0,0,0,0.05)',
            letterSpacing: '10px'
          }}
        >
          {name}
        </div>
      </div>
    </>
  );
}
