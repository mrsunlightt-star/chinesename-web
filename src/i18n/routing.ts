export const routing = {
  locales: ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko'],
  defaultLocale: 'en'
} as const;

export type Locale = typeof routing.locales[number];
