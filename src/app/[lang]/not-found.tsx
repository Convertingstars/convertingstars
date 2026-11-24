import type { Metadata } from 'next';
import Link from 'next/link';

import s from './not-found.module.scss';

export const metadata: Metadata = {
  title: { absolute: 'Page not found - Converting Stars' },
};

export default function NotFound() {
  return (
    <section className={s.wrap}>
      <div className={s.inner}>
        <p className={s.eyebrow}>Ooops!</p>
        <h1 className={s.code}>404</h1>
        <p className={s.text}>This page could not be found!</p>
        <Link href="/" className={s.button}>
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
