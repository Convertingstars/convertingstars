'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';

import styles from './FlipCard.module.scss';

// Litho flip box of the old site: the front is a picture with the title at the bottom; on hover
// (tap on touch screens) the card turns over to a coloured back with an avatar, text and a button.
export default function FlipCard({
  front,
  color,
  avatar,
  title,
  text,
  children,
}: {
  /** front picture, shown with background-size: contain */
  front: string;
  /** colour of the back side */
  color: string;
  avatar: string;
  title: string;
  text: string;
  /** action on the back side ("Join") */
  children?: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`${styles.card} ${flipped ? styles.flipped : ''}`}
      tabIndex={0}
      onClick={() => {
        if (window.matchMedia('(hover: none)').matches) setFlipped((v) => !v);
      }}
    >
      <div className={styles.front} style={{ backgroundImage: `url(${front})` }}>
        <h3 className={styles.frontTitle}>{title}</h3>
      </div>
      <div className={styles.back} style={{ backgroundColor: color }} aria-hidden={!flipped || undefined}>
        <div className={styles.backInner}>
          <Image src={avatar} alt="" width={560} height={560} sizes="65px" className={styles.avatar} />
          <p className={styles.backTitle}>{title}</p>
          <p className={styles.text}>{text}</p>
          {children ? (
            <div className={styles.action} onClick={(e) => e.stopPropagation()}>
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
