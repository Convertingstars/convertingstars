import Image from 'next/image';
import { Fragment, type CSSProperties } from 'react';

import ArticleDialog, { ArticleLink } from '@/components/blog/ArticleDialog';
import PageHero from '@/components/sections/PageHero';
import { ARTICLES, type Article, type Block } from '@/content/articles';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { translator } from '@/lib/translate';
import s from './blog.module.scss';

export async function generateMetadata({ params }: PageProps<'/[lang]/blog'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/blog/');
}

type Tr = (text: string) => string;

// widget paddings of the old popups, as CSS variables (desktop values; phones use their own side padding)
const spacing = (block: { top?: number; bottom?: number }) =>
  ({ '--top': `${block.top ?? 0}px`, '--bottom': `${block.bottom ?? 0}px` }) as CSSProperties;

function ArticleBlock({ block, tr }: { block: Block; tr: Tr }) {
  switch (block.type) {
    case 'p':
      return (
        <div className={s.block} style={spacing(block)}>
          <p className={s.text}>
            {block.parts.map((part, i) => (
              <Fragment key={i}>
                {i > 0 && (block.gap === 'line' ? <br /> : [<br key="a" />, <br key="b" />])}
                {tr(part)}
              </Fragment>
            ))}
          </p>
        </div>
      );
    case 'h':
      return (
        <div className={s.block} style={spacing(block)}>
          <h3 className={s.subtitle} style={block.lineHeight ? { lineHeight: `${block.lineHeight}px` } : undefined}>
            {tr(block.text)}
          </h3>
        </div>
      );
    case 'list':
      return (
        <div className={s.block} style={spacing(block)}>
          <ul className={s.list}>
            {block.items.map((item) => (
              <li key={item}>
                <Image src="/images/cs/2021/12/Group-10.svg" alt="" width={13} height={13} unoptimized className={s.marker} />
                <span>{tr(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'quote':
      return (
        <blockquote className={s.quote} style={spacing(block)}>
          <p>{tr(block.text)}</p>
        </blockquote>
      );
    case 'numbered':
      return (
        <div className={s.block} style={spacing(block)}>
          <p className={`${s.text} ${s.numbered}`}>
            {block.items.map((item, i) => (
              <Fragment key={i}>
                {i > 0 && [<br key="a" />, <br key="b" />]}
                <span className={s.number}>{`${i + 1}.`}</span> {tr(item)}
              </Fragment>
            ))}
          </p>
        </div>
      );
  }
}

function ArticlePopup({ article, tr }: { article: Article; tr: Tr }) {
  const title = article.titleLines.map(tr);
  return (
    <ArticleDialog slug={article.slug} title={title.join(' ')}>
      <header className={s.articleHeader} style={{ backgroundImage: `url(${article.header})` }}>
        <h2 className={s.articleTitle}>
          {title.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h2>
      </header>
      <div className={s.articleBody}>
        {article.blocks.map((block, i) => (
          <ArticleBlock key={i} block={block} tr={tr} />
        ))}
      </div>
    </ArticleDialog>
  );
}

export default async function BlogPage({ params }: PageProps<'/[lang]/blog'>) {
  const lang = (await params).lang as Locale;
  const tr = translator(lang);
  const [latest, ...others] = ARTICLES;

  return (
    <>
      {/* the old blog page has no picture on phones */}
      <PageHero src="/images/cs/2021/12/1920x1080-1.png" alt={`Converting Stars – ${tr('Blog')}`} scrollTo="articles" hideOnMobile />

      <section className={s.articles} id="articles">
        <div className={`container ${s.grid}`}>
          <div className={s.latest}>
            <ArticleLink slug={latest.slug} className={s.latestImage}>
              <Image {...latest.card.image} alt="" sizes="(max-width: 767px) 100vw, 540px" />
            </ArticleLink>
            <p className={s.eyebrow}>
              <ArticleLink slug={latest.slug}>{tr('the latest')}</ArticleLink>
            </p>
            <h2 className={s.latestTitle}>
              <ArticleLink slug={latest.slug}>{tr(latest.card.title)}</ArticleLink>
            </h2>
          </div>

          <ul className={s.list2}>
            {others.map((article) => (
              <li key={article.slug} className={s.card}>
                <ArticleLink slug={article.slug} className={s.cardImage}>
                  <Image {...article.card.image} alt="" sizes="192px" />
                </ArticleLink>
                <div className={s.cardText}>
                  <h2 className={s.cardTitle}>
                    <ArticleLink slug={article.slug}>{tr(article.card.title).replace(/\s*\n\s*/g, ' ')}</ArticleLink>
                  </h2>
                  {article.card.excerpt ? <p className={s.excerpt}>{tr(article.card.excerpt)}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {ARTICLES.map((article) => (
        <ArticlePopup key={article.slug} article={article} tr={tr} />
      ))}
    </>
  );
}
