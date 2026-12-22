import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeView } from '@/components/sections/HomeView';
import { isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const title =
    locale === 'ar'
      ? 'بطاطس مصرية مجمّدة للمطاعم والبيت | Tebara Foods'
      : 'Egyptian Frozen Fries and Potato Wedges | Tebara Foods';
  const description =
    locale === 'ar'
      ? 'اكتشف تقطيعات بطاطس Tebara Foods للمائدة والمطعم، وقارن العبوات وأفكار التقديم وتواصل مع المبيعات للتوريد.'
      : 'Explore Tebara Foods frozen fries and wedges, compare cuts and serving ideas, and contact sales about supply.';

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: '/en', ar: '/ar' },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: '/images/tebara/h04-wide.webp', width: 1920, height: 1080, alt: title }],
    },
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const [products, resources, settings] = await Promise.all([
    catalogRepository.listPublicProducts(),
    catalogRepository.listResources(),
    catalogRepository.getSiteSettings(),
  ]);

  return (
    <HomeView
      locale={locale}
      products={products}
      resources={resources}
      siteMode={settings.siteMode}
    />
  );
}
