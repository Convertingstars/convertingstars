'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import styles from './ArticleDialog.module.scss';

const dialogId = (slug: string) => `article-${slug}`;

function openArticle(slug: string) {
  const dialog = document.getElementById(dialogId(slug));
  if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
}

/** Card image / title that opens the article popup (like the Elementor popup links of the old site). */
export function ArticleLink({ slug, className, children }: { slug: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`#${slug}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        openArticle(slug);
      }}
    >
      {children}
    </a>
  );
}

// Article popup: a 790px white box over a dark backdrop that scrolls with its content.
// The article is rendered on the server inside the page, so search engines see it too.
// A link with #slug (e.g. /blog/#what-is-cpa-marketing) opens the article right away.
export default function ArticleDialog({ slug, title, children }: { slug: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (window.location.hash === `#${slug}`) openArticle(slug);
  }, [slug]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      id={dialogId(slug)}
      className={styles.dialog}
      aria-label={title}
      // a click on the dark area around the article closes it
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <article className={styles.box}>
        <button type="button" className={styles.close} onClick={close} aria-label="Close">
          <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true">
            <path d="M2 2l11 11M13 2L2 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
        {children}
      </article>
    </dialog>
  );
}
