import 'server-only';

import fs from 'node:fs';
import path from 'node:path';

import type { Locale } from './i18n';
import { t } from './translate';

export const LEGAL_PAGES = {
  'terms-and-conditions': { title: 'TERMS AND CONDITIONS', paragraphGap: 15 },
  'privacy-policy': { title: 'Privacy Policy', paragraphGap: 5 },
  'cookie-policy': { title: 'Cookie Policy', paragraphGap: 5 },
} as const;

export type LegalSlug = keyof typeof LEGAL_PAGES;

/**
 * Text of a legal page: HTML copied from the old site (src/content/legal/<slug>.html, trusted).
 * TranslatePress translated every text node on its own, so each text node is looked up in the
 * dictionary; tags and whitespace around the text stay as they are.
 */
export function legalHtml(slug: LegalSlug, lang: Locale): string {
  const html = fs.readFileSync(path.join(process.cwd(), 'src/content/legal', `${slug}.html`), 'utf8');
  if (lang === 'en') return html;
  return html.replace(/>([^<]+)</g, (match, text: string) => {
    if (!text.trim()) return match;
    const lead = text.match(/^\s*/)?.[0] ?? '';
    const trail = text.match(/\s*$/)?.[0] ?? '';
    return `>${lead}${t(lang, text.trim())}${trail}<`;
  });
}
