'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Eye, Plus } from 'lucide-react';
import { useShortlist } from '@/components/providers/AppProviders';
import { getDictionary } from '@/lib/i18n';
import { showPreviewPlaceholders } from '@/lib/scenes';
import type { Locale, ProductItem, SiteMode } from '@/lib/types';

export function ProductCard({
  locale,
  product,
  siteMode,
  catalogQuery,
  onQuickView,
}: {
  locale: Locale;
  product: ProductItem;
  siteMode: SiteMode;
  catalogQuery?: string;
  onQuickView?: (product: ProductItem) => void;
}) {
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const { addItem, setDrawerOpen } = useShortlist();

  const detailHref = catalogQuery
    ? `/${locale}/products/${product.slug}?from=${encodeURIComponent(catalogQuery)}`
    : `/${locale}/products/${product.slug}`;

  const hasPackImage = !product.imagePending && Boolean(product.imageUrl);

  return (
    <article
      data-testid={`product-card-${product.slug}`}
      className="bg-white border border-[#454955]/12 hover:border-[#3F7D20]/45 rounded-[10px] overflow-hidden flex flex-col justify-between transition-colors group"
    >
      <div>
        <div className="relative aspect-square w-full bg-white border-b border-[#454955]/10 overflow-hidden">
          <Link href={detailHref} className="relative block w-full h-full">
            {hasPackImage ? (
              <Image
                src={product.imageUrl}
                alt={product.imageAlt[locale]}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full bg-[#F3EFF5] flex flex-col items-center justify-center text-center p-6 gap-2 border-b border-dashed border-[#3F7D20]/30">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#3F7D20] text-white text-xs font-bold">
                  {product.packCode ?? 'PACK'}
                </span>
                <span className="font-mono text-xs font-semibold text-[#454955]" dir="ltr">
                  {product.slug}
                </span>
                {showPreviewPlaceholders(siteMode) && (
                  <span className="text-[11px] text-[#454955]/75">
                    {isRtl ? 'بانتظار صورة العبوة المعتمدة' : 'Awaiting approved packshot'}
                  </span>
                )}
              </div>
            )}
          </Link>

          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full bg-white/95 border border-[#454955]/15 text-[#454955] hover:text-[#3F7D20] hover:border-[#3F7D20]/40 text-xs font-semibold transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{dict.catalog.quickView}</span>
            </button>
          )}
        </div>

        <div className="p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#3F7D20]">
              {dict.categoryLabels[product.category]} · {dict.cutLabels[product.cutType]}
            </span>
          </div>

          <h3 className="font-editorial text-xl sm:text-2xl leading-snug text-[#454955]">
            <Link href={detailHref} className="hover:text-[#3F7D20] transition-colors">
              {product.name[locale]}
            </Link>
          </h3>

          <p className="text-sm text-[#454955]/80 leading-relaxed line-clamp-3">
            {product.summary[locale]}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-[#454955]/10 flex items-center justify-between gap-2">
        <Link
          href={detailHref}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#3F7D20] hover:underline"
        >
          <span>{dict.catalog.viewDetails}</span>
          <ArrowIcon className="w-3.5 h-3.5 stroke-[2]" />
        </Link>

        <button
          type="button"
          onClick={() => {
            addItem({
              productId: product.id,
              productSlug: product.slug,
              variantId: product.variants[0]?.id,
              quantity: 1,
            });
            setDrawerOpen(true);
          }}
          className="min-h-[38px] inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{dict.catalog.addToShortlist}</span>
        </button>
      </div>
    </article>
  );
}
