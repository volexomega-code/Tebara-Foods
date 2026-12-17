import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/catalog/ProductDetailClient';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale, ProductItem } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const product = await catalogRepository.getProductBySlug(slug);
  if (!product) {
    return { title: locale === 'ar' ? 'المنتج غير موجود' : 'Product Not Found' };
  }

  const dict = getDictionary(locale);
  const title = `${product.name[locale]} — ${dict.categoryLabels[product.category]}`;
  const description = product.seoDescription?.[locale] || product.summary[locale];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/products/${product.slug}`,
      languages: {
        en: `/en/products/${product.slug}`,
        ar: `/ar/products/${product.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: product.imageUrl, width: 900, height: 900, alt: product.imageAlt[locale] }],
    },
  };
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const [product, allProducts, settings, sp] = await Promise.all([
    catalogRepository.getProductBySlug(slug),
    catalogRepository.listPublicProducts(),
    catalogRepository.getSiteSettings(),
    searchParams,
  ]);

  if (!product) {
    notFound();
  }

  const catalogReturnQuery = typeof sp.from === 'string' && sp.from.length < 300 ? sp.from : undefined;

  // Deterministic related product resolution via canonical relatedProductIds first, then category match
  const byId = new Map(allProducts.map((p) => [p.id, p]));
  const explicitRelated = (product.relatedProductIds ?? [])
    .map((id) => byId.get(id))
    .filter((p): p is ProductItem => Boolean(p && p.id !== product.id));

  const fallbackRelated = allProducts.filter(
    (p) =>
      p.id !== product.id &&
      !explicitRelated.some((r) => r.id === p.id) &&
      (p.family === product.family || p.category === product.category)
  );

  const related = [...explicitRelated, ...fallbackRelated].slice(0, 4);
  const usedIds = new Set([product.id, ...related.map((r) => r.id)]);
  const alternatives = allProducts
    .filter((p) => !usedIds.has(p.id) && p.category === product.category)
    .slice(0, 4);

  const baseUrl = process.env.APP_URL || 'https://tebarafoods.example';

  // Safe Product + BreadcrumbList JSON-LD (zero fabricated prices, offers, stock, or ratings)
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name[locale],
    description: product.description[locale],
    image: `${baseUrl}${product.imageUrl}`,
    url: `${baseUrl}/${locale}/products/${product.slug}`,
    brand: {
      '@type': 'Brand',
      name: 'Tebara Foods',
    },
    category: `${dict.catalog.primaryCategoryLabel} > ${dict.categoryLabels[product.category]}`,
    ...(product.sku ? { sku: product.sku } : {}),
  };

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
      {
        '@type': 'ListItem',
        position: 3,
        name: dict.categoryLabels[product.category],
        item: `${baseUrl}/${locale}/products?category=${encodeURIComponent(product.category)}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: product.name[locale],
        item: `${baseUrl}/${locale}/products/${product.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#F3EFF5] min-h-[70vh] py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <ProductDetailClient
          locale={locale}
          product={product}
          related={related}
          alternatives={alternatives}
          siteMode={settings.siteMode}
          catalogReturnQuery={catalogReturnQuery}
        />
      </div>
    </div>
  );
}
