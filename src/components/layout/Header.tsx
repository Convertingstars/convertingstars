'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { PopupButton } from '@/components/popup/PopupProvider';
import { useLang, useT } from '@/components/i18n/LangProvider';
import { LOCALES, LOCALE_INFO, localePath, unlocalizedPath, type Locale } from '@/lib/i18n';
import styles from './Header.module.scss';

// pages with a light top (Litho page title band): the transparent desktop header uses dark text there
const LIGHT_TOP = ['/terms-and-conditions/', '/privacy-policy/', '/cookie-policy/'];

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/use-cases/', label: 'Use cases' },
  { href: '/web-development/', label: 'Web development' },
  { href: '/blog/', label: 'Blog' },
];

// Litho "appear on scroll up": the header scrolls away with the page and comes back
// as a white bar, fixed to the top, when the visitor scrolls up again.
function useScrollUpHeader() {
  const [state, setState] = useState<'top' | 'hidden' | 'shown'>('top');
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 150) setState('top');
      else if (y !== last.current) setState(y < last.current ? 'shown' : 'hidden');
      last.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return state;
}

function Flag({ lang }: { lang: Locale }) {
  return <Image src={LOCALE_INFO[lang].flag} alt="" width={18} height={12} unoptimized className={styles.flag} />;
}

export default function Header() {
  const lang = useLang();
  const tr = useT();
  const pathname = usePathname();
  const path = unlocalizedPath(pathname);
  const [open, setOpen] = useState(false);
  const [langsOpen, setLangsOpen] = useState(false);
  const scroll = useScrollUpHeader();

  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
  const others = LOCALES.filter((l) => l !== lang);
  const close = () => {
    setOpen(false);
    setLangsOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${LIGHT_TOP.includes(path) ? styles.light : ''} ${scroll !== 'top' ? styles.sticky : ''} ${scroll === 'shown' || open ? styles.appear : ''}`}
    >
      <div className={styles.inner}>
        <Link href={localePath(lang, '/')} className={styles.logo} aria-label="Converting Stars, home" onClick={close}>
          {/* white logo over the dark hero, dark one on the white bar */}
          <Image src="/images/cs/2020/09/225x110.svg" alt="Converting Stars" width={225} height={110} className={styles.logoLight} loading="eager" />
          <Image src="/images/cs/2020/09/Logo-CS.svg" alt="" width={915} height={258} className={styles.logoDark} loading="eager" />
        </Link>

        <nav className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(lang, item.href)}
                  className={isActive(item.href) ? styles.active : undefined}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={close}
                >
                  {tr(item.label)}
                </Link>
              </li>
            ))}
            <li className={`${styles.langs} ${langsOpen ? styles.langsOpen : ''}`}>
              <Link href={localePath(lang, path)} hrefLang={LOCALE_INFO[lang].htmlLang} onClick={close}>
                <Flag lang={lang} />
                {LOCALE_INFO[lang].label}
              </Link>
              <button
                type="button"
                className={styles.langsToggle}
                aria-label="Other languages"
                aria-expanded={langsOpen}
                onClick={() => setLangsOpen((v) => !v)}
              >
                <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
              <ul className={styles.langList}>
                {others.map((l) => (
                  <li key={l}>
                    <a href={localePath(l, path)} hrefLang={LOCALE_INFO[l].htmlLang} lang={LOCALE_INFO[l].htmlLang}>
                      <Flag lang={l} />
                      {LOCALE_INFO[l].label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </nav>

        <PopupButton popup="join" className={styles.join}>
          {tr('Join')}
        </PopupButton>

        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
