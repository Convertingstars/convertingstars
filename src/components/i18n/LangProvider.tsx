'use client';

import { createContext, useContext, type ReactNode } from 'react';

import type { Locale } from '@/lib/i18n';

// Current language and the translated UI strings (lib/translate.ts uiMessages) for client components.
const LangContext = createContext<{ lang: Locale; messages: Record<string, string> }>({ lang: 'en', messages: {} });

export function LangProvider({ lang, messages, children }: { lang: Locale; messages: Record<string, string>; children: ReactNode }) {
  return <LangContext.Provider value={{ lang, messages }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext).lang;

/** `const tr = useT(); tr('Join')` — falls back to the English text. */
export function useT() {
  const { messages } = useContext(LangContext);
  return (text: string) => messages[text] ?? text;
}
