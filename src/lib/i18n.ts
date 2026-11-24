// Language helpers that are safe for client components (no dictionaries here, see lib/translate.ts).
// Languages of the old site (TranslatePress): English at /, German at /de/, Italian at /it/.
export const LOCALES = ['en', 'de', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

// Labels and flags as in the TranslatePress switcher of the old site (English names in every language).
export const LOCALE_INFO: Record<Locale, { label: string; flag: string; htmlLang: string; ogLocale: string }> = {
  en: { label: 'English', flag: '/images/cs/flags/gb.png', htmlLang: 'en-US', ogLocale: 'en_US' },
  de: { label: 'German', flag: '/images/cs/flags/de_DE.png', htmlLang: 'de-DE', ogLocale: 'de_DE' },
  it: { label: 'Italian', flag: '/images/cs/flags/it_IT.png', htmlLang: 'it-IT', ogLocale: 'it_IT' },
};

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** "/use-cases/" -> "/de/use-cases/" for German; English stays unprefixed. */
export function localePath(lang: Locale, path: string): string {
  if (lang === DEFAULT_LOCALE) return path;
  return `/${lang}${path === '/' ? '/' : path}`;
}

/** Strip the language prefix and normalise the trailing slash: "/de/blog" -> "/blog/". */
export function unlocalizedPath(pathname: string): string {
  const m = pathname.match(/^\/(en|de|it)(\/.*)?$/);
  const path = m ? m[2] || '/' : pathname;
  return path.endsWith('/') ? path : `${path}/`;
}
