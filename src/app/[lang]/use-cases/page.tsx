import Image from 'next/image';
import { Fragment, type CSSProperties } from 'react';

import { PopupButton } from '@/components/popup/PopupProvider';
import PageHero from '@/components/sections/PageHero';
import ImageCarousel from '@/components/ui/ImageCarousel';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { translator } from '@/lib/translate';
import s from './use-cases.module.scss';

export async function generateMetadata({ params }: PageProps<'/[lang]/use-cases'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/use-cases/');
}

const HERO: Record<Locale, string> = {
  en: '/images/cs/2021/12/1920x1080.png',
  de: '/images/cs/2023/02/1920x1080-1.png',
  it: '/images/cs/2022/02/1920x1080-2-1.png',
};

// "Supported Traffic sources for Webmasters" is a picture with English or Italian labels;
// the German page of the old site has no such section.
const TRAFFIC: Partial<Record<Locale, { desktop: string; mobile: string }>> = {
  en: { desktop: '/images/cs/2021/12/Group-38-1.png', mobile: '/images/cs/2021/12/iPhone-13-Pro-Max-2.png' },
  it: { desktop: '/images/cs/2022/02/Group-38.png', mobile: '/images/cs/2022/02/iPhone-13-Pro-Max-2-1.png' },
};

const VERTICALS = ['Dating', 'eCommerce', 'Nutra', 'Crypto exchanges', 'Financial services providers', 'Financial education', 'EMI/EMD/Banks', 'PSP'];

// numbers 01-04 are pictures; odd ones sit left of their text, even ones right-aligned in their column
const HOW = [
  {
    img: { src: 'Group-14', width: 60, height: 66 },
    text: 'We have many advertisers and are constantly looking for new ones who post their offers to us, including a description of the product, the desired target action, the amount of payment and a summary of the advertising campaign that should bring them leads.',
  },
  {
    img: { src: 'Group-13', width: 69, height: 66 },
    text: 'We have many reliable affiliate webmasters and are constantly looking for new ones who use various channels and sources to attract traffic.',
  },
  {
    img: { src: 'Group-15', width: 71, height: 66 },
    text: 'We have Track Box software that helps us fulfil advertisers’ needs depending on their requirements, make clear reports, control the conversion rate, and create conditions to make the leads/traffic flow for both parties.',
  },
  {
    img: { src: 'Group-16', width: 74, height: 66 },
    text: 'We conduct constant analytics of the work of all webmasters, find the most effective ways of cooperation for everyone, calculate the optimal payment conditions and determine the most profitable partnership schemes for advertisers.',
  },
];

const ADVERTISERS = [
  'We provide all the necessary functionality from the technical side.',
  "We provide the required number of leads to develop the advertiser's business.",
  'We carry out traffic quality control constantly.',
  'We use the top anti-fraud systems.',
  "We can also develop promotional materials, landing pages, websites, and creatives for the advertiser's projects.",
];

const WEBMASTERS = [
  'We have many offers for different traffic sources and audiences.',
  'We provide tools for advertising campaigns, creatives, landing pages, websites.',
  'You can select multiple offers according to your needs for any time frame and budget.',
  'An integrated tracking system for the business that has just started its way in marketing.',
  'Timely payments, different payment models: RevShare, CPL, CPA, Hybrid.',
  'Referral program with an individual approach.',
];

const TOOLS = [
  { src: '/images/cs/2021/12/Group-80292.png', width: 864, height: 492 },
  { src: '/images/cs/2021/12/Group-80291.png', width: 864, height: 493 },
  { src: '/images/cs/2021/12/Group-80295.png', width: 864, height: 425 },
  { src: '/images/cs/2021/12/Group-80293.png', width: 864, height: 491 },
  { src: '/images/cs/2021/12/Group-80294.png', width: 864, height: 492 },
  { src: '/images/cs/2021/12/Group-80297.png', width: 864, height: 422 },
  { src: '/images/cs/2021/12/Group-80296.png', width: 864, height: 421 },
];

// floating 3D stars and rockets around "How Converting Stars works" (Elementor absolute positions)
const DECOR = [
  { src: '3d_render_icon-2', width: 71, height: 72, className: 'decor1' },
  { src: '3d_render_icon-7', width: 78, height: 80, className: 'decor2' },
  { src: '3d_render_icon-3', width: 29, height: 28, className: 'decor3' },
  { src: '3d_render_icon-11', width: 25, height: 27, className: 'decor4' },
  { src: '3d_render_icon-2', width: 71, height: 72, className: 'decor5' },
] as const;

function List({ items, marker }: { items: string[]; marker: 'red' | 'blue' }) {
  return (
    <ul className={s.list}>
      {items.map((item) => (
        <li key={item}>
          <Image src={`/images/cs/2021/12/${marker === 'red' ? 'Group-6' : 'Group-61'}.svg`} alt="" width={13} height={13} unoptimized className={s.marker} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function UseCasesPage({ params }: PageProps<'/[lang]/use-cases'>) {
  const lang = (await params).lang as Locale;
  const tr = translator(lang);
  const traffic = TRAFFIC[lang];

  return (
    <>
      <PageHero src={HERO[lang]} alt={`Converting Stars – ${tr('Use cases')}`} scrollTo="verticals" />

      <section className={s.verticals} id="verticals">
        <div className={`container ${s.split}`}>
          <div className={s.media}>
            <Image src="/images/cs/2021/12/Group-36.png" alt="" width={388} height={382} sizes="388px" className={s.verticalsImg} />
          </div>
          <div>
            <h2 className={s.title}>{tr('We work with such verticals:')}</h2>
            <List items={VERTICALS.map(tr)} marker="red" />
            <p className={s.note}>
              {tr('Converting Stars is a platform that unites webmasters')}
              <br />
              {tr('and advertisers to achieve mutually beneficial results for all parties.')}
            </p>
          </div>
        </div>
      </section>

      <section className={s.how}>
        <div className={`container ${s.howInner}`}>
          {DECOR.map((d) => (
            <Image
              key={d.className}
              src={`/images/cs/2021/12/${d.src}.png`}
              alt=""
              width={d.width}
              height={d.height}
              className={`${s.decor} ${s[d.className]}`}
            />
          ))}
          <p className={s.howEyebrow}>{tr('USE CASES')}</p>
          <h2 className={s.howTitle}>{tr('How Converting Stars works')}</h2>
          {[HOW.slice(0, 2), HOW.slice(2)].map((row, r) => (
            <div key={r} className={s.howRow}>
              {row.map((item, i) => (
                <Fragment key={item.img.src}>
                  <div className={`${s.howNumber} ${i === 1 ? s.howNumberRight : ''}`}>
                    <Image src={`/images/cs/2021/12/${item.img.src}.png`} alt={`0${r * 2 + i + 1}`} width={item.img.width} height={item.img.height} />
                  </div>
                  <p className={s.howText}>{tr(item.text)}</p>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={`${s.advantages} ${s.advertisers}`}>
        <div className={`container ${s.split}`}>
          <div className={s.media}>
            <Image src="/images/cs/2021/12/Group-18.png" alt="" width={570} height={569} sizes="(max-width: 767px) 100vw, 555px" className={s.advImg} />
          </div>
          <div>
            <h2 className={s.title}>
{tr('Advantages of working with Converting Stars for Advertisers:')}
            </h2>
            <List items={ADVERTISERS.map(tr)} marker="blue" />
          </div>
        </div>
      </section>

      <section className={`${s.advantages} ${s.webmasters}`}>
        <div className={`container ${s.split}`}>
          <div>
            <h2 className={`${s.title} ${s.titleWebmasters}`}>
{tr('Advantages of working with Converting Stars for Webmasters:')}
            </h2>
            <List items={WEBMASTERS.map(tr)} marker="red" />
          </div>
          <div className={s.media}>
            <Image src="/images/cs/2021/12/Group-20.png" alt="" width={578} height={577} sizes="(max-width: 767px) 100vw, 555px" className={s.advImg} />
          </div>
        </div>
      </section>

      {traffic ? (
        <section
          className={s.traffic}
          style={{ '--traffic-desktop': `url(${traffic.desktop})`, '--traffic-mobile': `url(${traffic.mobile})` } as CSSProperties}
        >
          <h2 className="sr-only">
            {tr('USE CASES')}: Supported Traffic sources for Webmasters – Social networks, Contextual, Websites, Email, Video, PPC, SEO, Push,
            Native, Mobile Apps, Banner/Teaser, Click/Popunder
          </h2>
        </section>
      ) : null}

      <section className={s.cta}>
        <div className="container">
          <h2 className={s.ctaTitle}>
            {tr('The best traffic for advertisers')}
            <br />
            {tr('and the best offers for webmasters!')}
          </h2>
          <div className={s.ctaAction}>
            <PopupButton popup="webmaster" className={s.ctaButton}>
              {tr('Start now')}
            </PopupButton>
          </div>
        </div>
      </section>

      <section className={s.tools}>
        <div className="container">
          <h2 className={s.toolsTitle}>{tr('Tools we use')}</h2>
          <ImageCarousel slides={TOOLS} alt="Track Box" />
        </div>
      </section>
    </>
  );
}
