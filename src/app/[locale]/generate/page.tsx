"use client";

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import styles from './page.module.css';

const CATEGORIES = [
  'wisdom', 'courage', 'beauty', 'nature', 'fortune', 
  'strength', 'harmony', 'elegance', 'virtue', 'art'
];

export default function GeneratePage() {
  const t = useTranslations('generator');
  const tCommon = useTranslations('common');
  const tResult = useTranslations('result');
  const locale = useLocale();
  const router = useRouter();
  const { user, isLoaded } = useUser();
  
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male'|'female'|'neutral'>('neutral');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');

  const updateBirthDate = (y: string, m: string, d: string) => {
    if (y && m && d) {
      const formattedMonth = m.padStart(2, '0');
      const formattedDay = d.padStart(2, '0');
      setBirthDate(`${y}-${formattedMonth}-${formattedDay}`);
    } else {
      setBirthDate('');
    }
  };

  const [wuxingPreference, setWuxingPreference] = useState<'none' | 'wood' | 'fire' | 'earth' | 'metal' | 'water'>('none');
  const [yinyangPreference, setYinyangPreference] = useState<'none' | 'yin' | 'yang' | 'balanced'>('none');
  const [devIsPremium, setDevIsPremium] = useState<boolean | null>(
    process.env.NODE_ENV === 'development' ? true : null
  );
  const [isPremiumExpanded, setIsPremiumExpanded] = useState(false);

  // 校验用户是否为活跃的付费会员 (支持一天会员及月会员的到期判断)
  let isPremiumUser = false;
  if (devIsPremium !== null) {
    isPremiumUser = devIsPremium;
  } else if (isLoaded && user) {
    const premiumUntil = user.publicMetadata?.premiumUntil as number | undefined;
    const nowSec = Math.floor(Date.now() / 1000);
    isPremiumUser = user.publicMetadata?.isPremium === true && (!premiumUntil || nowSec < premiumUntil);
  }

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) 
        ? prev.filter(c => c !== cat)
        : [...prev, cat].slice(0, 3) // Max 3 categories
    );
  };

  const handleGenerate = async () => {
    if (!name.trim()) {
      setError(t('form.nameError'));
      return;
    }
    
    // 免费及游客限流：每天仅可生成一次
    if (!isPremiumUser) {
      const todayStr = new Date().toISOString().slice(0, 10);
      const lastGenDate = localStorage.getItem('last_gen_date');
      if (lastGenDate === todayStr) {
        setError(t('freeLimit'));
        return;
      }
    }
    
    setIsGenerating(true);
    setError('');
    
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          englishName: name,
          gender,
          categories: selectedCategories,
          count: 1, // Free tier generates 1 by default, or 3 for premium
          birthDate: isPremiumUser ? birthDate : undefined,
          wuxingPreference: isPremiumUser && wuxingPreference !== 'none' ? wuxingPreference : undefined,
          yinyangPreference: isPremiumUser && yinyangPreference !== 'none' ? yinyangPreference : undefined,
        })
      });
      
      const data = await res.json();
      
      if (data.success && data.data && data.data.length > 0) {
        // Just navigate to the first result for now
        // In a real app with premium, we might show a list of options first
        const generatedNameId = data.data[0].id;
        
        // Store the result temporarily in sessionStorage so the result page can display it
        // A real app would save this to a database
        sessionStorage.setItem(`name_${generatedNameId}`, JSON.stringify(data.data[0]));
        
        // 成功生成后为免费用户记录时间戳
        if (!isPremiumUser) {
          const todayStr = new Date().toISOString().slice(0, 10);
          localStorage.setItem('last_gen_date', todayStr);
        }
        
        router.push(`/${locale}/result/${generatedNameId}`);
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (err: any) {
      setError(tCommon('error'));
      setIsGenerating(false);
    }
  };

  return (
    <div className="container">
      <div className={styles.pageWrapper}>
        {/* Developer Testing Mode Banner */}
        {process.env.NODE_ENV === 'development' && (
          <div style={{
            background: 'rgba(211,47,47,0.08)',
            border: '1px dashed var(--primary-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 16px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.9rem',
            width: '100%'
          }}>
            <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>
              🧪 测试工具栏 (Developer Mode): 模拟会员身份来测试高级定制起名
            </span>
            <button 
              onClick={() => setDevIsPremium(devIsPremium === null ? true : !devIsPremium)}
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
              {isPremiumUser ? '切换为普通用户 (Free)' : '切换为已付费会员 (Premium)'}
            </button>
          </div>
        )}

        <div className={styles.header}>
          <h1>{t('title')}</h1>
          <p>{t('subtitle')}</p>
        </div>
        
        <div className={`glass-panel ${styles.formCard}`}>
          <div className={styles.formGroup}>
            <Input 
              label={t('form.name')} 
              placeholder={t('form.namePlaceholder')}
              value={name}
              onChange={e => { setName(e.target.value); setError(''); }}
              error={error}
            />
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>{t('form.gender')}</label>
            <div className={styles.radioGroup}>
              {['male', 'female', 'neutral'].map(g => (
                <Badge 
                  key={g}
                  variant="outline"
                  selected={gender === g}
                  onClick={() => setGender(g as any)}
                  className={styles.flex1}
                >
                  <span style={{width: '100%', textAlign: 'center'}}>{t(`form.genderOptions.${g}` as any)}</span>
                </Badge>
              ))}
            </div>
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>
              {t('form.meaning')} <span className={styles.hint}>{t('form.selectLimitHint')}</span>
            </label>
            <div className={styles.categoryGrid}>
              {CATEGORIES.map(cat => (
                <Badge 
                  key={cat}
                  variant="outline"
                  selected={selectedCategories.includes(cat)}
                  onClick={() => toggleCategory(cat)}
                >
                  {t(`form.meaningCategories.${cat}` as any)}
                </Badge>
              ))}
            </div>
          </div>

          {/* 会员专属高级起名参数定制面板 */}
          <div style={{ borderTop: '1.5px dashed var(--border-color)', paddingTop: '20px', marginTop: '20px' }}>
            <div 
              onClick={() => setIsPremiumExpanded(!isPremiumExpanded)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                cursor: 'pointer',
                userSelect: 'none',
                padding: '4px 0'
              }}
            >
              <label className={styles.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-color)', fontSize: '1.05rem', fontWeight: 600, margin: 0, cursor: 'pointer' }}>
                💎 {t('form.premiumOptionsTitle')}
              </label>
              <span style={{ 
                color: 'var(--primary-color)', 
                fontSize: '0.85rem', 
                transition: 'transform 0.2s',
                transform: isPremiumExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }}>
                ▼
              </span>
            </div>
            
            {isPremiumExpanded && (
              <div style={{ position: 'relative', minHeight: '220px', marginTop: '12px' }}>
              {!isPremiumUser && (
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(255, 255, 255, 0.45)',
                  backdropFilter: 'blur(3px)',
                  WebkitBackdropFilter: 'blur(3px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  borderRadius: 'var(--radius-sm)',
                  border: '1.5px dashed rgba(211,47,47,0.2)',
                  cursor: 'pointer',
                  padding: '20px',
                  textAlign: 'center',
                  transition: 'background-color 0.2s'
                }} 
                onClick={() => router.push(`/${locale}/pricing`)}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(211,47,47,0.02)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.45)'}
                >
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>🔒</div>
                  <span style={{ fontWeight: 600, color: 'var(--primary-color)', fontSize: '0.95rem' }}>
                    {t('form.premiumOptionsLock')}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>
                    {tResult('premiumCtaSubtext') || 'Starting from $1.99, one-time payment'}
                  </span>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', opacity: isPremiumUser ? 1 : 0.4 }}>
                {/* 1. 生日选择 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    📅 {tResult('premium.yearLabel') || 'Year'}/{tResult('premium.monthLabel') || 'Month'}/{tResult('premium.dayLabel') || 'Day'} (Birthday)
                  </span>
                  <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                    {/* Year Input */}
                    <input 
                      type="number" 
                      placeholder={tResult('premium.yearLabel') || "Year (YYYY)"}
                      min="1900"
                      max={new Date().getFullYear().toString()}
                      value={birthYear}
                      disabled={!isPremiumUser}
                      onChange={e => {
                        const val = e.target.value;
                        setBirthYear(val);
                        updateBirthDate(val, birthMonth, birthDay);
                      }}
                      style={{
                        flex: 2,
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        background: 'var(--surface-color)',
                        color: 'var(--text-primary)',
                        outline: 'none',
                        fontSize: '0.95rem',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                      }}
                    />
                    
                    {/* Month Input */}
                    <input 
                      type="number" 
                      placeholder={tResult('premium.monthLabel') || "Month (MM)"}
                      min="1"
                      max="12"
                      value={birthMonth}
                      disabled={!isPremiumUser}
                      onChange={e => {
                        const val = e.target.value;
                        if (val === '' || (parseInt(val, 10) >= 1 && parseInt(val, 10) <= 12)) {
                          setBirthMonth(val);
                          updateBirthDate(birthYear, val, birthDay);
                        }
                      }}
                      style={{
                        flex: 1.5,
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        background: 'var(--surface-color)',
                        color: 'var(--text-primary)',
                        outline: 'none',
                        fontSize: '0.95rem',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                      }}
                    />

                    {/* Day Input */}
                    <input 
                      type="number" 
                      placeholder={tResult('premium.dayLabel') || "Day (DD)"}
                      min="1"
                      max="31"
                      value={birthDay}
                      disabled={!isPremiumUser}
                      onChange={e => {
                        const val = e.target.value;
                        if (val === '' || (parseInt(val, 10) >= 1 && parseInt(val, 10) <= 31)) {
                          setBirthDay(val);
                          updateBirthDate(birthYear, birthMonth, val);
                        }
                      }}
                      style={{
                        flex: 1.5,
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        background: 'var(--surface-color)',
                        color: 'var(--text-primary)',
                        outline: 'none',
                        fontSize: '0.95rem',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                {/* 2. 期望五行 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    ☯️ {t('form.wuxingPrefLabel')}
                  </span>
                  <div className={styles.radioGroup} style={{ flexWrap: 'wrap', gap: '8px' }}>
                    {['none', 'metal', 'wood', 'water', 'fire', 'earth'].map(elem => (
                      <Badge 
                        key={elem}
                        variant="outline"
                        selected={wuxingPreference === elem}
                        onClick={isPremiumUser ? () => setWuxingPreference(elem as any) : undefined}
                      >
                        <span style={{ fontSize: '0.88rem', display: 'inline-block', padding: '6px 12px' }}>
                          {elem === 'none' 
                            ? t('form.wuxingPrefOptions.none') 
                            : tResult(`elements.${elem}` as any) || elem}
                        </span>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* 3. 期望阴阳平衡 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    ⚖️ {t('form.yinyangPrefLabel')}
                  </span>
                  <div className={styles.radioGroup} style={{ flexWrap: 'wrap', gap: '8px' }}>
                    {['none', 'balanced', 'yang', 'yin'].map(pref => (
                      <Badge 
                        key={pref}
                        variant="outline"
                        selected={yinyangPreference === pref}
                        onClick={isPremiumUser ? () => setYinyangPreference(pref as any) : undefined}
                      >
                        <span style={{ fontSize: '0.88rem', display: 'inline-block', padding: '6px 12px' }}>
                          {pref === 'none'
                            ? t('form.yinyangPrefOptions.none')
                            : t(`form.yinyangPrefOptions.${pref}` as any) || pref}
                        </span>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
          
          <div className={styles.submitArea}>
            <p className={styles.limitText}>{t('freeLimit')}</p>
            <Button 
              size="lg" 
              className={styles.submitBtn}
              onClick={handleGenerate}
              isLoading={isGenerating}
            >
              {isGenerating ? t('form.generating') : t('form.submit')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
