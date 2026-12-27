'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';
import { SURNAME_PINYIN } from '@/data/surname-pinyin';
import { SURNAMES } from '@/data/surnames';
import type { GeneratedName } from '@/lib/name-generator';
import { getPinyinWithTone } from '@/lib/pinyin';
import { getErrorMessage } from '@/lib/errors';
import { localePath } from '@/lib/seo';

export const CATEGORIES = [
  'wisdom', 'courage', 'beauty', 'nature', 'fortune',
  'strength', 'harmony', 'elegance', 'virtue', 'art',
] as const;

export const GENDER_OPTIONS: Array<{ key: 'male' | 'female' | 'neutral' }> = [
  { key: 'male' },
  { key: 'female' },
  { key: 'neutral' },
];

export const WUXING_OPTIONS = ['none', 'metal', 'wood', 'water', 'fire', 'earth'] as const;

export const YINYANG_OPTIONS = ['none', 'balanced', 'yang', 'yin'] as const;

/**
 * 寓意类目 → 候选字（每类 2 字）。
 * 选中寓意时在命名册上方以淡墨浮现约 1.2s，表示先生心里有了字。
 */
export const CATEGORY_CANDIDATES: Record<string, readonly [string, string]> = {
  wisdom: ['慧', '澄'],
  courage: ['勇', '毅'],
  beauty: ['婉', '雅'],
  nature: ['岚', '汀'],
  fortune: ['福', '泽'],
  strength: ['毅', '岳'],
  harmony: ['安', '宁'],
  elegance: ['韵', '秀'],
  virtue: ['德', '谦'],
  art: ['墨', '韵'],
};

export interface GenerateFormCallbacks {
  /** 校验通过、即将发请求的同一刻调用（用于并行播放先生动作视频） */
  onStart?: () => void;
  /** 生成成功：target 为结果页路径，data 为生成结果 */
  onSuccess?: (target: string, data: GeneratedName) => void;
  /** 生成失败（hook 内已写入 formError） */
  onError?: () => void;
  /** 英文名输入框聚焦/失焦（油灯微亮 + 倾听提示） */
  onListeningChange?: (listening: boolean) => void;
  /** 选中一个新的寓意类目（用于候选字浮现） */
  onCategoryAdd?: (category: string) => void;
}

/**
 * 免费/会员两套表单共用的状态与提交逻辑。
 * 组件本身只负责各自的界面结构，数据校验、免费额度、API 请求都收在这里。
 */
export function useGenerateForm(
  isPremiumUser: boolean,
  callbacks?: GenerateFormCallbacks
) {
  const t = useTranslations('generator');
  const tCommon = useTranslations('common');
  const locale = useLocale();

  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'neutral'>('neutral');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [nameError, setNameError] = useState('');
  const [formError, setFormError] = useState('');
  const [limitNotice, setLimitNotice] = useState(false);
  const errorRef = useRef<HTMLSpanElement>(null);
  const formErrorRef = useRef<HTMLSpanElement>(null);
  const limitTimerRef = useRef<number | null>(null);
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  useEffect(() => {
    const target = nameError ? errorRef.current : formError ? formErrorRef.current : null;
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [nameError, formError]);

  useEffect(() => {
    return () => {
      if (limitTimerRef.current) window.clearTimeout(limitTimerRef.current);
    };
  }, []);

  // 会员专属字段
  const [birthDate, setBirthDate] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [birthDateInvalid, setBirthDateInvalid] = useState(false);
  const [wuxingPreference, setWuxingPreference] = useState<'none' | 'wood' | 'fire' | 'earth' | 'metal' | 'water'>('none');
  const [yinyangPreference, setYinyangPreference] = useState<'none' | 'yin' | 'yang' | 'balanced'>('none');
  const [customSurname, setCustomSurname] = useState('');
  const [surnameStatus, setSurnameStatus] = useState<'empty' | 'valid' | 'invalid'>('empty');
  const [surnamePinyin, setSurnamePinyin] = useState('');

  // 寓意最多选 3 个；选满后再点未选项给出轻提示，不再静默截断。
  const toggleCategory = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(prev => prev.filter(c => c !== cat));
      return;
    }
    if (selectedCategories.length >= 3) {
      setLimitNotice(true);
      if (limitTimerRef.current) window.clearTimeout(limitTimerRef.current);
      limitTimerRef.current = window.setTimeout(() => setLimitNotice(false), 1600);
      return;
    }
    callbacksRef.current?.onCategoryAdd?.(cat);
    setSelectedCategories(prev => [...prev, cat]);
  };

  const handleNameFocus = () => {
    callbacksRef.current?.onListeningChange?.(true);
  };

  const handleNameBlur = () => {
    callbacksRef.current?.onListeningChange?.(false);
  };

  // 三格日期是自由输入，必须校验真实日历（2 月 31 日、13 月等要拦住）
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

  // 自定义姓氏：客户端实时验证，服务端还会再校验一次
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
    const detailed = SURNAMES.find((s) => s.character === value);
    const rawPinyin =
      SURNAME_PINYIN[value] ??
      detailed?.pinyin ??
      getPinyinWithTone(value);
    if (!rawPinyin || rawPinyin === value) {
      setSurnameStatus('invalid');
      setSurnamePinyin('');
      return;
    }
    setSurnameStatus('valid');
    setSurnamePinyin(rawPinyin);
  };

  const handleGenerate = async (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    setFormError('');
    setNameError('');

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

    // 校验通过的同一刻通知页面：先生开始动作、API 并行发出，不再等接口成功才播。
    callbacksRef.current?.onListeningChange?.(false);
    callbacksRef.current?.onStart?.();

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
        const generated: GeneratedName = data.data[0];
        const generatedNameId = generated.id;
        sessionStorage.setItem(`name_${generatedNameId}`, JSON.stringify(generated));
        sessionStorage.setItem('latestNameId', generatedNameId);

        if (!isPremiumUser) {
          const todayStr = new Date().toISOString().slice(0, 10);
          localStorage.setItem('last_gen_date', todayStr);
        }

        const target = localePath(locale, `/result/${generatedNameId}`);
        setIsGenerating(false);
        callbacksRef.current?.onSuccess?.(target, generated);
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (err) {
      const message = getErrorMessage(err, tCommon('error'));
      setFormError(message);
      setIsGenerating(false);
      callbacksRef.current?.onError?.();
    }
  };

  return {
    t,
    name, setName, nameError, setNameError,
    handleNameFocus, handleNameBlur,
    gender, setGender,
    selectedCategories, toggleCategory,
    limitNotice,
    isGenerating, formError, setFormError,
    errorRef, formErrorRef,
    birthDate, birthYear, setBirthYear,
    birthMonth, setBirthMonth,
    birthDay, setBirthDay,
    birthDateInvalid, updateBirthDate,
    wuxingPreference, setWuxingPreference,
    yinyangPreference, setYinyangPreference,
    customSurname, surnameStatus, surnamePinyin, handleSurnameChange,
    handleGenerate,
  };
}

export type GenerateFormController = ReturnType<typeof useGenerateForm>;
