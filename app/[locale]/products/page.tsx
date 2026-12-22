import { EditorialIntro } from '@/components/sections/EditorialIntro';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [settings, sp] = await Promise.all([
    catalogRepository.getSiteSettings(),
    searchParams,
  ]);

  const hasFilterParams = Boolean(sp.q || sp.category);
  const isStaging = settings.siteMode !== 'production';
  const title =
    locale === 'ar'
      ? 'كتالوج تقطيعات البطاطس المجمّدة'
      : 'Frozen Potato Catalogue';
  const description =
    locale === 'ar'
      ? 'قارن الأصابع الرفيعة والكلاسيكية والمموّجة والمغلّفة والودجز، واختر الصنف لطلب مواصفاته.'
      : 'Compare thin, straight, crinkle and coated fries with classic and seasoned wedges. Choose a cut to request its specifications.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/products`,
      languages: { en: '/en/products', ar: '/ar/products' },
    },
    robots: isStaging
      ? { index: false, follow: false }
      : hasFilterParams
        ? { index: false, follow: true }
        : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: '/images/tebara/products/p01-shoestring-fries.webp', width: 1254, height: 1254, alt: title }],
    },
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

  const baseUrl = process.env.APP_URL || 'https://tebarafoods.com';
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: dict.nav.home, item: `${baseUrl}/${locale}` },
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
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#454955]/75">
          <Link href={`/${locale}`} className="hover:text-[#3F7D20] hover:underline">
            {dict.nav.home}
          </Link>
          <SepIcon className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#3F7D20]">{dict.catalog.primaryCategoryLabel}</span>
        </nav>

        <EditorialIntro title={dict.catalog.title} body={dict.catalog.subtitle}
          image="/images/tebara/w02-wide.webp" alt={locale === 'ar' ? 'اختيار عبوة من رف البطاطس المجمّدة' : 'Choosing a cut from the frozen potato shelf'}
          href="#catalogue" action={locale === 'ar' ? 'قارن الأصناف الستة' : 'Compare the six cuts'} />
        <div id="catalogue" className="scroll-mt-24" />
        <Suspense
          fallback={
            <div className="bg-white border border-[#454955]/15 rounded-[10px] p-10 text-center text-sm text-[#454955]/70">
              {locale === 'ar' ? 'جارٍ تحميل التقطيعات…' : 'Loading cuts…'}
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
