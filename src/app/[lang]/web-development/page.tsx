import Image from 'next/image';
import type { CSSProperties } from 'react';

import ContactForm from '@/components/forms/ContactForm';
import PageHero from '@/components/sections/PageHero';
import ImageCarousel from '@/components/ui/ImageCarousel';
import Reveal from '@/components/ui/Reveal';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { translator } from '@/lib/translate';
import s from './web-development.module.scss';

export async function generateMetadata({ params }: PageProps<'/[lang]/web-development'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/web-development/');
}

// The old site has English and Italian pictures only; the German page uses the English ones
// (on the old /de/ page these blocks were simply missing).
const PICTURES = {
  en: {
    hero: '/images/cs/2021/12/1920x1080-2.png',
    offer: { desktop: '/images/cs/2021/12/Group-80274-1.png', mobile: '/images/cs/2021/12/iPhone-13-Pro-Max-1.png' },
    whyUs: { desktop: '/images/cs/2021/12/Group-80278-2.png', mobile: '/images/cs/2021/12/iPhone-13-Pro-Max-3.png' },
  },
  it: {
    hero: '/images/cs/2022/02/1920x1080-3.png',
    offer: { desktop: '/images/cs/2022/02/Group-80298.png', mobile: '/images/cs/2022/02/iPhone-13-Pro-Max-1.png' },
    whyUs: { desktop: '/images/cs/2022/02/Group-80299.png', mobile: '/images/cs/2022/02/iPhone-13-Pro-Max-3.png' },
  },
};

const SERVICES = [
  {
    title: 'Creation and design of UX / UI interfaces',
    text: 'With the help of creative concepts and website design, we give our clients a powerful tool for sustainable competitive advantage.',
  },
  {
    title: 'Concept creation and web development',
    text: 'We will research your business sphere to develop and create a website that strengthens your brand and attracts customers.',
  },
  {
    title: 'Technical support for web projects',
    text: 'We support all projects during and after delivery at all stages of work. We want to keep clients’ websites running efficiently and help your business grow even after the project is completed.',
  },
];

const PORTFOLIO = [
  'Group-80284',
  'Group-80283',
  'Group-80282',
  'Group-80281',
  'Group-80280',
  'Group-80279',
  'Frame-2-1',
  'screenshot-stabines-se.com-2021.12-1',
  'screenshot-smmartdigital.com-2021.12-1',
  'screenshot-nexti.team-2021.12',
  'screenshot-green-leaf.dev-2021.12-1',
  'Group-80288',
  'Group-80286',
  'Group-80287',
].map((name) => ({ src: `/images/cs/2021/12/${name}.png`, width: 1920, height: name === 'Group-80283' ? 880 : 937 }));

// Section that is just a picture with the texts painted on it (desktop and phone versions)
function PictureSection({ pictures, className, label }: { pictures: { desktop: string; mobile: string }; className: string; label: string }) {
  return (
    <section
      className={`${s.picture} ${className}`}
      style={{ '--picture-desktop': `url(${pictures.desktop})`, '--picture-mobile': `url(${pictures.mobile})` } as CSSProperties}
    >
      <h2 className="sr-only">{label}</h2>
    </section>
  );
}

export default async function WebDevelopmentPage({ params }: PageProps<'/[lang]/web-development'>) {
  const lang = (await params).lang as Locale;
  const tr = translator(lang);
  const pictures = PICTURES[lang === 'it' ? 'it' : 'en'];

  return (
    <>
      <PageHero src={pictures.hero} alt={`Converting Stars – ${tr('Web development')}`} scrollTo="intro" />

      <section className={s.intro} id="intro">
        <div className={`container ${s.introGrid}`}>
          <Image src="/images/cs/2021/12/Group-80273.png" alt="" width={225} height={127} className={s.introImg} />
          <h2 className={s.introTitle}>
            {tr('Converting Stars does not just develop websites -')}
            <br />
            {tr('we create effective tools for growing your business.')}
          </h2>
        </div>
      </section>

      <PictureSection
        pictures={pictures.offer}
        className={s.offer}
        label="What do we offer: website creation, website redesign, creation of online stores, development of prototypes, copywriting, mobile apps design, landing page creation, creatives/banners creation"
      />

      <section className={s.services}>
        <div className={`container ${s.servicesGrid}`}>
          <div className={s.servicesMedia}>
            <Image src="/images/cs/2021/12/Group-80275.png" alt="" width={445} height={419} sizes="(max-width: 767px) 100vw, 445px" />
          </div>
          <div>
            {SERVICES.map((item) => (
              <div key={item.title} className={s.service}>
                <Image src="/images/cs/2021/12/Line-35.png" alt="" width={30} height={3} unoptimized className={s.serviceLine} />
                <div>
                  <h3 className={s.serviceTitle}>{tr(item.title)}</h3>
                  <p className={s.serviceText}>{tr(item.text)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PictureSection
        pictures={pictures.whyUs}
        className={s.whyUs}
        label="Why us: complex website creation, we study your business, we guarantee quality, we are experienced professionals"
      />

      <section className={s.portfolio}>
        <div className="container">
          <h2 className={s.portfolioTitle}>{tr('Portfolio')}</h2>
          <ImageCarousel slides={PORTFOLIO} alt={tr('Portfolio')} />
        </div>
      </section>

      <Reveal animation="fadeIn" className={s.contact}>
        <section className={`container ${s.contactInner}`}>
          <h2 className={s.contactTitle}>{tr('Do you want to grow your business?')}</h2>
          <p className={s.contactText}>{tr('Tell us about your business goals, and we will help you achieve them.')}</p>
          <ContactForm />
        </section>
      </Reveal>
    </>
  );
}
