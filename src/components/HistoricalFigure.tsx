import React from 'react';
import { HistoricalFigure as HistoricalFigureType } from '../data/historical-figures';

interface HistoricalFigureProps {
  figure: HistoricalFigureType;
  t: (key: string) => string;
}

export function HistoricalFigure({ figure, t }: HistoricalFigureProps) {
  return (
    <div style={{ marginBottom: '24px', padding: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div>
          <h4 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', marginBottom: '6px', fontWeight: 600 }}>
            {figure.name} <span style={{ color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 'normal' }}>({figure.pinyin})</span>
          </h4>
          <div style={{ display: 'flex', gap: '8px', fontSize: '0.85rem' }}>
            <span style={{ background: 'rgba(211,47,47,0.05)', color: 'var(--primary-color)', padding: '2px 8px', borderRadius: '4px', fontWeight: 500 }}>
              {t('dynasty') || 'Dynasty'}: {figure.dynasty}
            </span>
            <span style={{ color: 'var(--text-secondary)' }}>{figure.era}</span>
          </div>
        </div>
      </div>
      
      <p style={{ marginBottom: '12px', fontSize: '1.05rem', lineHeight: 1.6, color: 'var(--text-primary)' }}>
        {figure.description}
      </p>
      
      <div style={{ fontSize: '0.95rem', padding: '12px 16px', background: 'var(--surface-color)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--primary-color)', lineHeight: 1.5 }}>
        <strong style={{ color: 'var(--primary-color)' }}>{t('achievement') || 'Achievement'}:</strong> {figure.achievement}
      </div>
    </div>
  );
}
