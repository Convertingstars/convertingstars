import type { Metadata } from 'next';
import { Poppins, Roboto } from 'next/font/google';
import { notFound } from 'next/navigation';

import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { LangProvider } from '@/components/i18n/LangProvider';
import { PopupProvider } from '@/components/popup/PopupProvider';
import Preloader from '@/components/preloader/Preloader';
import BackToTop from '@/components/ui/BackToTop';
import { LOCALES, LOCALE_INFO, isLocale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';
import { uiMessages } from '@/lib/translate';
import './globals.scss';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

// body texts of the old site (Litho theme default)
const roboto = Roboto({ subsets: ['latin'], weight: ['400'], variable: '--font-roboto', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Converting Stars Top Affiliate Network | Global network', template: '%s' },
  icons: { icon: '/images/cs/2021/11/cropped-Frame-22.png' },
};

// All three languages are built as static pages
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={LOCALE_INFO[lang].htmlLang} className={`${poppins.variable} ${roboto.variable}`}>
      <body>
        <Preloader />
        <LangProvider lang={lang} messages={uiMessages(lang)}>
          <PopupProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer lang={lang} />
            <BackToTop />
          </PopupProvider>
        </LangProvider>
      </body>
    </html>
  );
}
