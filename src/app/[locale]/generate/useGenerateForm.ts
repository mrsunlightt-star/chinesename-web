'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';
import { SURNAME_PINYIN } from '@/data/surname-pinyin';
import { SURNAMES } from '@/data/surnames';
import { getPinyinWithTone } from '@/lib/pinyin';
import { getErrorMessage } from '@/lib/errors';
import { localePath } from '@/lib/seo';
import type { RitualResult } from '@/components/ritual/NameRitual';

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
 * 免费/会员两套表单共用的状态与提交逻辑。
 * 组件本身只负责各自的界面结构，数据校验、免费额度、API 请求都收在这里。
 */
export function useGenerateForm(isPremiumUser: boolean) {
  const t = useTranslations('generator');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();

  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'neutral'>('neutral');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [nameError, setNameError] = useState('');
  const [formError, setFormError] = useState('');
  const errorRef = useRef<HTMLSpanElement>(null);
  const formErrorRef = useRef<HTMLSpanElement>(null);
  const [ritualOpen, setRitualOpen] = useState(false);
  const [ritualResult, setRitualResult] = useState<RitualResult | null>(null);
  const [ritualError, setRitualError] = useState<string | null>(null);
  const ritualTargetRef = useRef<string | null>(null);

  useEffect(() => {
    const target = nameError ? errorRef.current : formError ? formErrorRef.current : null;
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [nameError, formError]);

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

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat)
        ? prev.filter(c => c !== cat)
        : [...prev, cat].slice(0, 3)
    );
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

    ritualTargetRef.current = null;
    setRitualResult(null);
    setRitualError(null);
    setRitualOpen(true);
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

        ritualTargetRef.current = localePath(locale, `/result/${generatedNameId}`);
        setRitualResult({
          fullName: data.data[0].fullName,
          pinyin: data.data[0].pinyin,
        });
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (err) {
      const message = getErrorMessage(err, tCommon('error'));
      setFormError(message);
      setRitualError(message);
      setIsGenerating(false);
    }
  };

  const completeRitual = () => {
    const target = ritualTargetRef.current;
    setRitualOpen(false);
    setRitualResult(null);
    setIsGenerating(false);
    if (target) router.push(target);
  };

  const dismissRitualError = () => {
    setRitualOpen(false);
    setRitualError(null);
    setIsGenerating(false);
  };

  return {
    t,
    name, setName, nameError, setNameError,
    gender, setGender,
    selectedCategories, toggleCategory,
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
    ritualOpen, ritualResult, ritualError,
    completeRitual, dismissRitualError,
  };
}

export type GenerateFormController = ReturnType<typeof useGenerateForm>;
