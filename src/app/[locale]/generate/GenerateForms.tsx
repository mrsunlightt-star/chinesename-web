'use client';

import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  CATEGORIES,
  GENDER_OPTIONS,
  WUXING_OPTIONS,
  YINYANG_OPTIONS,
  useGenerateForm,
  type GenerateFormController,
} from './useGenerateForm';
import styles from './page.module.css';

/** 免费与会员共用的基础字段：英文名、性别、寓意分类 */
function BaseFields({ form }: { form: GenerateFormController }) {
  const t = form.t;

  return (
    <>
      <div className={styles.formGroup}>
        <label htmlFor="generate-name" className={styles.label}>{t('form.name')}</label>
        <div className={styles.nameInputWrapper}>
          <input
            id="generate-name"
            className={styles.nameCalligraphyInput}
            placeholder={t('form.namePlaceholder')}
            value={form.name}
            aria-invalid={form.nameError ? true : undefined}
            aria-describedby={form.nameError ? 'generate-name-error' : undefined}
            onChange={e => {
              form.setName(e.target.value);
              form.setNameError('');
              form.setFormError('');
            }}
          />
          <div className={styles.nameInputBrush} />
        </div>
        {form.nameError && (
          <span
            ref={form.errorRef}
            id="generate-name-error"
            role="alert"
            style={{ color: 'var(--primary-color)', fontSize: 'var(--text-sm)', marginTop: '8px', display: 'block' }}
          >
            {form.nameError}
          </span>
        )}
      </div>

      <div className={styles.formGroup} role="group" aria-labelledby="generate-gender-label">
        <span id="generate-gender-label" className={styles.label}>{t('form.gender')}</span>
        <div className={styles.radioGroup} style={{ flexWrap: 'wrap' }}>
          {GENDER_OPTIONS.map(g => (
            <Badge
              key={g.key}
              variant="outline"
              selected={form.gender === g.key}
              onClick={() => form.setGender(g.key)}
            >
              {t(`form.genderOptions.${g.key}`)}
            </Badge>
          ))}
        </div>
      </div>

      <div className={styles.formGroup} role="group" aria-labelledby="generate-category-label">
        <span id="generate-category-label" className={styles.label}>
          {t('form.meaning')} <span className={styles.hint}>{t('form.selectLimitHint')}</span>
        </span>
        <div className={styles.categoryGrid}>
          {CATEGORIES.map(cat => (
            <Badge
              key={cat}
              variant="outline"
              selected={form.selectedCategories.includes(cat)}
              onClick={() => form.toggleCategory(cat)}
            >
              {t(`form.meaningCategories.${cat}`)}
            </Badge>
          ))}
        </div>
      </div>
    </>
  );
}

function SubmitArea({ form, isPremium }: { form: GenerateFormController; isPremium: boolean }) {
  const t = form.t;

  return (
    <div className={styles.submitArea}>
      {!isPremium && <p className={styles.limitText}>{t('freeLimit')}</p>}
      {form.formError && (
        <span
          ref={form.formErrorRef}
          role="alert"
          style={{
            display: 'block',
            color: 'var(--primary-color)',
            fontSize: '0.9375rem',
            marginBottom: '12px',
          }}
        >
          {form.formError}
        </span>
      )}
      <Button
        type="submit"
        size="lg"
        className={styles.generateBtn}
        isLoading={form.isGenerating}
      >
        {form.isGenerating ? t('form.generating') : t('form.submit')}
      </Button>
    </div>
  );
}

export function FreeGenerateForm() {
  const form = useGenerateForm(false);

  return (
    <form onSubmit={form.handleGenerate} noValidate>
      <BaseFields form={form} />
      <SubmitArea form={form} isPremium={false} />
    </form>
  );
}

export function PremiumGenerateForm() {
  const form = useGenerateForm(true);
  const t = form.t;
  const tResult = useTranslations('result');

  return (
    <form onSubmit={form.handleGenerate} noValidate>
      <BaseFields form={form} />

      <div className={styles.premiumDivider}>
        <h2 className={styles.premiumSectionTitle}>
          {t('form.premiumOptionsTitle')}
        </h2>
        <div className={styles.premiumFields}>
          {/* 0. Custom Surname */}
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
              value={form.customSurname}
              onChange={form.handleSurnameChange}
              placeholder={t('form.customSurnamePlaceholder')}
              className={styles.premiumDateInput}
              style={{ maxWidth: '120px' }}
              aria-label={t('form.customSurnameLabel')}
            />
            {form.surnameStatus === 'valid' && (
              <span style={{ color: 'var(--element-wood)', fontSize: 'var(--text-sm)' }}>
                ✓ {form.customSurname}{form.surnamePinyin ? ` · ${form.surnamePinyin}` : ''}
              </span>
            )}
            {form.surnameStatus === 'invalid' && (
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
                placeholder={tResult('premium.yearLabel') || 'Year (YYYY)'}
                aria-label={tResult('premium.yearLabel') || 'Year (YYYY)'}
                min="1900"
                max={new Date().getFullYear().toString()}
                value={form.birthYear}
                onChange={e => {
                  form.setBirthYear(e.target.value);
                  form.updateBirthDate(e.target.value, form.birthMonth, form.birthDay);
                }}
              />
              <input
                type="number"
                className={styles.premiumDateInput}
                style={{ flex: 1.5 }}
                placeholder={tResult('premium.monthLabel') || 'Month (MM)'}
                aria-label={tResult('premium.monthLabel') || 'Month (MM)'}
                min="1"
                max="12"
                value={form.birthMonth}
                onChange={e => {
                  const val = e.target.value;
                  if (val === '' || (parseInt(val, 10) >= 1 && parseInt(val, 10) <= 12)) {
                    form.setBirthMonth(val);
                    form.updateBirthDate(form.birthYear, val, form.birthDay);
                  }
                }}
              />
              <input
                type="number"
                className={styles.premiumDateInput}
                style={{ flex: 1.5 }}
                placeholder={tResult('premium.dayLabel') || 'Day (DD)'}
                aria-label={tResult('premium.dayLabel') || 'Day (DD)'}
                min="1"
                max="31"
                value={form.birthDay}
                onChange={e => {
                  const val = e.target.value;
                  if (val === '' || (parseInt(val, 10) >= 1 && parseInt(val, 10) <= 31)) {
                    form.setBirthDay(val);
                    form.updateBirthDate(form.birthYear, form.birthMonth, val);
                  }
                }}
              />
            </div>
            {form.birthDateInvalid && (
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
                  selected={form.wuxingPreference === elem}
                  onClick={() => form.setWuxingPreference(elem)}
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
                  selected={form.yinyangPreference === pref}
                  onClick={() => form.setYinyangPreference(pref)}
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

      <SubmitArea form={form} isPremium />
    </form>
  );
}
