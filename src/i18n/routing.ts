export const routing = {
  locales: ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko', 'ja', 'lo', 'th', 'ms'],
  defaultLocale: 'en'
} as const;

export type Locale = typeof routing.locales[number];
