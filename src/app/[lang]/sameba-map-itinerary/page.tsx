import { notFound } from 'next/navigation';
import SamebaMapArticle from '@/components/SamebaMapArticle';
import { samebaMapMetadata } from '@/lib/sameba-map-content';
import { isRoutedLocale, ROUTED_LOCALES } from '@/lib/locale-routing';

type PageProps = { params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ROUTED_LOCALES.map(lang => ({ lang }));
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return isRoutedLocale(lang) ? samebaMapMetadata(lang) : {};
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  return <SamebaMapArticle lang={lang} />;
}
