import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko', 'ja', 'lo', 'th', 'ms'],
  defaultLocale: 'en',
  localePrefix: 'as-needed'
});

export type Locale = typeof routing.locales[number];

