'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

import styles from './ImageCarousel.module.scss';

type Slide = { src: string; width: number; height: number };

// Elementor image carousel of the old site ("Tools we use", "Portfolio"; Swiper with custom styles): the active
// screenshot in the middle, its neighbours half the size on both sides (desktop), autoplay every 5s
// with a 300ms slide, paused while the pointer is over it, endless loop.
export default function ImageCarousel({ slides, alt }: { slides: Slide[]; alt: string }) {
  // height of the stage: the tallest picture
  const ratio = Math.max(...slides.map((slide) => slide.height / slide.width));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const go = (step: number) => setActive((i) => (i + step + n) % n);

  // next slide 5s after the last change (manual or automatic)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % n), 5000);
    return () => clearTimeout(timer);
  }, [paused, n, active]);

  return (
    <div
      className={styles.carousel}
      style={{ '--ratio': ratio } as CSSProperties}
      data-carousel
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      // swipe / mouse drag of 40px or more turns the slides like Swiper did
      onPointerDown={(e) => (dragStart.current = e.clientX)}
      onPointerUp={(e) => {
        if (dragStart.current === null) return;
        const dx = e.clientX - dragStart.current;
        dragStart.current = null;
        dragged.current = Math.abs(dx) > 5; // a drag is not a click
        if (Math.abs(dx) >= 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className={styles.stage}>
        {slides.map((slide, i) => {
          // position relative to the active slide, -3..3 (endless loop)
          let offset = (i - active + n) % n;
          if (offset > n / 2) offset -= n;
          const pos = offset === 0 ? 'active' : offset === -1 ? 'prev' : offset === 1 ? 'next' : offset < 0 ? 'before' : 'after';
          return (
            <div
              key={slide.src}
              className={`${styles.slide} ${styles[pos]}`}
              data-pos={pos}
              aria-hidden={offset !== 0 || undefined}
              // a click on a side picture brings it to the middle, a click on the middle one shows the next
              onClick={() => {
                if (dragged.current) return;
                if (offset === 0) go(1);
                else if (Math.abs(offset) === 1) go(offset);
              }}
            >
              <div className={styles.frame}>
                <Image src={slide.src} alt={offset === 0 ? alt : ''} width={slide.width} height={slide.height} sizes="(max-width: 767px) 100vw, 548px" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
