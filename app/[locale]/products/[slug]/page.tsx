import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/catalog/ProductDetailClient';
import { isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale } from '@/lib/types';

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
  return {
    title: product.name[locale],
    description: product.summary[locale],
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const [product, allProducts, settings] = await Promise.all([
    catalogRepository.getProductBySlug(slug),
    catalogRepository.listPublicProducts(),
    catalogRepository.getSiteSettings(),
  ]);

  if (!product) {
    notFound();
  }

  const related = allProducts.filter((item) => item.id !== product.id).slice(0, 3);
  const baseUrl = process.env.APP_URL || 'https://tebarafoods.example';

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name[locale],
    description: product.description[locale],
    image: `${baseUrl}${product.imageUrl}`,
    brand: {
      '@type': 'Brand',
      name: 'Tebara Foods',
    },
    category: 'Frozen Potato Products',
  };

  return (
    <div className="bg-[#F3EFF5]/45 min-h-[70vh] py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ProductDetailClient
          locale={locale}
          product={product}
          related={related}
          siteMode={settings.siteMode}
        />
      </div>
    </div>
  );
}
