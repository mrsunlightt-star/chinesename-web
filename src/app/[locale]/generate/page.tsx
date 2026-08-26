/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';
import { getPinyinWithTone } from '@/lib/pinyin';
import { getErrorMessage } from '@/lib/errors';
import styles from './page.module.css';

const CATEGORIES = [
  'wisdom', 'courage', 'beauty', 'nature', 'fortune', 
  'strength', 'harmony', 'elegance', 'virtue', 'art'
] as const;

type GenderKey = 'male' | 'female' | 'neutral';
type WuxingKey = 'none' | 'metal' | 'wood' | 'water' | 'fire' | 'earth';
type YinyangKey = 'none' | 'balanced' | 'yang' | 'yin';
type NameStyleKey = 'classic' | 'grand' | 'elegant' | 'modern' | 'airy' | 'gentle' | 'nature';

const GENDER_OPTIONS: Array<{ key: GenderKey }> = [
  { key: 'male' },
  { key: 'female' },
  { key: 'neutral' },
];

const WUXING_OPTIONS: WuxingKey[] = ['none', 'metal', 'wood', 'water', 'fire', 'earth'];

const YINYANG_OPTIONS: YinyangKey[] = ['none', 'balanced', 'yang', 'yin'];

/** 名字风格筛选(多选,来自 GIVEN_NAME_CHARS.nameStyles) */
const NAME_STYLE_OPTIONS: NameStyleKey[] = ['classic', 'grand', 'elegant', 'modern', 'airy', 'gentle', 'nature'];

const CATEGORY_COLORS: Record<string, string> = {
  wisdom: '#3b82f6', // Blue
  courage: '#ef4444', // Red
  beauty: '#ec4899', // Pink
  nature: '#22c55e', // Green
  fortune: '#eab308', // Yellow
  strength: '#f97316', // Orange
  harmony: '#14b8a6', // Teal
  elegance: '#8b5cf6', // Purple
  virtue: '#6366f1', // Indigo
  art: '#f43f5e', // Rose
};

const GENDER_COLORS: Record<string, string> = {
  male: '#3b82f6',
  female: '#ec4899',
  neutral: '#8b5cf6',
};

const WUXING_COLORS: Record<string, string> = {
  none: '#94a3b8',
  metal: '#94a3b8',
  wood: '#22c55e',
  water: '#3b82f6',
  fire: '#ef4444',
  earth: '#d97706',
};

const YINYANG_COLORS: Record<string, string> = {
  none: '#94a3b8',
  balanced: '#14b8a6',
  yang: '#ef4444',
  yin: '#3b82f6',
};

export default function GeneratePage() {
  const t = useTranslations('generator');
  const tCommon = useTranslations('common');
  const tResult = useTranslations('result');
  const locale = useLocale();
  const router = useRouter();
  const { user, isLoaded } = useUser();

  // 若已生成过名字且未点击重置，自动重定向到上次的名字结果页
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // 若 URL 参数指示这是从首页或相关 CTA 启动的全新命名流程，清除最新的名字缓存 ID 并阻止重定向
      if (window.location.search.includes('new=true')) {
        sessionStorage.removeItem('latestNameId');
        return;
      }
      const latestNameId = sessionStorage.getItem('latestNameId');
      if (latestNameId) {
        const hasData = sessionStorage.getItem(`name_${latestNameId}`);
        if (hasData) {
          const targetPath = locale === 'en' ? `/result/${latestNameId}` : `/${locale}/result/${latestNameId}`;
          router.replace(targetPath);
        }
      }
    }
  }, [router, locale]);
  
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male'|'female'|'neutral'>('neutral');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const errorRef = useRef<HTMLSpanElement>(null);

  // 错误提示出现时自动滚动到可视区域,避免用户在按钮下方看不到提示
  useEffect(() => {
    if (error && errorRef.current) {
      errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [error]);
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
  const [selectedStyles, setSelectedStyles] = useState<NameStyleKey[]>([]);
  // 自定义姓氏状态
  const [customSurname, setCustomSurname] = useState('');
  const [surnameStatus, setSurnameStatus] = useState<'empty' | 'valid' | 'invalid'>('empty');
  const [surnamePinyin, setSurnamePinyin] = useState('');
  const [isDev, setIsDev] = useState(false);
  const [devIsPremium, setDevIsPremium] = useState<boolean>(true);
  const [isPremiumExpanded, setIsPremiumExpanded] = useState(false);

  const [isPremiumUser, setIsPremiumUser] = useState(true);

  // 初次挂载时检测开发环境,并设置默认会员状态。
  // 必须与下面的会员状态 useEffect 合并到同一帧执行,否则会出现:
  //   isDev 初始为 false → 下面的 effect 走 else 分支 → setIsPremiumUser(false)
  //   → isDev 变 true 后该 effect 依赖未变不重跑 → isPremiumUser 卡在 false
  useEffect(() => {
    const dev = window.location.hostname === 'localhost' ||
                window.location.hostname === '127.0.0.1';
    setIsDev(dev);
    if (dev) {
      setIsPremiumUser(devIsPremium);
      if (devIsPremium) {
        localStorage.removeItem('last_gen_date');
        setError('');
      }
    } else if (isLoaded && user) {
      const premiumUntil = user.publicMetadata?.premiumUntil as number | undefined;
      const nowSec = Math.floor(Date.now() / 1000);
      setIsPremiumUser(user.publicMetadata?.isPremium === true && (!premiumUntil || nowSec < premiumUntil));
    } else {
      setIsPremiumUser(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devIsPremium, isLoaded, user]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat)
        ? prev.filter(c => c !== cat)
        : [...prev, cat].slice(0, 3)
    );
  };

  // 自定义姓氏: 客户端实时验证
  const handleSurnameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();
    setCustomSurname(value);

    if (value.length === 0) {
      setSurnameStatus('empty');
      setSurnamePinyin('');
      return;
    }
    if (value.length !== 1 || !CHINESE_SURNAMES.has(value)) {
      setSurnameStatus('invalid');
      setSurnamePinyin('');
      return;
    }
    // 有效姓氏: 查拼音用于预览(首字母大写,与 100 个详细姓氏格式一致)
    const rawPinyin = getPinyinWithTone(value);
    const capitalized = rawPinyin.charAt(0).toUpperCase() + rawPinyin.slice(1);
    setSurnameStatus('valid');
    setSurnamePinyin(capitalized !== value ? capitalized : '');
  };

  const handleGenerate = async () => {
    if (!name.trim()) {
      setError(t('form.nameError'));
      return;
    }
    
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
          count: 1,
          birthDate: isPremiumUser ? birthDate : undefined,
          wuxingPreference: isPremiumUser && wuxingPreference !== 'none' ? wuxingPreference : undefined,
          yinyangPreference: isPremiumUser && yinyangPreference !== 'none' ? yinyangPreference : undefined,
          nameStyles: isPremiumUser && selectedStyles.length > 0 ? selectedStyles : undefined,
          customSurname: isPremiumUser && surnameStatus === 'valid' ? customSurname.trim() : undefined,
          isPremium: isPremiumUser,
        })
      });

      if (!res.ok) {
        let errorMessage = 'Server error. Please try again.';
        try {
          const errorData = await res.json();
          if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch {
          // JSON 解析失败，使用通用错误提示
        }
        throw new Error(errorMessage);
      }

      const data = await res.json();

      if (data.success && data.data && data.data.length > 0) {
        const generatedNameId = data.data[0].id;
        sessionStorage.setItem(`name_${generatedNameId}`, JSON.stringify(data.data[0]));
        sessionStorage.setItem('latestNameId', generatedNameId);

        if (!isPremiumUser) {
          const todayStr = new Date().toISOString().slice(0, 10);
          localStorage.setItem('last_gen_date', todayStr);
        }

        const targetPath = locale === 'en' ? `/result/${generatedNameId}` : `/${locale}/result/${generatedNameId}`;
        router.push(targetPath);
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (err) {
      setError(getErrorMessage(err, tCommon('error')));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="container">
      <div className={`${styles.pageWrapper} editorial-layout`}>
        {/* Developer Testing Banner */}
        {isDev && (
          <div className={styles.devBanner}>
            <span className={styles.devBannerText}>
              🧪 测试工具栏 (Developer Mode): 模拟会员身份来测试高级定制起名
            </span>
            <button 
              className={styles.devBannerBtn}
              onClick={() => {
                const next = !isPremiumUser;
                setDevIsPremium(next);
              }}
            >
              {isPremiumUser ? '切换为普通用户 (Free)' : '切换为已付费会员 (Premium)'}
            </button>
          </div>
        )}

        <div className="editorial-header" style={{ textAlign: 'left', borderBottom: 'none', paddingBottom: '16px' }}>
          <span className="ghost-character" aria-hidden="true">筆</span>
          <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: '0.1em' }}>Begin Your Name · 开启命名之旅</span>
          <h1 className="editorial-title" style={{ fontSize: '2.5rem', marginTop: '16px' }}>{t('title')}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '12px', lineHeight: 1.6 }}>{t('subtitle')}</p>
        </div>
        
        <div>
          {/* Name input — calligraphy signature field */}
          <div className={styles.formGroup}>
            <label htmlFor="generate-name" className={styles.label}>{t('form.name')} · 姓名</label>
            <div className={styles.nameInputWrapper}>
              <input
                id="generate-name"
                className={styles.nameCalligraphyInput}
                placeholder={t('form.namePlaceholder')}
                value={name}
                onChange={e => { setName(e.target.value); setError(''); }}
              />
              <div className={styles.nameInputBrush} />
            </div>
            {error && <span ref={errorRef} role="alert" style={{ color: 'var(--primary-color)', fontSize: '0.85rem', marginTop: '8px', display: 'block' }}>{error}</span>}
          </div>

          {/* Gender */}
          <div className={styles.formGroup}>
            <span className={styles.label}>{t('form.gender')} · 性别</span>
            <div className={styles.radioGroup} style={{ flexWrap: 'wrap' }}>
              {GENDER_OPTIONS.map(g => (
                <Badge 
                  key={g.key}
                  variant="outline"
                  selected={gender === g.key}
                  activeColor={GENDER_COLORS[g.key]}
                  onClick={() => setGender(g.key)}
                >
                  {t(`form.genderOptions.${g.key}`)}
                </Badge>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className={styles.formGroup}>
            <span className={styles.label}>
              {t('form.meaning')} · 含义 <span className={styles.hint}>{t('form.selectLimitHint')}</span>
            </span>
            <div className={styles.categoryGrid}>
              {CATEGORIES.map(cat => (
                <Badge 
                  key={cat}
                  variant="outline"
                  selected={selectedCategories.includes(cat)}
                  activeColor={CATEGORY_COLORS[cat]}
                  onClick={() => toggleCategory(cat)}
                >
                  {t(`form.meaningCategories.${cat}`)}
                </Badge>
              ))}
            </div>
          </div>

          {/* Premium Options Panel */}
          <div className={styles.premiumDivider}>
            <div 
              className={styles.premiumToggle}
              onClick={() => setIsPremiumExpanded(!isPremiumExpanded)}
            >
              <span className={styles.premiumToggleLabel}>
                {t('form.premiumOptionsTitle')}
              </span>
              <span 
                className={styles.premiumToggleArrow}
                style={{ transform: isPremiumExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
              >
                ▼
              </span>
            </div>
            
            {isPremiumExpanded && (
              <div className={styles.premiumBody}>
                {/* Lock overlay for non-premium */}
                {!isPremiumUser && (
                  <div 
                    className={styles.premiumLock}
                    onClick={() => router.push(`/${locale}/pricing`)}
                  >
                    <div className={styles.premiumLockIcon}>🔒</div>
                    <span className={styles.premiumLockTitle}>
                      {t('form.premiumOptionsLock')}
                    </span>
                    <span className={styles.premiumLockSubtitle}>
                      {tResult('premiumCtaSubtext') || 'Starting from $1.99, one-time payment'}
                    </span>
                  </div>
                )}

                <div className={isPremiumUser ? styles.premiumFields : styles.premiumFieldsDimmed}>
                  {/* 0. Custom Surname — 会员自定义姓氏 */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className={styles.premiumFieldLabel}>
                      {t('form.customSurnameLabel')}
                    </span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.4, marginTop: '-4px' }}>
                      {t('form.customSurnameHint')}
                    </span>
                    <input
                      type="text"
                      maxLength={1}
                      value={customSurname}
                      disabled={!isPremiumUser}
                      onChange={handleSurnameChange}
                      placeholder={t('form.customSurnamePlaceholder')}
                      className={styles.premiumDateInput}
                      style={{ maxWidth: '120px' }}
                      aria-label={t('form.customSurnameLabel')}
                    />
                    {surnameStatus === 'valid' && (
                      <span style={{ color: 'var(--element-wood)', fontSize: 'var(--text-sm)' }}>
                        ✓ {customSurname}{surnamePinyin ? ` · ${surnamePinyin}` : ''}
                      </span>
                    )}
                    {surnameStatus === 'invalid' && (
                      <span style={{ color: 'var(--primary-color)', fontSize: 'var(--text-sm)' }}>
                        {t('form.customSurnameInvalid')}
                      </span>
                    )}
                  </div>

                  {/* 1. Birthday */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className={styles.premiumFieldLabel}>
                      {tResult('premium.yearLabel') || 'Year'}/{tResult('premium.monthLabel') || 'Month'}/{tResult('premium.dayLabel') || 'Day'} (Birthday)
                    </span>
                    <div className={styles.premiumDateRow}>
                      <input
                        type="number"
                        className={styles.premiumDateInput}
                        style={{ flex: 2 }}
                        placeholder={tResult('premium.yearLabel') || "Year (YYYY)"}
                        aria-label={tResult('premium.yearLabel') || "Year (YYYY)"}
                        min="1900"
                        max={new Date().getFullYear().toString()}
                        value={birthYear}
                        disabled={!isPremiumUser}
                        onChange={e => {
                          setBirthYear(e.target.value);
                          updateBirthDate(e.target.value, birthMonth, birthDay);
                        }}
                      />
                      <input
                        type="number"
                        className={styles.premiumDateInput}
                        style={{ flex: 1.5 }}
                        placeholder={tResult('premium.monthLabel') || "Month (MM)"}
                        aria-label={tResult('premium.monthLabel') || "Month (MM)"}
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
                      />
                      <input
                        type="number"
                        className={styles.premiumDateInput}
                        style={{ flex: 1.5 }}
                        placeholder={tResult('premium.dayLabel') || "Day (DD)"}
                        aria-label={tResult('premium.dayLabel') || "Day (DD)"}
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
                      />
                    </div>
                  </div>

                  {/* 2. Five Elements Preference */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className={styles.premiumFieldLabel}>
                      {t('form.wuxingPrefLabel')}
                    </span>
                    <div className={styles.radioGroup} style={{ flexWrap: 'wrap', gap: '12px' }}>
                      {WUXING_OPTIONS.map(elem => (
                        <Badge 
                          key={elem}
                          variant="default"
                          selected={wuxingPreference === elem}
                          activeColor={WUXING_COLORS[elem]}
                          onClick={isPremiumUser ? () => setWuxingPreference(elem) : undefined}
                        >
                          <span style={{ fontSize: '0.88rem' }}>
                            {elem === 'none' 
                              ? t('form.wuxingPrefOptions.none') 
                              : tResult(`elements.${elem}`) || elem}
                          </span>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* 3. Yin-Yang Preference */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className={styles.premiumFieldLabel}>
                      {t('form.yinyangPrefLabel')}
                    </span>
                    <div className={styles.radioGroup} style={{ flexWrap: 'wrap', gap: '12px' }}>
                      {YINYANG_OPTIONS.map(pref => (
                        <Badge 
                          key={pref}
                          variant="default"
                          selected={yinyangPreference === pref}
                          activeColor={YINYANG_COLORS[pref]}
                          onClick={isPremiumUser ? () => setYinyangPreference(pref) : undefined}
                        >
                          <span style={{ fontSize: '0.88rem' }}>
                            {pref === 'none'
                              ? t('form.yinyangPrefOptions.none')
                              : t(`form.yinyangPrefOptions.${pref}`) || pref}
                          </span>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* 4. Name Style — 会员按风格筛选(多选) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className={styles.premiumFieldLabel}>
                      {t('form.nameStyleLabel')}
                    </span>
                    <div className={styles.radioGroup} style={{ flexWrap: 'wrap', gap: '12px' }}>
                      {NAME_STYLE_OPTIONS.map(st => (
                        <Badge 
                          key={st}
                          variant="default"
                          selected={selectedStyles.includes(st)}
                          activeColor={CATEGORY_COLORS[st] || '#8b5cf6'}
                          onClick={isPremiumUser ? () => {
                            setSelectedStyles(prev => 
                              prev.includes(st) ? prev.filter(s => s !== st) : [...prev, st]
                            );
                          } : undefined}
                        >
                          <span style={{ fontSize: '0.88rem' }}>
                            {t(`form.nameStyleOptions.${st}`)}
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
              className={styles.generateBtn}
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
