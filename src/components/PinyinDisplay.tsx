import React from 'react';

interface PinyinDisplayProps {
  pinyin: string;
}

export function PinyinDisplay({ pinyin }: PinyinDisplayProps) {
  // Pinyin strings like "wáng xú yáng"
  const syllables = pinyin.split(' ');
  
  return (
    <div style={{ 
      display: 'flex', 
      gap: '16px', 
      justifyContent: 'center',
      marginTop: '24px'
    }}>
      {syllables.map((syl, i) => (
        <div key={i} style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'var(--surface-color)',
          border: '1px solid var(--border-color)',
          padding: '8px 16px',
          borderRadius: 'var(--radius-sm)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'var(--text-pinyin)',
            fontWeight: 'var(--weight-regular)',
            lineHeight: 'var(--leading-pinyin)',
            letterSpacing: 'var(--tracking-pinyin)',
            color: 'var(--text-strong)',
          }}>
            {syl}
          </span>
        </div>
      ))}
    </div>
  );
}
