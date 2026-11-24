'use client';

import type { ReactNode } from 'react';

// "Scroll down" icon of the hero, like the old site: scrolls to the top edge of the next block's
// margin (= end of the hero) in 1s with ease-out, without adding #id to the URL.
export default function ScrollDown({ target, className, children }: { target: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      aria-label="Scroll down"
      onClick={() => {
        const el = document.getElementById(target);
        if (!el) return;
        const to = el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).marginTop);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return window.scrollTo(0, to);
        const from = window.scrollY;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1000, 1);
          window.scrollTo(0, from + (to - from) * (1 - (1 - p) * (1 - p))); // easeOutQuad
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }}
    >
      {children}
    </button>
  );
}
