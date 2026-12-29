import { pageMetadata, jsonLd } from '@/lib/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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
      ? 'بطاطس مجمّدة وويدجز مصرية'
      : 'Egyptian Frozen Fries & Potato Wedges';
  const description =
    locale === 'ar'
      ? 'قارن ست تقطيعات بطاطس مصرية مجمّدة، من الأصابع الرفيعة حتى الويدجز المتبّلة. اعرف شكل العبوة واطلب مواصفات الصنف.'
      : 'Compare six frozen potato cuts, from shoestring fries to seasoned wedges. Match each cut to its pack and request a specification sheet.';

  return {
    ...pageMetadata(locale, '/products', title, description, '/images/tebara/products/p01-shoestring-fries.webp'),
    robots: isStaging
      ? { index: false, follow: false }
      : hasFilterParams
        ? { index: false, follow: true }
        : { index: true, follow: true },
  };
}

export default async function ProductsPage({
  params, searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const sp = await searchParams;
  const query = typeof sp.q === 'string' ? sp.q.trim().slice(0,80) : '';
  const category = ['Fries','Wedges'].find(c => c.toLowerCase() === String(sp.category).toLowerCase()) || 'all';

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
    <div className="tb-shop">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd) }} />
      <ProductCatalogClient locale={locale} query={query} category={category} initialProducts={products} siteMode={settings.siteMode}/>
    </div>
  );
}
