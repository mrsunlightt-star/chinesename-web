/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';
import { SURNAME_PINYIN } from '@/data/surname-pinyin';
import { SURNAMES } from '@/data/surnames';
import { getPinyinWithTone } from '@/lib/pinyin';
import { PRICING, formatUsd } from '@/lib/pricing';
import { getErrorMessage } from '@/lib/errors';
import { localePath } from '@/lib/seo';
import { useAuthoritativePremium } from '@/lib/use-authoritative-premium';
import styles from './page.module.css';

const CATEGORIES = [
  'wisdom', 'courage', 'beauty', 'nature', 'fortune', 
  'strength', 'harmony', 'elegance', 'virtue', 'art'
] as const;

type GenderKey = 'male' | 'female' | 'neutral';
type WuxingKey = 'none' | 'metal' | 'wood' | 'water' | 'fire' | 'earth';
type YinyangKey = 'none' | 'balanced' | 'yang' | 'yin';

const GENDER_OPTIONS: Array<{ key: GenderKey }> = [
  { key: 'male' },
  { key: 'female' },
  { key: 'neutral' },
];

const WUXING_OPTIONS: WuxingKey[] = ['none', 'metal', 'wood', 'water', 'fire', 'earth'];

const YINYANG_OPTIONS: YinyangKey[] = ['none', 'balanced', 'yang', 'yin'];

/** 与 GIVEN_NAME_CHARS[].nameStyles 及 messages.result.nameStyles 的键一一对应 */
const NAME_STYLE_OPTIONS = ['classic', 'grand', 'elegant', 'modern', 'airy', 'gentle', 'nature'] as const;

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
  const metadataPremium = user?.publicMetadata?.isPremium === true;
  const metadataUntil = user?.publicMetadata?.premiumUntil as number | undefined;
  // metadata 落后于 D1（capture 时 Clerk 写失败）时，向服务端确认一次。
  const { serverPremium } = useAuthoritativePremium({
    isLoaded,
    userId: user?.id,
    metadataPremium,
    metadataUntil,
  });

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
          const targetPath = localePath(locale, `/result/${latestNameId}`);
          router.replace(targetPath);
        }
      }
    }
  }, [router, locale]);
  
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male'|'female'|'neutral'>('neutral');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  // 字段级错误（名字为空）与表单级错误（额度用尽 / 服务端失败）分开：
  // 前者挂在 input 的 aria-describedby 上，后者显示在提交按钮上方，
  // 避免"额度已用完"这种整体性提示跑到姓名输入框底下。
  const [nameError, setNameError] = useState('');
  const [formError, setFormError] = useState('');
  const errorRef = useRef<HTMLSpanElement>(null);
  const formErrorRef = useRef<HTMLSpanElement>(null);

  // 错误提示出现时自动滚动到可视区域
  useEffect(() => {
    const target = nameError ? errorRef.current : formError ? formErrorRef.current : null;
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [nameError, formError]);
  const [birthDate, setBirthDate] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [birthDateInvalid, setBirthDateInvalid] = useState(false);

  // 三格日期是自由输入，必须校验真实日历（2 月 31 日、13 月等要拦住），
  // 否则会把非法 birthDate 写进八字/生肖计算。
  const updateBirthDate = (y: string, m: string, d: string) => {
    if (!y || !m || !d) {
      setBirthDate('');
      setBirthDateInvalid(false);
      return;
    }
    const year = Number(y);
    const month = Number(m);
    const day = Number(d);
    const candidate = new Date(Date.UTC(year, month - 1, day));
    const isValid =
      Number.isInteger(year) && year >= 1900 &&
      candidate.getUTCFullYear() === year &&
      candidate.getUTCMonth() === month - 1 &&
      candidate.getUTCDate() === day;

    setBirthDateInvalid(!isValid);
    setBirthDate(
      isValid
        ? `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
        : ''
    );
  };

  const [wuxingPreference, setWuxingPreference] = useState<'none' | 'wood' | 'fire' | 'earth' | 'metal' | 'water'>('none');
  const [yinyangPreference, setYinyangPreference] = useState<'none' | 'yin' | 'yang' | 'balanced'>('none');
  // 名字风格（多选，任一匹配即可）。数据侧 GIVEN_NAME_CHARS 每字都带 nameStyles，
  // 文案侧 messages.result.nameStyles 7 个标签在 11 个语种里都已翻译好，
  // 但这条链路一直没有接上——选了也没有请求字段。
  const [nameStyles, setNameStyles] = useState<string[]>([]);
  // 自定义姓氏状态
  const [customSurname, setCustomSurname] = useState('');
  const [surnameStatus, setSurnameStatus] = useState<'empty' | 'valid' | 'invalid'>('empty');
  const [surnamePinyin, setSurnamePinyin] = useState('');
  const [isDev, setIsDev] = useState(false);
  const [devIsPremium, setDevIsPremium] = useState<boolean>(true);
  const [isPremiumExpanded, setIsPremiumExpanded] = useState(false);

  // 默认按「非会员」渲染：在身份/会员状态确认之前，不能先展示付费能力
  const [isPremiumUser, setIsPremiumUser] = useState(false);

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
        setFormError('');
      }
    } else if (isLoaded && user) {
      const premiumUntil = user.publicMetadata?.premiumUntil as number | undefined;
      const nowSec = Math.floor(Date.now() / 1000);
      const metadataActive =
        user.publicMetadata?.isPremium === true &&
        (!premiumUntil || nowSec < premiumUntil);
      // serverPremium 来自 /api/premium/status 的 D1 确认：
      // capture 后 metadata 还没补上时，付费用户不会被困在免费态。
      setIsPremiumUser(metadataActive || serverPremium);
    } else {
      setIsPremiumUser(false);
    }
  }, [devIsPremium, isLoaded, user, serverPremium]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat)
        ? prev.filter(c => c !== cat)
        : [...prev, cat].slice(0, 3)
    );
  };

  // 风格多选：最多 3 个（与 wt 分类一致，避免把候选池筛到空集）
  const toggleNameStyle = (style: string) => {
    setNameStyles((prev) =>
      prev.includes(style)
        ? prev.filter((s) => s !== style)
        : [...prev, style].slice(0, 3)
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
    // 姓氏读音：先查姓氏专用表，其次详情姓氏自带读音，最后才查通用表。
    // 顺序不能反——通用表给的是常用读音（解 jiě / 查 chá / 区 qū），
    // 直接拿来当姓氏拼音会得到一眼就错的罗马字。
    const detailed = SURNAMES.find((s) => s.character === value);
    const rawPinyin =
      SURNAME_PINYIN[value] ??
      detailed?.pinyin ??
      getPinyinWithTone(value);
    // 仍查不到（理论上不会发生）：判为不支持，而不是显示 ✓ 让用户以为通过了
    if (!rawPinyin || rawPinyin === value) {
      setSurnameStatus('invalid');
      setSurnamePinyin('');
      return;
    }
    setSurnameStatus('valid');
    setSurnamePinyin(rawPinyin);
  };

  /**
   * 提交入口。既供 <form onSubmit> 使用（回车可提交），
   * 也供按钮点击（type="submit" 会触发同一个路径）。
   */
  const handleGenerate = async (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    setNameError('');
    setFormError('');

    if (!name.trim()) {
      setNameError(t('form.nameError'));
      return;
    }
    
    if (!isPremiumUser) {
      const todayStr = new Date().toISOString().slice(0, 10);
      const lastGenDate = localStorage.getItem('last_gen_date');
      if (lastGenDate === todayStr) {
        setFormError(t('freeLimit'));
        return;
      }
    }
    
    setIsGenerating(true);
    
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
          nameStyles: isPremiumUser && nameStyles.length > 0 ? nameStyles : undefined,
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

        const targetPath = localePath(locale, `/result/${generatedNameId}`);
        router.push(targetPath);
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (err) {
      setFormError(getErrorMessage(err, tCommon('error')));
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
          <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: '0.1em' }}>{t('eyebrow')}</span>
          <h1 className="editorial-title" style={{ fontSize: 'var(--text-page-title)', marginTop: '16px' }}>{t('title')}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', marginTop: '12px', lineHeight: 1.6 }}>{t('subtitle')}</p>
        </div>
        
        {/* 用 <form> 承载：输入框内按 Enter 即可提交（此前只能点按钮） */}
        <form onSubmit={handleGenerate} noValidate>
          {/* Name input — calligraphy signature field */}
          <div className={styles.formGroup}>
            <label htmlFor="generate-name" className={styles.label}>{t('form.name')}</label>
            <div className={styles.nameInputWrapper}>
              <input
                id="generate-name"
                className={styles.nameCalligraphyInput}
                placeholder={t('form.namePlaceholder')}
                value={name}
                aria-invalid={nameError ? true : undefined}
                aria-describedby={nameError ? 'generate-name-error' : undefined}
                onChange={e => { setName(e.target.value); setNameError(''); setFormError(''); }}
              />
              <div className={styles.nameInputBrush} />
            </div>
            {nameError && (
              <span
                ref={errorRef}
                id="generate-name-error"
                role="alert"
                style={{ color: 'var(--primary-color)', fontSize: 'var(--text-sm)', marginTop: '8px', display: 'block' }}
              >
                {nameError}
              </span>
            )}
          </div>

          {/* Gender */}
          <div className={styles.formGroup} role="group" aria-labelledby="generate-gender-label">
            <span id="generate-gender-label" className={styles.label}>{t('form.gender')}</span>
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
          <div className={styles.formGroup} role="group" aria-labelledby="generate-category-label">
            <span id="generate-category-label" className={styles.label}>
              {t('form.meaning')} <span className={styles.hint}>{t('form.selectLimitHint')}</span>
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
            <button
              type="button"
              className={styles.premiumToggle}
              onClick={() => setIsPremiumExpanded(!isPremiumExpanded)}
              aria-expanded={isPremiumExpanded}
              aria-controls="premium-options-panel"
            >
              <span className={styles.premiumToggleLabel}>
                {t('form.premiumOptionsTitle')}
              </span>
              <span 
                className={styles.premiumToggleArrow}
                aria-hidden="true"
                style={{ transform: isPremiumExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
              >
                ▼
              </span>
            </button>
            
            {isPremiumExpanded && (
              <div className={styles.premiumBody} id="premium-options-panel">
                {/* Lock overlay for non-premium —— 必须是可聚焦的按钮，否则键盘用户到不了定价页 */}
                {!isPremiumUser && (
                  <button
                    type="button"
                    className={styles.premiumLock}
                    onClick={() => router.push(localePath(locale, '/pricing'))}
                  >
                    <span className={styles.premiumLockIcon} aria-hidden="true">🔒</span>
                    <span className={styles.premiumLockTitle}>
                      {t('form.premiumOptionsLock')}
                    </span>
                    <span className={styles.premiumLockSubtitle}>
                      {tResult('premiumCtaSubtext', {
                        price: formatUsd(PRICING.day_pass.amountCents, locale),
                      })}
                    </span>
                  </button>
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
                    {birthDateInvalid && (
                      <span role="alert" style={{ color: 'var(--primary-color)', fontSize: 'var(--text-sm)' }}>
                        {t('form.birthDateInvalid')}
                      </span>
                    )}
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
                          <span style={{ fontSize: 'var(--text-sm)' }}>
                            {elem === 'none' 
                              ? t('form.wuxingPrefOptions.none') 
                              : tResult(`elements.${elem}`) || elem}
                          </span>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* 2.5 Name Style (multi-select) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className={styles.premiumFieldLabel}>
                      {tResult('nameStyleLabel')}
                    </span>
                    <div className={styles.radioGroup} style={{ flexWrap: 'wrap', gap: '12px' }}>
                      {NAME_STYLE_OPTIONS.map((style) => (
                        <Badge
                          key={style}
                          variant="default"
                          selected={nameStyles.includes(style)}
                          activeColor="#8b5cf6"
                          onClick={isPremiumUser ? () => toggleNameStyle(style) : undefined}
                        >
                          <span style={{ fontSize: 'var(--text-sm)' }}>
                            {tResult(`nameStyles.${style}` as `nameStyles.${typeof style}`) || style}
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
                          <span style={{ fontSize: 'var(--text-sm)' }}>
                            {pref === 'none'
                              ? t('form.yinyangPrefOptions.none')
                              : t(`form.yinyangPrefOptions.${pref}`) || pref}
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
            {/* 免费额度提示只对非会员展示：付费会员看到"每天只能生成一次"是错误承诺 */}
            {!isPremiumUser && <p className={styles.limitText}>{t('freeLimit')}</p>}
            {formError && (
              <span
                ref={formErrorRef}
                role="alert"
                style={{
                  display: 'block',
                  color: 'var(--primary-color)',
                  fontSize: '0.9375rem',
                  marginBottom: '12px',
                }}
              >
                {formError}
              </span>
            )}
            <Button 
              type="submit"
              size="lg" 
              className={styles.generateBtn}
              isLoading={isGenerating}
            >
              {isGenerating ? t('form.generating') : t('form.submit')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
