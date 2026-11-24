import Image from 'next/image';

import ContactForm from '@/components/forms/ContactForm';
import { PopupButton } from '@/components/popup/PopupProvider';
import PageHero from '@/components/sections/PageHero';
import FlipCard from '@/components/ui/FlipCard';
import OffsetImage from '@/components/ui/OffsetImage';
import Reveal from '@/components/ui/Reveal';
import WordRotator from '@/components/ui/WordRotator';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { translator } from '@/lib/translate';
import s from './home.module.scss';

export async function generateMetadata({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/');
}

// Hero picture with the title painted on it, one per language (Revolution Slider on the old site).
const HERO: Record<Locale, { src: string; alt: string }> = {
  en: { src: '/images/cs/2021/11/1920x1080-x2.png', alt: 'Affiliate Platform. Grow your business to a large scale' },
  de: { src: '/images/cs/2023/02/1920x1080.png', alt: 'Partnerplattform. Vergrößere dein Geschäft in großem Maßstab' },
  it: { src: '/images/cs/2022/02/1920x1080-1.png', alt: 'Piattaforma di Affiliazione. Fai crescere la tua attività su larga scala' },
};

const VERTICALS = [
  ['Dating', 'eCommerce', 'Nutra', 'Crypto exchanges'],
  ['Financial services providers', 'Financial education', 'EMI/EMD/Banks', 'PSP'],
];

const CAPABILITIES = [
  { img: '2021/01/exclusive-offers-2.png', title: 'Exclusive Offers' },
  { img: '2021/01/best-conv.png', title: 'Best Conversions' },
  { img: '2021/01/qualifier-support.png', title: 'Qualified Support' },
  { img: '2021/01/real-time-reporting.png', title: 'Real-time Reporting' },
  { img: '2021/01/Data-sequrity.png', title: 'Data Security' },
  { img: '2021/07/custom-targeting-1.png', title: 'Custom Targeting' },
  { img: '2021/07/on-time-payments-2.png', title: 'On-Time Payments' },
  { img: '2021/07/fraud-prevention-1.png', title: 'Fraud Prevention' },
];

const HOW = [
  { icon: '560-560-1-1', title: 'Advertiser', text: 'An advertiser is a company that wants to promote its product on the Internet and increase sales.' },
  {
    icon: '560-560-2-1',
    title: 'Webmaster',
    text: "A webmaster is a company or person who can promote the advertiser's products to their audience and bring clients to him.",
  },
  {
    icon: '560-560-3-1',
    title: 'Cooperation',
    text: 'Converting Stars gathers webmasters and advertisers together on the platform and helps them find each other.',
  },
];

const WEBMASTERS = [
  'Providing quality traffic',
  'Analysis and complete testing of the product',
  'Working only with trusted partners',
  'Fast integration by postbacks',
  'Finding the most converting funnels',
  'Individual selection of traffic types',
];

const PARTNERS = [
  'Wide range of segments and verticals',
  'Products with foreign GEOs and cross-platform',
  'The most transparent and fast-tracking system',
  'Individual approach to partners',
  'Additional monetization tools',
  'Exclusive offers and products',
];

// feather "arrow-right-circle" (icon of the Litho lists)
function ArrowCircle() {
  return (
    <svg className={s.arrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 16 16 12 12 8" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className={s.list}>
      {items.map((item) => (
        <li key={item}>
          <ArrowCircle />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const lang = (await params).lang as Locale;
  const tr = translator(lang);
  const hero = HERO[lang];

  return (
    <>
      <PageHero src={hero.src} alt={`Converting Stars – ${hero.alt}`} scrollTo="about" />

      <section className={s.about} id="about">
        <div className={`container ${s.aboutGrid}`}>
          <div className={s.aboutText}>
            <p className={s.eyebrow}>{tr('GLOBAL NETWORK')}</p>
            <h2 className={s.aboutTitle}>{tr('Converting Stars is a fast-growing affiliate network for effective marketing.')}</h2>
            <div className={s.aboutBody}>
              <p>{tr('Our unique platform brings together professionals with many years of experience in affiliate marketing.')}</p>
              <p>{tr('We provide the best working and favourable conditions for both webmasters and advertisers.')}</p>
            </div>
          </div>
          <Image src="/images/cs/2021/11/1020x1020.png" alt="" width={1020} height={1020} sizes="(max-width: 767px) 100vw, 555px" className={s.aboutImg} />
        </div>
      </section>

      <section className={s.verticals} id="benefits">
        <div className={`container ${s.verticalsGrid}`}>
          <Image src="/images/cs/2022/08/5143541-2.png" alt="" width={1388} height={1334} sizes="(max-width: 767px) 100vw, 555px" className={s.rocket} />
          <div>
            <h2 className={s.verticalsTitle}>
              {tr('We work with')}
              <br />
              {tr('such verticals:')}
            </h2>
            <div className={s.verticalsLists}>
              {VERTICALS.map((col, i) => (
                <ul key={i}>
                  {col.map((v) => (
                    <li key={v}>
                      <Image src="/images/cs/2022/08/Group-80305.svg" alt="" width={30} height={31} unoptimized />
                      {tr(v)}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={s.caps}>
        <Reveal animation="fadeIn" className={`container ${s.capsHeading}`}>
          <p className={s.capsEyebrow}>{tr('AFFILIATE PLATFORM')}</p>
          <h2 className={s.capsTitle}>{tr('Additional Capabilities')}</h2>
        </Reveal>
        <ul className={s.capsGrid}>
          {CAPABILITIES.map((c) => (
            <li key={c.title}>
              <Image src={`/images/cs/${c.img}`} alt="" width={600} height={600} sizes="(max-width: 767px) 50vw, (max-width: 1024px) 33vw, 253px" />
              <h3>{tr(c.title)}</h3>
            </li>
          ))}
        </ul>
      </section>

      <Reveal animation="fadeIn" className={s.how}>
        <section className="container">
          <div className={s.howHeading}>
            <p className={s.howEyebrow}>{tr('AFFILIATE PLATFORM')}</p>
            <h2 className={s.howTitle}>{tr('How does it work?')}</h2>
          </div>
          <ul className={s.howGrid}>
            {HOW.map((h, i) => (
              // columns fade in one after another (Elementor delays 0 / 200 / 400 ms)
              <Reveal as="li" animation="fadeIn" delay={i * 200} key={h.title} className={s.howCard}>
                <Image src={`/images/cs/2021/11/${h.icon}.svg`} alt="" width={35} height={35} unoptimized className={s.howIcon} />
                <h3>{tr(h.title)}</h3>
                <p>{tr(h.text)}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal animation="fadeIn" delay={200} className={s.rotator}>
        <h2 className="container">
          <span className={s.rotatorLead}>{tr('We provide opportunities for long-term')}</span>
          <span className={s.rotatorWord}>
            <WordRotator words={['development', 'partnership', 'business'].map(tr)} />
          </span>
        </h2>
      </Reveal>

      <section className={s.roles} id="advertisers" aria-label="Advertisers and webmasters">
        <div className={`container ${s.rolesGrid}`}>
          <FlipCard
            front="/images/cs/2022/01/Group-2.png"
            color="#DD4F39"
            avatar="/images/cs/2021/11/560-560.png"
            title={tr('You are an advertiser')}
            text={tr(
              'We have created an affiliate program that we successfully manage and develop for you. With our platform, you can generate additional sales. We are constantly introducing new technologies to conduct effective advertising campaigns and offer advertisers flexible terms of cooperation. You pay money only for the result.',
            )}
          >
            <PopupButton popup="advertiser">{tr('Join')}</PopupButton>
          </FlipCard>
          <FlipCard
            front="/images/cs/2022/01/Group-3.png"
            color="#235597"
            avatar="/images/cs/2021/11/560-560-1.png"
            title={tr('YOU ARE A WEBMASTER')}
            text={tr(
              'Regardless of what kind of business you are developing - we can offer an affiliate program that will allow you to realize your goals. Joining our partner network gives you access to a whole ecosystem of sharing experiences globally, wherever you are. Earn more on our platform.',
            )}
          >
            <PopupButton popup="webmaster">{tr('Join')}</PopupButton>
          </FlipCard>
        </div>
      </section>

      <section className={`${s.audience} ${s.webmasters}`}>
        <div className={`container ${s.audienceRow}`}>
          <Reveal animation="fadeIn" className={s.audienceMedia}>
            <OffsetImage src="/images/cs/2021/11/800x650.png" width={800} height={650} sizes="(max-width: 767px) 100vw, (max-width: 1024px) 800px, 555px" />
          </Reveal>
          <Reveal animation="fadeIn" className={s.audienceText}>
            <h2 className={s.audienceTitle}>{tr('For Webmasters')}</h2>
            <CheckList items={WEBMASTERS.map(tr)} />
          </Reveal>
        </div>
      </section>

      <section className={`${s.audience} ${s.partners}`} id="partners">
        <div className={`container ${s.audienceRow}`}>
          <Reveal animation="fadeIn" className={s.audienceText}>
            <h2 className={s.audienceTitle}>{tr('For Partners')}</h2>
            <CheckList items={PARTNERS.map(tr)} />
          </Reveal>
          <Reveal animation="fadeIn" className={s.audienceMedia}>
            <OffsetImage src="/images/cs/2021/11/800x650-1.png" width={800} height={650} sizes="(max-width: 767px) 100vw, (max-width: 1024px) 800px, 555px" />
          </Reveal>
        </div>
      </section>

      <Reveal animation="fadeIn" className={s.contact}>
        <section className={`container ${s.contactInner}`} id="contacts">
          <h2 className={s.contactTitle}>{tr('Get in touch with us')}</h2>
          <ContactForm />
        </section>
      </Reveal>
    </>
  );
}
