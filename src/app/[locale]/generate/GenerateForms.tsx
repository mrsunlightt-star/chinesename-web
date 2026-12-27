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
  type GenerateFormCallbacks,
  type GenerateFormController,
} from './useGenerateForm';
import styles from './page.module.css';

function NameField({ form }: { form: GenerateFormController }) {
  const t = form.t;

  return (
    <div className={styles.formGroup}>
      <label htmlFor="generate-name" className={styles.label}>{t('form.name')}</label>
      <div className={styles.nameInputWrapper}>
        <input
          id="generate-name"
          className={styles.nameCalligraphyInput}
          placeholder={t('form.namePlaceholder')}
          value={form.name}
          autoComplete="given-name"
          autoCapitalize="words"
          spellCheck={false}
          onFocus={form.handleNameFocus}
          onBlur={form.handleNameBlur}
          aria-invalid={form.nameError ? true : undefined}
          aria-describedby={form.nameError ? 'generate-name-error' : undefined}
          onChange={e => {
            form.setName(e.target.value);
            form.setNameError('');
            form.setFormError('');
          }}
        />
        <div className={styles.nameInputBrush} aria-hidden="true" />
      </div>
      {form.nameError && (
        <span
          ref={form.errorRef}
          id="generate-name-error"
          role="alert"
          className={styles.fieldError}
        >
          {form.nameError}
        </span>
      )}
    </div>
  );
}

function SurnameField({ form }: { form: GenerateFormController }) {
  const t = form.t;

  return (
    <div className={styles.formGroup}>
      <label htmlFor="generate-surname" className={styles.label}>
        {t('form.customSurnameLabel')}
      </label>
      <input
        id="generate-surname"
        type="text"
        maxLength={1}
        value={form.customSurname}
        onChange={form.handleSurnameChange}
        placeholder={t('form.customSurnamePlaceholder')}
        className={styles.surnameInput}
        aria-invalid={form.surnameStatus === 'invalid' ? true : undefined}
        aria-describedby="surname-feedback"
      />
      <span id="surname-feedback" className={styles.surnameMeta}>
        {form.surnameStatus === 'valid' ? (
          <span className={styles.surnameValid}>
            ✓ {form.customSurname}{form.surnamePinyin ? ` · ${form.surnamePinyin}` : ''}
          </span>
        ) : form.surnameStatus === 'invalid' ? (
          <span className={styles.surnameInvalid}>
            {t('form.customSurnameInvalid')}
          </span>
        ) : (
          t('form.customSurnameHint')
        )}
      </span>
    </div>
  );
}

function GenderField({ form }: { form: GenerateFormController }) {
  const t = form.t;

  return (
    <div className={styles.formGroup} role="group" aria-labelledby="generate-gender-label">
      <span id="generate-gender-label" className={styles.label}>{t('form.gender')}</span>
      <div className={styles.radioGroup}>
        {GENDER_OPTIONS.map(g => (
          <Badge
            key={g.key}
            variant="outline"
            selected={form.gender === g.key}
            onClick={() => form.setGender(g.key)}
            className={styles.chip}
          >
            {t(`form.genderOptions.${g.key}`)}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function BirthdayField({ form }: { form: GenerateFormController }) {
  const t = form.t;
  const tResult = useTranslations('result');

  return (
    <div className={styles.formGroup} role="group" aria-labelledby="generate-birthday-label">
      <span id="generate-birthday-label" className={styles.label}>
        {tResult('premium.yearLabel') || 'Year'}/{tResult('premium.monthLabel') || 'Month'}/{tResult('premium.dayLabel') || 'Day'} (Birthday)
      </span>
      <div className={styles.premiumDateRow}>
        <input
          type="number"
          inputMode="numeric"
          className={styles.premiumDateInput}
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
          inputMode="numeric"
          className={styles.premiumDateInput}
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
          inputMode="numeric"
          className={styles.premiumDateInput}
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
        <span className={styles.birthdayError} role="alert">
          {t('form.birthDateInvalid')}
        </span>
      )}
    </div>
  );
}

function CategoryField({ form }: { form: GenerateFormController }) {
  const t = form.t;

  return (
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
            className={styles.chip}
          >
            {t(`form.meaningCategories.${cat}`)}
          </Badge>
        ))}
      </div>
      <p
        className={styles.limitNotice}
        role="status"
        aria-live="polite"
        data-show={form.limitNotice ? 'true' : 'false'}
      >
        {form.limitNotice ? t('maxTraits') : '\u00A0'}
      </p>
    </div>
  );
}

function WuxingField({ form }: { form: GenerateFormController }) {
  const t = form.t;
  const tResult = useTranslations('result');

  return (
    <div className={styles.formGroup} role="group" aria-labelledby="generate-wuxing-label">
      <span id="generate-wuxing-label" className={styles.label}>{t('form.wuxingPrefLabel')}</span>
      <div className={styles.categoryGrid}>
        {WUXING_OPTIONS.map(elem => (
          <Badge
            key={elem}
            variant="outline"
            selected={form.wuxingPreference === elem}
            onClick={() => form.setWuxingPreference(elem)}
            className={styles.chip}
          >
            {elem === 'none'
              ? t('form.wuxingPrefOptions.none')
              : tResult(`elements.${elem}`) || elem}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function YinyangField({ form }: { form: GenerateFormController }) {
  const t = form.t;

  return (
    <div className={styles.formGroup} role="group" aria-labelledby="generate-yinyang-label">
      <span id="generate-yinyang-label" className={styles.label}>{t('form.yinyangPrefLabel')}</span>
      <div className={styles.categoryGrid}>
        {YINYANG_OPTIONS.map(pref => (
          <Badge
            key={pref}
            variant="outline"
            selected={form.yinyangPreference === pref}
            onClick={() => form.setYinyangPreference(pref)}
            className={styles.chip}
          >
            {pref === 'none'
              ? t('form.yinyangPrefOptions.none')
              : t(`form.yinyangPrefOptions.${pref}`) || pref}
          </Badge>
        ))}
      </div>
    </div>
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
          className={styles.fieldError}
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
        {form.isGenerating ? t('form.generating') : t('submit')}
      </Button>
    </div>
  );
}

export function FreeGenerateForm({ callbacks }: { callbacks?: GenerateFormCallbacks }) {
  const form = useGenerateForm(false, callbacks);

  return (
    <form className={styles.form} onSubmit={form.handleGenerate} noValidate>
      <NameField form={form} />
      <GenderField form={form} />
      <CategoryField form={form} />
      <SubmitArea form={form} isPremium={false} />
    </form>
  );
}

export function PremiumGenerateForm({ callbacks }: { callbacks?: GenerateFormCallbacks }) {
  const form = useGenerateForm(true, callbacks);

  return (
    <form className={styles.form} onSubmit={form.handleGenerate} noValidate>
      <NameField form={form} />
      <SurnameField form={form} />
      <GenderField form={form} />
      <BirthdayField form={form} />
      <CategoryField form={form} />
      <WuxingField form={form} />
      <YinyangField form={form} />
      <SubmitArea form={form} isPremium />
    </form>
  );
}
