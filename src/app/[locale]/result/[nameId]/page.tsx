"use client";

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { GeneratedName } from '@/lib/name-generator';
import { CalligraphyDisplay } from '@/components/CalligraphyDisplay';
import { NameAnalysis } from '@/components/NameAnalysis';
import { PinyinDisplay } from '@/components/PinyinDisplay';
import { HistoricalFigure } from '@/components/HistoricalFigure';
import { Button } from '@/components/ui/Button';
import { PremiumFeatures } from '@/components/PremiumFeatures';
import { useUser } from '@clerk/nextjs';
import { SURNAMES } from '@/data/surnames';

function SurnameOriginCard({ surname }: { surname: any }) {
  const locale = useLocale();
  const t = useTranslations('result');
  const charCode = surname.character.charCodeAt(0).toString(16);
  const targetSrc = `/images/surnames/${charCode}.webp`;
  const [hasImage, setHasImage] = useState<boolean>(true);

  useEffect(() => {
    setHasImage(true);
  }, [targetSrc]);

  const currentSurname = SURNAMES.find(s => s.character === surname.character) || surname;

  return (
    <div style={{ 
      marginBottom: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      alignItems: 'stretch'
    }}>
      {/* 姓氏代表文物/肖像图 - 上下排版，无剪裁，尽量展示原图尺寸 */}
      {hasImage && (
        <div style={{ 
          width: '100%',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
          border: '1px solid var(--border-color)',
          background: '#FAF9F6',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '16px 0'
        }}>
          <img 
            src={targetSrc} 
            alt={`${surname.character} Surname Origin`}
            onError={() => setHasImage(false)}
            style={{
              maxWidth: '90%',
              height: 'auto',
              display: 'block',
              borderRadius: '6px'
            }}
          />
        </div>
      )}

      <div>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', color: 'var(--primary-color)', fontWeight: 600 }}>
          {t('originOfSurname', { character: surname.character, pinyin: surname.pinyin })}
        </h4>
        <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6, color: 'var(--text-primary)', textAlign: 'justify' }}>
          {currentSurname.origins?.[locale] || currentSurname.origin || surname.origin}
        </p>
      </div>
    </div>
  );
}

export default function ResultPage() {
  const params = useParams();
  const nameId = params.nameId as string;
  const t = useTranslations('result');
  const tGen = useTranslations('generator.form.meaningCategories');
  const locale = useLocale();
  
  const { user, isLoaded } = useUser();
  const [data, setData] = useState<GeneratedName | null>(null);
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  
  useEffect(() => {
    // In a real app, we would fetch from the database using nameId
    // Here we load from sessionStorage
    const stored = sessionStorage.getItem(`name_${nameId}`);
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, [nameId]);

  useEffect(() => {
    if (isLoaded && user) {
      const premiumUntil = user.publicMetadata?.premiumUntil as number | undefined;
      const nowSec = Math.floor(Date.now() / 1000);
      const isPremiumUser = user.publicMetadata?.isPremium === true && (!premiumUntil || nowSec < premiumUntil);
      setIsPremium(isPremiumUser);
    }
  }, [user, isLoaded]);

  if (!data) {
    return (
      <div className="container flex-center" style={{ minHeight: '60vh' }}>
        <p>Loading...</p>
      </div>
    );
  }

  // Get Pinyin list directly from the data elements for 100% correct, separate display
  const pinyinList = [
    data.surname.pinyin,
    ...data.givenName.map(char => {
      const p = char.pinyin.toLowerCase();
      return p.charAt(0).toUpperCase() + p.slice(1);
    })
  ];

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const ogImageUrl = `/api/og?name=${encodeURIComponent(data.fullName)}&pinyin=${encodeURIComponent(pinyinList.join(' '))}&meaning=${encodeURIComponent(data.meaning)}`;

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: '800px' }}>
      {/* Developer Testing Mode Banner */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{
          background: 'rgba(211,47,47,0.08)',
          border: '1px dashed var(--primary-color)',
          borderRadius: 'var(--radius-sm)',
          padding: '12px 16px',
          marginBottom: '32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.9rem'
        }}>
          <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>
            🧪 测试工具栏 (Developer Mode): 模拟会员身份来测试分享功能
          </span>
          <button 
            onClick={() => setIsPremium(!isPremium)}
            style={{
              background: 'var(--primary-color)',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '0.85rem'
            }}
          >
            {isPremium ? '切换为普通用户 (Free)' : '切换为已付费会员 (Premium)'}
          </button>
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '8px' }}>
          {t('title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          {t('subtitle')}
        </p>
      </div>

      <div id="shareable-card" style={{ background: 'var(--glass-bg)', borderRadius: 'var(--radius-md)', padding: '40px', marginBottom: '40px', boxShadow: 'var(--shadow-md)', textAlign: 'left' }}>
        {/* 名字 & 拼音 */}
        <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: '3.5rem', color: 'var(--primary-color)', margin: 0, lineHeight: 1 }}>
            {data.fullName}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {pinyinList.map((syl, i) => (
              <span key={i} style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: 'var(--primary-color)',
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                padding: '4px 12px',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                {syl}
              </span>
            ))}
            
            <button 
              onClick={() => {
                if ('speechSynthesis' in window) {
                  // Cancel any ongoing speech first
                  window.speechSynthesis.cancel();
                  
                  const utterance = new SpeechSynthesisUtterance(data.fullName);
                  utterance.lang = 'zh-CN';
                  utterance.rate = 0.8; // 降低语速，使发音清晰且自然
                  utterance.pitch = 1.0;
                  
                  // 动态获取系统的高质量中文语音包 (如 Siri, Google Translate 或 微软晓晓)
                  const voices = window.speechSynthesis.getVoices();
                  const zhVoices = voices.filter(v => v.lang.includes('zh') || v.lang.includes('ZH'));
                  
                  // 优先选择高质量/自然语音（例如 Mac 下的 Siri Voice 或 Google/微软语音）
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
              }}
              style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary-color)',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'background 0.2s, transform 0.1s',
              }}
              aria-label="Pronounce"
              title="Pronounce"
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(211,47,47,0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-color)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* 名字解析 */}
        <div style={{ marginBottom: '32px' }}>
          <NameAnalysis data={data} t={t} />
        </div>

        {/* 书法展示 */}
        <div style={{ marginBottom: '32px' }}>
          <CalligraphyDisplay name={data.fullName} />
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '10px', fontStyle: 'italic' }}>
            {t('calligraphyCaption')}
          </p>
        </div>

        {/* Cultural Background & Surname Origin */}
        <div style={{ marginTop: '24px', borderTop: '1px dashed var(--border-color)', paddingTop: '20px' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--primary-color)' }}>
            {t('culturalBackground')}
          </h3>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '24px', color: 'var(--text-primary)', textAlign: 'justify' }}>
            {t('surnameImportance')}
          </p>
          
          <SurnameOriginCard surname={data.surname} />

          {(() => {
            const categoriesList = Array.from(new Set(data.givenName.flatMap(c => c.categories)));
            const localizedCategories = categoriesList.map(cat => tGen(cat as any) || cat).join(', ');
            const localizedElements = data.givenName.map(c => t(`elements.${c.element}` as any) || c.element).join(' & ');
            
            const culturalNote = t('culturalNoteTemplate', {
              categories: localizedCategories,
              elements: localizedElements
            });

            return (
              <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '24px' }}>
                {culturalNote}
              </p>
            );
          })()}
        </div>

        {/* Historical Figures (Moved inside the card, directly following the origin section) */}
        {data.historicalFigures && data.historicalFigures.length > 0 && (
          <div style={{ marginTop: '24px', borderTop: '1px dashed var(--border-color)', paddingTop: '24px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--primary-color)' }}>
              {t('historicalFigures')}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.historicalFigures.map((fig, i) => (
                <HistoricalFigure key={i} figure={fig} t={t} isPremium={isPremium} />
              ))}
            </div>
          </div>
        )}

        {/* Share / Action Panel — 内嵌在主卡片底部 */}
        <div style={{ marginTop: '32px', paddingTop: '32px', textAlign: 'center' }}>
          {!isPremium ? (
            // 免费用户状态：软性探索引导
            <div>
              <Link href={`/${locale}/generate`}>
                <Button size="lg" style={{ marginBottom: '24px' }}>{t('generateAnother')}</Button>
              </Link>
              
              <div style={{
                background: 'rgba(211,47,47,0.02)',
                borderLeft: '4px solid var(--primary-color)',
                borderTop: '1px solid rgba(211,47,47,0.06)',
                borderRight: '1px solid rgba(211,47,47,0.06)',
                borderBottom: '1px solid rgba(211,47,47,0.06)',
                borderRadius: 'var(--radius-sm)',
                padding: '24px 28px',
                width: '100%',
                boxSizing: 'border-box',
                textAlign: 'left',
                margin: '0 auto',
              }}>
                <h4 style={{ 
                  margin: '0 0 12px 0', 
                  fontSize: '1.15rem', 
                  color: 'var(--primary-color)', 
                  fontWeight: 600,
                  textAlign: 'left'
                }}>
                  {t('premiumBannerTitle')}
                </h4>
                <p style={{ 
                  margin: '0 0 20px 0', 
                  color: 'var(--text-primary)', 
                  fontSize: '0.93rem', 
                  lineHeight: 1.7, 
                  fontWeight: 400, 
                  whiteSpace: 'pre-line', 
                  textAlign: 'left' 
                }}>
                  {t('unlockSharing')}
                </p>
                <div style={{ textAlign: 'left' }}>
                  <Link href={`/${locale}/pricing`}>
                    <Button size="sm" style={{ 
                      fontWeight: 600,
                      padding: '10px 24px',
                    }}>
                      {t('premiumCtaButton')}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            // 已付费会员状态：分享操作
            <div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', marginBottom: '8px' }}>
                🎉 {t('share.title')}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
                {t('share.description')}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {/* Copy Link Button */}
                <Button onClick={handleCopyLink} variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                  </svg>
                  {copied ? t('share.copied') : t('share.copyLink')}
                </Button>

                {/* Download Calligraphy Card Button */}
                <a href={ogImageUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                  <Button variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    {t('share.download')}
                  </Button>
                </a>

                {/* Share to Twitter */}
                <a 
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out my Chinese name card: ${data.fullName} (${pinyinList.join(' ')})!`)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                  target="_blank" 
                  rel="noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <Button variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    X (Twitter)
                  </Button>
                </a>

                {/* Share to Facebook */}
                <a 
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                  target="_blank" 
                  rel="noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <Button variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                    </svg>
                    Facebook
                  </Button>
                </a>
              </div>
              
              <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '16px' }}>
                <Link href={`/${locale}/generate`}>
                  <span style={{ color: 'var(--primary-color)', fontWeight: 500, cursor: 'pointer' }}>
                    ← {t('generateAnother')}
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {isPremium && (
        <PremiumFeatures data={data} t={t} />
      )}
    </div>
  );
}
