'use client';

import { useEffect, useState } from 'react';

import styles from './BackToTop.module.scss';

// Litho "scroll top arrow": round white button in the bottom right corner, fades in after 150px
// of scrolling, scrolls back up in 800ms (jQuery "swing"). Hidden on tablets and phones like on the old site.
export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 150);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return window.scrollTo(0, 0);
    const from = window.scrollY;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / 800, 1);
      window.scrollTo(0, from * (1 - (0.5 - Math.cos(p * Math.PI) / 2)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <button type="button" className={`${styles.button} ${shown ? styles.shown : ''}`} onClick={toTop} aria-label="Back to top" tabIndex={shown ? 0 : -1}>
      {/* feather arrow-up */}
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  );
}
