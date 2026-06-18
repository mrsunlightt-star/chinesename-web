import React from 'react';
import { useLocale } from 'next-intl';
import { GeneratedName } from '../lib/name-generator';
import { SURNAMES } from '../data/surnames';
import { GIVEN_NAME_CHARS } from '../data/given-names';

interface NameAnalysisProps {
  data: GeneratedName;
  t: (key: string) => string;
}

export function NameAnalysis({ data, t }: NameAnalysisProps) {
  const locale = useLocale();

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      
      const voices = window.speechSynthesis.getVoices();
      const zhVoices = voices.filter(v => v.lang.includes('zh') || v.lang.includes('ZH'));
      const bestVoice = zhVoices.find(v => 
        v.name.includes('Siri') || 
        v.name.includes('Google') || 
        v.name.includes('Natural') || 
        v.name.includes('Tingting') ||
        v.name.includes('Lili') ||
        v.name.includes('Microsoft')
      );
      
      if (bestVoice) {
        utterance.voice = bestVoice;
      } else if (zhVoices.length > 0) {
        utterance.voice = zhVoices[0];
      }
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const currentSurname = SURNAMES.find(s => s.character === data.surname.character) || data.surname;

  return (
    <div style={{ marginTop: '24px' }}>
      <h3 style={{ fontSize: '1.15rem', marginBottom: '12px', color: 'var(--primary-color)' }}>
        {t('characterAnalysis')}
      </h3>
      
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '8px 0' }}>
        {/* Surname Analysis */}
        <div style={{ padding: '10px 16px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{
            fontSize: '28px', 
            fontFamily: 'var(--font-kaiti)',
            color: 'var(--text-primary)',
            background: 'rgba(211,47,47,0.05)',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '6px',
            flexShrink: 0
          }}>
            {data.surname.character}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
              <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{t('familyNameLabel')}</span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {data.surname.pinyin}
                <button 
                  onClick={() => speak(data.surname.character)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '2px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary-color)',
                    borderRadius: '4px',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(211,47,47,0.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  title={`Pronounce ${data.surname.character}`}
                  aria-label={`Pronounce ${data.surname.character}`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                  </svg>
                </button>
              </span>
            </div>
            <p style={{ fontWeight: 500, marginBottom: '2px', fontSize: '0.95rem' }}>
              {currentSurname.meanings?.[locale] || currentSurname.meaning || data.surname.meaning}
            </p>
          </div>
        </div>

        {/* Given Name Analysis */}
        {data.givenName.map((char, i) => {
          const currentChar = GIVEN_NAME_CHARS.find(c => c.character === char.character) || char;
          return (
            <div key={i} style={{ padding: '10px 16px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{
                fontSize: '28px', 
                fontFamily: 'var(--font-kaiti)',
                color: 'var(--text-primary)',
                background: 'rgba(212,175,55,0.05)',
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '6px',
                flexShrink: 0
              }}>
                {char.character}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{t('givenNameLabel')}</span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {char.pinyin}
                    <button 
                      onClick={() => speak(char.character)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '2px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary-color)',
                        borderRadius: '4px',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(211,47,47,0.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      title={`Pronounce ${char.character}`}
                      aria-label={`Pronounce ${char.character}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                      </svg>
                    </button>
                  </span>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '1px 6px', 
                    borderRadius: '10px',
                    background: `var(--element-${char.element})`,
                    color: 'white'
                  }}>
                    {t(`elements.${char.element}` as any) || char.element}
                  </span>
                </div>
                <p style={{ fontWeight: 500, marginBottom: '2px', fontSize: '0.95rem' }}>
                  {currentChar.meanings?.[locale] || currentChar.meaning || char.meaning}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
