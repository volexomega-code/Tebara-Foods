import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { ProductCatalogClient } from '@/components/catalog/ProductCatalogClient';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const dict = getDictionary(locale);
  const [settings, sp] = await Promise.all([
    catalogRepository.getSiteSettings(),
    searchParams,
  ]);

  const hasFilterParams = Boolean(
    sp.q || sp.category || sp.family || sp.cut || sp.skinOn || sp.attribute || sp.channel
  );
  const isStaging = settings.siteMode !== 'production';

  return {
    title: dict.catalog.title,
    description: dict.catalog.subtitle,
    alternates: {
      canonical: `/${locale}/products`,
      languages: {
        en: '/en/products',
        ar: '/ar/products',
      },
    },
    robots: isStaging
      ? { index: false, follow: false }
      : hasFilterParams
        ? { index: false, follow: true }
        : { index: true, follow: true },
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
  const isRtl = locale === 'ar';
  const SepIcon = isRtl ? ChevronLeft : ChevronRight;

  const [products, settings] = await Promise.all([
    catalogRepository.listPublicProducts(),
    catalogRepository.getSiteSettings(),
  ]);

  const baseUrl = process.env.APP_URL || 'https://tebarafoods.example';
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: dict.nav.home,
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: dict.catalog.primaryCategoryLabel,
        item: `${baseUrl}/${locale}/products`,
      },
    ],
  };

  return (
    <div className="bg-[#F3EFF5] min-h-[70vh] py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#454955]/75"
        >
          <Link href={`/${locale}`} className="hover:text-[#3F7D20] hover:underline">
            {dict.nav.home}
          </Link>
          <SepIcon className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#3F7D20]">{dict.catalog.primaryCategoryLabel}</span>
        </nav>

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
            <div className="bg-white border border-[#454955]/15 rounded-[10px] p-10 text-center text-sm text-[#454955]/70">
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
