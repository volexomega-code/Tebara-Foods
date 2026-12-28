import { pageMetadata, jsonLd, siteOrigin } from '@/lib/seo';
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
      ? 'Tebara Foods | بطاطس مصرية مجمّدة للمطاعم والبيت'
      : 'Tebara Foods | Egyptian Frozen French Fries & Potato Wedges';
  const description =
    locale === 'ar'
      ? 'اكتشف ست تقطيعات من البطاطس المصرية المجمّدة، من الأصابع الرفيعة والمموّجة إلى الودجز المتبّلة. قارن الأصناف واطلب عرض سعر لتوريد المطاعم والمتاجر.'
      : 'Explore six cuts of Egyptian frozen potatoes, from shoestring fries to seasoned wedges. Compare products and request a supply quote for your restaurant or store.';

  return pageMetadata(locale, '', title, description);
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

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': siteOrigin + '/#website',
    name: 'Tebara Foods',
    url: siteOrigin + '/',
    inLanguage: ['en', 'ar'],
    publisher: { '@id': siteOrigin + '/#organization' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(website) }} />
      <HomeView
        locale={locale}
        products={products}
        resources={resources}
        siteMode={settings.siteMode}
      />
    </>
  );
}
