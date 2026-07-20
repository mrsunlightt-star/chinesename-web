"use client";

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChangeEvent } from 'react';
import styles from './LanguageSwitcher.module.css';

const LOCALES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'pt-BR', name: 'Português (Brasil)' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'ru', name: 'Русский' },
  { code: 'ko', name: '한국어' },
  { code: 'ja', name: '日本語' },
  { code: 'lo', name: 'ພາສາລາວ' },
  { code: 'th', name: 'ไทย' },
  { code: 'ms', name: 'Bahasa Melayu' }
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function onSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    
    // 剥离当前语言前缀。如果是默认语言 en 则 pathname 直接是无前缀的
    let pathWithoutLocale = pathname;
    if (locale !== 'en') {
      pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    }
    
    // 保证首字符是 /
    if (!pathWithoutLocale.startsWith('/')) {
      pathWithoutLocale = '/' + pathWithoutLocale;
    }
    
    const query = searchParams.toString();
    const queryString = query ? '?' + query : '';
    
    // 如果选择英文(nextLocale === 'en'),直接拼接无前缀的路径
    const newPath = nextLocale === 'en'
      ? `${pathWithoutLocale}${queryString}`
      : `/${nextLocale}${pathWithoutLocale === '/' ? '' : pathWithoutLocale}${queryString}`;
    
    router.replace(newPath);
  }


  return (
    <div className={styles.container}>
      <svg className={styles.icon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
      <select 
        className={styles.select} 
        value={locale} 
        onChange={onSelectChange}
        aria-label="Select language"
      >
        {LOCALES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.name}
          </option>
        ))}
      </select>
    </div>
  );
}
