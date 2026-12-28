import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { GeneratedName } from '../lib/name-generator';
import { SURNAMES } from '../data/surnames';
import { GIVEN_NAME_CHARS } from '../data/given-names';

interface NameAnalysisProps {
  data: GeneratedName;
  t: (key: string) => string;
}

export function NameAnalysis({ data, t }: NameAnalysisProps) {
  const tAll = useTranslations();
  const surnameTr = tAll.raw('surnames') as Record<string, { meaning: string; origin: string }>;
  const givenNameTr = tAll.raw('givenNames') as Record<string, { meaning: string }>;

  const [playingText, setPlayingText] = useState<string | null>(null);

  // 每次发音都 new Audio()，上一个实例没有任何引用——切到别页或重新点读时
  // 它会继续播完，两个读音叠在一起。用一个 ref 持有当前实例，播放前先停。
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  const speak = (text: string, pinyin?: string) => {
    if (playingText) return;
    
    let speechText = text;
    if (pinyin) {
      // 清洗拼音去除音调符号，如 zēng -> zeng
      const cleanP = pinyin
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z]/g, '');
        
      const POLYPHONE_CORRECTION: Record<string, Record<string, string>> = {
        '曾': { 'zeng': '增' },
        '单': { 'shan': '善', 'dan': '丹', 'chuan': '船' },
        '乐': { 'yue': '月', 'le': '勒' },
        '行': { 'xing': '形', 'hang': '航' },
        '重': { 'zhong': '众', 'chong': '虫' },
        '朝': { 'chao': '超', 'zhao': '招' },
        '长': { 'chang': '常', 'zhang': '掌' },
        '少': { 'shao': '勺' },
        '好': { 'hao': '毫' },
        '解': { 'xie': '谢', 'jie': '介' },
        '区': { 'ou': '欧', 'qu': '屈' },
        '仇': { 'qiu': '求', 'chou': '愁' },
        '查': { 'zha': '扎', 'cha': '茶' },
        '华': { 'hua': '画' },
        '朴': { 'piao': '瓢', 'pu': '普' },
        '纪': { 'ji': '己' },
        '缪': { 'miao': '庙' },
        '折': { 'she': '舌', 'zhe': '遮' },
        '尉': { 'yu': '玉', 'wei': '位' },
        '覃': { 'qin': '秦', 'tan': '谈' },
      };

      if (POLYPHONE_CORRECTION[text] && POLYPHONE_CORRECTION[text][cleanP]) {
        speechText = POLYPHONE_CORRECTION[text][cleanP];
      }
    }

    // 先停上一个，再起新的
    audioRef.current?.pause();

    setPlayingText(speechText);
    const audioUrl = `/api/tts?text=${encodeURIComponent(speechText)}`;
    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    audio.onended = () => {
      if (audioRef.current === audio) audioRef.current = null;
      setPlayingText(null);
    };

    audio.onerror = () => {
      if (audioRef.current === audio) audioRef.current = null;
      setPlayingText(null);
    };

    audio.play().catch(e => {
      console.error('Audio play failed:', e);
      if (audioRef.current === audio) audioRef.current = null;
      setPlayingText(null);
    });
  };

  const currentSurname = SURNAMES.find(s => s.character === data.surname.character) || data.surname;

  return (
    <div className="editorial-layout" style={{ marginTop: '32px' }}>
      <div className="editorial-header">
        <h3 className="editorial-title">{t('characterAnalysis')}</h3>
      </div>
      <div>
        {/* Surname Analysis */}
        <div className="editorial-grid-row">
          <div className="editorial-character-box">
            {data.surname.character}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <span style={{ fontWeight: 'var(--weight-strong)', fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', letterSpacing: 'var(--tracking-h3)' }}>{t('familyNameLabel')}</span>
              <span className="editorial-meta-pinyin">
                {data.surname.pinyin}
              </span>
              <button 
                onClick={() => speak(data.surname.character, data.surname.pinyin)}
                className="btn-pronounce"
                title={`Pronounce ${data.surname.character}`}
                aria-label={`Pronounce ${data.surname.character}`}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
              </button>
            </div>
            <p style={{ fontWeight: 'var(--weight-regular)', fontSize: 'var(--text-body)', color: 'var(--text-secondary)', lineHeight: 'var(--leading-body)' }}>
              {surnameTr?.[data.surname.character]?.meaning || currentSurname.meaning || data.surname.meaning}
            </p>
          </div>
        </div>

        {/* Given Name Analysis */}
        {data.givenName.map((char, i) => {
          const currentChar = GIVEN_NAME_CHARS.find(c => c.character === char.character) || char;
          return (
            <div key={i} className="editorial-grid-row">
              <div className="editorial-character-box">
                {char.character}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 'var(--weight-strong)', fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', letterSpacing: 'var(--tracking-h3)' }}>{t('givenNameLabel')}</span>
                  <span className="editorial-meta-pinyin">
                    {char.pinyin}
                  </span>
                  <span className="editorial-meta-tag">
                    {t(`elements.${char.element}` as `elements.${typeof char.element}`) || char.element}
                  </span>
                  {/* 笔画数: 来自 GIVEN_NAME_CHARS(含新维度),旧数据无则隐藏 */}
                  {typeof currentChar.strokeCount === 'number' && (
                    <span className="editorial-meta-tag" title={t('strokeCount')}>
                      {currentChar.strokeCount} {t('strokeCount')}
                    </span>
                  )}
                  {/* 风格标签 */}
                  {Array.isArray(currentChar.nameStyles) && currentChar.nameStyles.length > 0 && (
                    <span className="editorial-meta-tag" title={t('nameStyleLabel')}>
                      {currentChar.nameStyles.map((s: string) => t(`nameStyles.${s}`) || s).join(' · ')}
                    </span>
                  )}
                  <button 
                    onClick={() => speak(char.character, char.pinyin)}
                    className="btn-pronounce"
                    title={`Pronounce ${char.character}`}
                    aria-label={`Pronounce ${char.character}`}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    </svg>
                  </button>
                </div>
                <p style={{ fontWeight: 'var(--weight-regular)', fontSize: 'var(--text-body)', color: 'var(--text-secondary)', lineHeight: 'var(--leading-body)' }}>
                  {givenNameTr?.[char.character]?.meaning || currentChar.meaning || char.meaning}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
