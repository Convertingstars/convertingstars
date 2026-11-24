import LegalPage from '@/components/legal/LegalPage';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/cookie-policy'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/cookie-policy/');
}

export default async function Page({ params }: PageProps<'/[lang]/cookie-policy'>) {
  const { lang } = await params;
  return <LegalPage slug="cookie-policy" lang={lang as Locale} />;
}
