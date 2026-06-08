import React from 'react';
import { GeneratedName } from '../lib/name-generator';

interface NameAnalysisProps {
  data: GeneratedName;
  t: (key: string) => string;
}

export function NameAnalysis({ data, t }: NameAnalysisProps) {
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
              <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>Family Name (姓)</span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{data.surname.pinyin}</span>
            </div>
            <p style={{ fontWeight: 500, marginBottom: '2px', fontSize: '0.95rem' }}>{data.surname.meaning}</p>
          </div>
        </div>

        {/* Given Name Analysis */}
        {data.givenName.map((char, i) => (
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
                <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>Given Name (名)</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{char.pinyin}</span>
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
              <p style={{ fontWeight: 500, marginBottom: '2px', fontSize: '0.95rem' }}>{char.meaning}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
