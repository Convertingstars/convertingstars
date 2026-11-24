import LegalPage from '@/components/legal/LegalPage';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/terms-and-conditions'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/terms-and-conditions/');
}

export default async function Page({ params }: PageProps<'/[lang]/terms-and-conditions'>) {
  const { lang } = await params;
  return <LegalPage slug="terms-and-conditions" lang={lang as Locale} />;
}
