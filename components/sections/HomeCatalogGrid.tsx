'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react';
import { ProductCarousel } from '@/components/catalog/ProductCarousel';
import { ProductCard } from '@/components/catalog/ProductCard';
import { useShortlist } from '@/components/providers/AppProviders';
import { getDictionary } from '@/lib/i18n';
import type { Locale, ProductItem, SiteMode } from '@/lib/types';

export function HomeCatalogGrid({
  locale,
  products,
  siteMode,
}: {
  locale: Locale;
  products: ProductItem[];
  siteMode: SiteMode;
}) {
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const { addItem, setDrawerOpen } = useShortlist();
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  return (
    <>
      <ProductCarousel locale={locale} count={products.length}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            locale={locale}
            product={product}
            siteMode={siteMode}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </ProductCarousel>

      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name[locale]}
          className="fixed inset-0 z-50 bg-[#454955]/50 flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="bg-white border border-[#454955]/15 rounded-[10px] max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#454955]/12">
              <span className="text-xs text-[#3F7D20]">
                {dict.categoryLabels[quickViewProduct.category]} · {dict.cutLabels[quickViewProduct.cutType]}
              </span>
              <button
                type="button"
                aria-label={dict.nav.closeMenu}
                onClick={() => setQuickViewProduct(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] hover:bg-[#F3EFF5] text-[#454955]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 items-center">
              <div className="relative aspect-square w-full rounded-[10px] overflow-hidden bg-white border border-[#454955]/10">
                {!quickViewProduct.imagePending && quickViewProduct.imageUrl ? (
                  <Image
                    src={quickViewProduct.imageUrl}
                    alt={quickViewProduct.imageAlt[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-contain p-4"
                  />
                ) : null}
              </div>

              <div className="space-y-4">
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
                  {quickViewProduct.name[locale]}
                </h3>
                <p className="text-sm text-[#454955]/85 leading-relaxed">
                  {quickViewProduct.summary[locale]}
                </p>
                {quickViewProduct.servingIdea && (
                  <p className="text-xs text-[#454955]/80 bg-[#F3EFF5] rounded-[10px] p-3">
                    <strong className="text-[#3F7D20]">{dict.catalog.servingIdeaTitle}: </strong>
                    {quickViewProduct.servingIdea[locale]}
                  </p>
                )}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        productId: quickViewProduct.id,
                        productSlug: quickViewProduct.slug,
                        variantId: quickViewProduct.variants[0]?.id,
                        quantity: 1,
                      });
                      setQuickViewProduct(null);
                      setDrawerOpen(true);
                    }}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{dict.catalog.addToShortlist}</span>
                  </button>
                  <Link
                    href={`/${locale}/products/${quickViewProduct.slug}`}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm"
                  >
                    <span>{dict.catalog.viewDetails}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
