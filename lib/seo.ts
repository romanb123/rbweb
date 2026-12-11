export const SITE_URL = 'https://www.rb-app.com'
export const LOCALES = ['he'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'he'
export const OG_LOCALE: Record<string, string> = {
  he: 'he_IL', en: 'en_US', ru: 'ru_RU', th: 'th_TH',
}

export function buildAlternates(path = '') {
  return {
    canonical: `${SITE_URL}${path}`,
  }
}
