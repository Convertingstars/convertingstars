import type { MetadataRoute } from 'next';

import { LOCALES, LOCALE_INFO, localePath } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';

// Every page in the three languages, each entry with hreflang links to the other two.
const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/use-cases/', priority: 0.8 },
  { path: '/web-development/', priority: 0.8 },
  { path: '/blog/', priority: 0.7 },
  { path: '/terms-and-conditions/', priority: 0.3 },
  { path: '/privacy-policy/', priority: 0.3 },
  { path: '/cookie-policy/', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, priority }) =>
    LOCALES.map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      changeFrequency: 'monthly' as const,
      priority,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [LOCALE_INFO[l].htmlLang, `${SITE_URL}${localePath(l, path)}`])) },
    })),
  );
}
