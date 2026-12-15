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

  return {
    title: {
      absolute:
        locale === 'ar'
          ? 'Tebara Foods — من الحقل إلى المستقبل'
          : 'Tebara Foods — From field to future.',
    },
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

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
