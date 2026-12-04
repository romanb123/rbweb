export const SITE_URL = 'https://www.rb-app.com'

export const LOCALES = ['he', 'en', 'ru', 'th'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'he'

export const OG_LOCALE: Record<Locale, string> = {
  he: 'he_IL',
  en: 'en_US',
  ru: 'ru_RU',
  th: 'th_TH',
}

export function buildAlternates(locale: Locale, path = '', available: readonly string[] = LOCALES) {
  const languages: Record<string, string> = {}
  for (const l of available) languages[l] = `${SITE_URL}/${l}${path}`
  languages['x-default'] = `${SITE_URL}/${DEFAULT_LOCALE}${path}`
  return { canonical: `${SITE_URL}/${locale}${path}`, languages }
}
