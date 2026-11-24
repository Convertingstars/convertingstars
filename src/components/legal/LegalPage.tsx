import Image from 'next/image';
import type { CSSProperties } from 'react';

import type { Locale } from '@/lib/i18n';
import { LEGAL_PAGES, legalHtml, type LegalSlug } from '@/lib/legal';
import { t } from '@/lib/translate';
import styles from './LegalPage.module.scss';

// Light grey band with the title (Litho page title of the old site), then the text of the page.
export default function LegalPage({ slug, lang }: { slug: LegalSlug; lang: Locale }) {
  const page = LEGAL_PAGES[slug];
  // the cookie policy had a picture of a table between its two text blocks
  const [before, after] = legalHtml(slug, lang).split('<!-- cookies-table -->');

  return (
    <>
      <section className={styles.band}>
        <div className="container">
          <h1 className={styles.title}>{t(lang, page.title)}</h1>
        </div>
      </section>
      <div className={`container ${styles.body}`} style={{ '--p-gap': `${page.paragraphGap}px` } as CSSProperties}>
        {/* HTML from src/content/legal (copied from the old site, trusted) */}
        <div className={styles.text} dangerouslySetInnerHTML={{ __html: before }} />
        {after !== undefined ? (
          <>
            <Image
              src="/images/cs/2021/12/cookies-table.png"
              alt="Browser Type: Chrome https://support.google.com/chrome/answer/95647?hl=en; Firefox https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences; Opera https://help.opera.com/en/latest/security-and-privacy/; Internet Explorer https://support.microsoft.com/en-gb/help/17442/windows-internet-explorer-delete-manage-cookies; Safari https://support.apple.com/en-il/guide/safari/manage-cookies-and-website-data-sfri11471/mac; Edge https://support.microsoft.com/en-us/help/4027947/windows-delete-cookies"
              width={903}
              height={258}
              className={styles.table}
            />
            <div className={`${styles.text} ${styles.after}`} dangerouslySetInnerHTML={{ __html: after }} />
          </>
        ) : null}
      </div>
    </>
  );
}
