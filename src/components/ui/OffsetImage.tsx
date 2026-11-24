'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import styles from './OffsetImage.module.scss';

const EVENT = 'offset-image-appear';

// Litho "image offset shadow": the picture fades in and moves 10px right / 20px up.
// Like on the old site, the first picture that scrolls into view starts the animation of all of them
// (so the second one has usually finished before it is seen).
export default function OffsetImage({ src, width, height, sizes }: { src: string; width: number; height: number; sizes: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const activate = () => setActive(true);
    window.addEventListener(EVENT, activate);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.dispatchEvent(new Event(EVENT));
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener(EVENT, activate);
    };
  }, []);

  return (
    <div ref={ref} className={`${styles.wrap} ${active ? styles.active : ''}`}>
      <Image src={src} alt="" width={width} height={height} sizes={sizes} className={styles.img} />
    </div>
  );
}
