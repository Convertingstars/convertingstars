import Image from 'next/image';

import ScrollDown from '@/components/ui/ScrollDown';
import styles from './PageHero.module.scss';

// Hero of the old site (Revolution Slider): one picture with the title painted on it, per language.
// Full screen on desktop and tablets, a plain full-width picture on phones.
export default function PageHero({ src, alt, scrollTo, hideOnMobile }: { src: string; alt: string; scrollTo: string; hideOnMobile?: boolean }) {
  return (
    <section className={`${styles.hero} ${hideOnMobile ? styles.hideOnMobile : ''}`}>
      <Image src={src} alt={alt} fill preload sizes="100vw" className={styles.img} />
      <h1 className="sr-only">{alt}</h1>
      <ScrollDown target={scrollTo} className={styles.scroll}>
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <rect x="6.5" y="1" width="12" height="23" rx="6" />
          <line x1="12.5" y1="5.5" x2="12.5" y2="9.5" strokeLinecap="round" />
        </svg>
      </ScrollDown>
    </section>
  );
}
