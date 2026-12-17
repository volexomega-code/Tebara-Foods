import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ProductCatalogClient } from '@/components/catalog/ProductCatalogClient';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.products,
    description: dict.catalog.subtitle,
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const [products, settings] = await Promise.all([
    catalogRepository.listPublicProducts(),
    catalogRepository.getSiteSettings(),
  ]);

  return (
    <div className="bg-[#F3EFF5] min-h-[70vh] py-14 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold text-[#3F7D20]">{dict.home.rangeEyebrow}</span>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] text-[#454955]">
            {dict.catalog.title}
          </h1>
          <p className="text-base text-[#454955]/80 leading-relaxed">
            {dict.catalog.subtitle}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="bg-white border-t border-b border-[#454955]/15 p-10 text-center text-sm text-[#454955]/70">
              {locale === 'ar' ? 'جاري تحميل الكتالوج...' : 'Loading product catalog...'}
            </div>
          }
        >
          <ProductCatalogClient
            locale={locale}
            initialProducts={products}
            siteMode={settings.siteMode}
          />
        </Suspense>
      </div>
    </div>
  );
}
