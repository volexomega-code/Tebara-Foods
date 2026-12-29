'use client';

import React, { useState } from 'react';
import { recipeFor } from '@/lib/recipes';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { SceneSlot } from '@/components/brand/SceneSlot';
import { useShortlist } from '@/components/providers/AppProviders';
import { getDictionary } from '@/lib/i18n';
import { showPreviewPlaceholders } from '@/lib/scenes';
import type { Locale, ProductItem, SiteMode } from '@/lib/types';

export function ProductDetailClient({
  locale,
  product,
  comparisonProduct,
  siteMode,
  catalogReturnQuery,
}: {
  locale: Locale;
  product: ProductItem;
  comparisonProduct?: ProductItem | null;
  siteMode: SiteMode;
  catalogReturnQuery?: string;
}) {
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const SepIcon = isRtl ? ChevronLeft : ChevronRight;
  const { addItem, setDrawerOpen } = useShortlist();
  const [justAdded, setJustAdded] = useState(false);

  const recipe = recipeFor(product.slug);
  const backHref = catalogReturnQuery
    ? `/${locale}/products?${catalogReturnQuery}`
    : `/${locale}/products`;

  const hasPackImage = !product.imagePending && Boolean(product.imageUrl);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      productSlug: product.slug,
      variantId: product.variants[0]?.id,
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="space-y-12">
      {/* Breadcrumb & Back link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#454955]/75">
          <Link href={`/${locale}`} className="hover:text-[#3F7D20] hover:underline">
            {dict.nav.home}
          </Link>
          <SepIcon className="w-3.5 h-3.5" />
          <Link href={`/${locale}/products`} className="hover:text-[#3F7D20] hover:underline">
            {dict.catalog.primaryCategoryLabel}
          </Link>
          <SepIcon className="w-3.5 h-3.5" />
          <Link
            href={`/${locale}/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#3F7D20] hover:underline"
          >
            {dict.categoryLabels[product.category]}
          </Link>
          <SepIcon className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#3F7D20]">{product.name[locale]}</span>
        </nav>

        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3F7D20] hover:underline shrink-0"
        >
          <BackArrow className="w-4 h-4 stroke-[1.75]" />
          <span>{dict.catalog.backToCatalog}</span>
        </Link>
      </div>

      {/* Template: H1 → description → Packshot (P) → CTAs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-1">
          <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-white border border-[#454955]/12">
            {hasPackImage ? (
              <Image
                src={product.imageUrl}
                alt={product.imageAlt[locale]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-contain p-6 sm:p-8"
              />
            ) : (
              <div className="w-full h-full bg-[#F3EFF5] flex flex-col items-center justify-center p-8 text-center gap-2.5">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#3F7D20] text-white text-xs font-bold">
                  {product.packCode ?? 'PACK'}
                </span>
                <p className="font-mono text-sm font-semibold text-[#454955]" dir="ltr">
                  {product.slug}
                </p>
                {showPreviewPlaceholders(siteMode) && (
                  <p className="text-xs text-[#454955]/75">
                    {isRtl
                      ? 'معاينة فقط — بانتظار صورة العبوة المعتمدة لهذا الصنف'
                      : 'Preview only — awaiting dedicated approved packshot for this cut'}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1 bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10 space-y-6">
          <div className="space-y-3 border-b border-[#454955]/12 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#3F7D20]">
                {dict.categoryLabels[product.category]} · {dict.cutLabels[product.cutType]}
              </span>
              {showPreviewPlaceholders(siteMode) && product.packCode && (
                <span className="font-mono text-[11px] font-semibold text-[#454955]/65">
                  {product.packCode}
                </span>
              )}
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#454955]">
              {product.name[locale]}
            </h1>

            <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
              {product.description[locale]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/${locale}/contact?product=${product.slug}#rfq-form`}
              data-testid="detail-request-sheet-btn"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#3F7D20] px-7 text-sm font-semibold text-white hover:bg-[#326619] transition-colors"
            >
              <span>{dict.catalog.requestSheetCta}</span>
              <ForwardArrow className="w-4 h-4 stroke-[2]" />
            </Link>

            <button
              type="button"
              data-testid="detail-add-shortlist-btn"
              onClick={() => {
                handleAdd();
                setDrawerOpen(true);
              }}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#3F7D20] px-6 text-sm font-semibold text-[#3F7D20] hover:bg-[#F3EFF5] transition-colors"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 stroke-[2]" />
                  <span>{dict.catalog.addedToShortlist}</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 stroke-[2]" />
                  <span>{dict.catalog.addToShortlist}</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[#454955]/80 bg-[#F3EFF5] rounded-[10px] p-4 border-s-4 border-[#3F7D20]">
            {dict.catalog.packagingNote}
          </p>
        </div>
      </div>

      {/* Serving idea + Scene S */}
      <section className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10">
        <div className="grid grid-cols-1 balanced-pair lg:grid-cols-2 gap-8 items-stretch">
          <div className="lg:col-span-1 space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
              {dict.catalog.servingIdeaTitle}
            </h2>
            {recipe && <p className="text-base leading-relaxed">{recipe[locale].reason}</p>}
            {recipe && <Link className="tb-link" href={'/'+locale+'/recipes/'+recipe.slug}>
              {locale === 'ar' ? 'جرّب وصفة ' : 'Try the recipe · '}{recipe[locale].title}
            </Link>}
            {!recipe && product.servingIdea && (
              <p className="text-base text-[#454955]/85 leading-relaxed">
                {product.servingIdea[locale]}
              </p>
            )}
          </div>
          <div className="lg:col-span-1">
            {product.servingSceneCode && (
              <SceneSlot code={product.servingSceneCode} locale={locale} siteMode={siteMode} />
            )}
          </div>
        </div>
      </section>

      {/* Product specifications */}
      <section className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10 space-y-5">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
          {dict.catalog.specificationsTitle}
        </h2>
        <dl className="divide-y divide-[#454955]/12 border-t border-b border-[#454955]/12">
          {product.specifications.map((spec) => (
            <div key={spec.label.en} className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
              <dt className="font-semibold text-[#454955]/75">{spec.label[locale]}</dt>
              <dd className="sm:col-span-2 text-[#454955] font-medium">{spec.value[locale]}</dd>
            </div>
          ))}
        </dl>
        <div>
          <Link
            href={`/${locale}/contact?product=${product.slug}#rfq-form`}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white px-6 text-sm font-semibold transition-colors"
          >
            <span>{dict.catalog.requestSheetCta}</span>
            <ForwardArrow className="w-4 h-4 stroke-[2]" />
          </Link>
        </div>
      </section>

      {/* P06-specific concise SEO/GEO FAQ */}
      {product.slug === 'coated-fries-7mm' && (
        <section className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 space-y-2">
          <h2 className="text-lg font-semibold text-[#454955]">{dict.catalog.p06Faq.q}</h2>
          <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
            {dict.catalog.p06Faq.a}
          </p>
        </section>
      )}

      {/* One meaningful comparison */}
      {comparisonProduct && product.comparison && (
        <section className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#3F7D20]">{dict.catalog.comparisonTitle}</p>
            <h2 className="font-editorial text-2xl text-[#454955]">
              {comparisonProduct.name[locale]}
            </h2>
            <p className="text-sm text-[#454955]/80">{product.comparison.note[locale]}</p>
          </div>
          <Link
            href={`/${locale}/products/${comparisonProduct.slug}`}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold shrink-0"
          >
            <span>{dict.catalog.viewDetails}</span>
            <ForwardArrow className="w-4 h-4 stroke-[2]" />
          </Link>
        </section>
      )}
    </div>
  );
}
