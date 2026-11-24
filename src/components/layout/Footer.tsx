import Image from 'next/image';
import Link from 'next/link';

import { localePath, type Locale } from '@/lib/i18n';
import { t } from '@/lib/translate';
import styles from './Footer.module.scss';

const MENU = [
  { href: '/', label: 'Home' },
  { href: '/use-cases/', label: 'Use cases' },
  { href: '/web-development/', label: 'Web development' },
  { href: '/blog/', label: 'Blog' },
];

const LEGAL = [
  { href: '/terms-and-conditions/', label: 'Terms and Conditions' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/cookie-policy/', label: 'Cookie Policy' },
];

export default function Footer({ lang }: { lang: Locale }) {
  const tr = (text: string) => t(lang, text);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <Link href={localePath(lang, '/')} aria-label="Converting Stars, home" className={styles.logo}>
            <Image src="/images/cs/2020/10/Group-80264.png" alt="Converting Stars" width={203} height={57} />
          </Link>
          <p>{tr('Affiliate CPA Network')}</p>
        </div>

        <nav className={styles.col} aria-labelledby="footer-menu">
          <h2 id="footer-menu" className={styles.title}>
            {tr('Menu')}
          </h2>
          <ul>
            {MENU.map((l) => (
              <li key={l.href}>
                <Link href={localePath(lang, l.href)}>{tr(l.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.col} aria-labelledby="footer-legal">
          <h2 id="footer-legal" className={styles.title}>
            {tr('Legal')}
          </h2>
          <ul>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={localePath(lang, l.href)}>{tr(l.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={`${styles.col} ${styles.office}`}>
          <h2 className={styles.title}>{tr('Office')}</h2>
          <address>
            <p>{tr('1 Kings Avenue, London, United Kingdom, N21 3NA, United Kingdom')}</p>
            <p className={styles.email}>
              {/* may wrap after the @ when the column is narrow (tablets) */}
              <a href="mailto:marketing@convertingstars.com">
                marketing@
                <wbr />
                convertingstars.com
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>{tr('Converting Stars LTD. All Rights Reserved. © 2025')}</p>
      </div>
    </footer>
  );
}
