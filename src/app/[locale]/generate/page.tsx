"use client";

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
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
  const locale = useLocale();
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male'|'female'|'neutral'>('neutral');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) 
        ? prev.filter(c => c !== cat)
        : [...prev, cat].slice(0, 3) // Max 3 categories
    );
  };

  const handleGenerate = async () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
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
          count: 1 // Free tier generates 1 by default, or 3 for premium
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
              {t('form.meaning')} <span className={styles.hint}>(Select up to 3)</span>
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
