"use client";

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { ChangeEvent } from 'react';
import { Globe } from 'lucide-react';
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

  function onSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    
    // Strip current locale from pathname and replace with new
    const pathWithoutLocale = pathname.replace(`/${locale}`, '');
    const newPath = `/${nextLocale}${pathWithoutLocale || '/'}`;
    
    router.replace(newPath);
  }

  return (
    <div className={styles.container}>
      <Globe className={styles.icon} size={18} />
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
