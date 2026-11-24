import type { Metadata } from 'next';

import { LOCALES, LOCALE_INFO, localePath, type Locale } from './i18n';

// Titles and descriptions of the old site (All in One SEO). TranslatePress left them in English
// on /de/ and /it/ too, so every language uses the same text; only the URLs and og:locale differ.
type Entry = { title: string; description?: string; type?: 'website' | 'article'; image?: string };

const SEO: Record<string, Entry> = {
  '/': {
    title: 'Converting Stars Top Affiliate Network | Global network',
    description:
      'Converting Stars is a fast-growing affiliate network for effective marketing. Join affiliate programs from our top advertisers. Fast payouts. Professional support.',
    type: 'website',
  },
  '/use-cases/': {
    title: 'Converting Stars Affiliate network | Use cases',
    description: 'We work with the Fin-Tech industry businesses. The best conditions for both webmasters and advertisers.',
  },
  '/web-development/': {
    title: 'Converting Stars | The best web development',
    description: 'What we offer: website creation, creation of online stores, landing page creation, mobile apps redesign, website redesign and much more.',
  },
  '/blog/': { title: 'Blog - Converting Stars' },
  '/terms-and-conditions/': { title: 'TERMS AND CONDITIONS - Converting Stars' },
  '/privacy-policy/': { title: 'Privacy Policy - Converting Stars' },
  '/cookie-policy/': { title: 'Cookie Policy - Converting Stars' },
};

const DEFAULT_IMAGE = { url: '/images/cs/2021/11/1024-512-1.png', width: 1024, height: 512 };

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://convertingstars.com').replace(/\/$/, '');

/** Metadata of one page in one language, with hreflang links to the other two. */
export function pageMetadata(lang: Locale, path: string): Metadata {
  const e = SEO[path];
  if (!e) return {};
  const url = (l: Locale) => `${SITE_URL}${localePath(l, path)}`;
  return {
    title: { absolute: e.title },
    description: e.description,
    alternates: {
      canonical: url(lang),
      languages: { ...Object.fromEntries(LOCALES.map((l) => [LOCALE_INFO[l].htmlLang, url(l)])), 'x-default': url('en') },
    },
    openGraph: {
      title: e.title,
      description: e.description,
      url: url(lang),
      siteName: 'Converting Stars',
      locale: LOCALE_INFO[lang].ogLocale,
      type: e.type ?? 'article',
      images: [e.image ? { url: e.image } : DEFAULT_IMAGE],
    },
    twitter: { card: 'summary_large_image' },
  };
}
