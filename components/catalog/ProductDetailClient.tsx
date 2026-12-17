'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Plus,
  Utensils,
} from 'lucide-react';
import { useShortlist } from '@/components/providers/AppProviders';
import { ProductCard } from '@/components/catalog/ProductCard';
import { getDictionary } from '@/lib/i18n';
import type { Locale, ProductItem, SiteMode } from '@/lib/types';

export function ProductDetailClient({
  locale,
  product,
  related,
  alternatives = [],
  siteMode,
  catalogReturnQuery,
}: {
  locale: Locale;
  product: ProductItem;
  related: ProductItem[];
  alternatives?: ProductItem[];
  siteMode: SiteMode;
  catalogReturnQuery?: string;
}) {
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const SepIcon = isRtl ? ChevronLeft : ChevronRight;
  const { addItem, setDrawerOpen } = useShortlist();

  const [selectedVariantId, setSelectedVariantId] = useState<string>(product.variants[0]?.id ?? '');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeImage = product.gallery[selectedImageIdx] ?? {
    url: product.imageUrl,
    alt: product.imageAlt,
  };

  const backHref = catalogReturnQuery
    ? `/${locale}/products?${catalogReturnQuery}`
    : `/${locale}/products`;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      productSlug: product.slug,
      variantId: selectedVariantId || undefined,
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="space-y-14">
      {/* Breadcrumb & Return Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#454955]/75"
        >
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

      {/* Main Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-white border border-[#454955]/12">
            <Image
              src={activeImage.url}
              alt={activeImage.alt[locale]}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-contain p-6 sm:p-8"
            />
            {product.skinOn && (
              <span className="absolute top-4 start-4 px-3 py-1 rounded-[10px] bg-[#F3EFF5] border border-[#3F7D20]/20 text-xs font-semibold text-[#3F7D20]">
                {dict.catalog.skinOnOnly}
              </span>
            )}
          </div>

          {product.gallery.length > 1 && (
            <div className="flex gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative w-20 aspect-square overflow-hidden rounded-[10px] bg-white border-2 transition-colors ${
                    selectedImageIdx === idx ? 'border-[#3F7D20]' : 'border-[#454955]/12'
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt[locale]}
                    fill
                    sizes="80px"
                    referrerPolicy="no-referrer"
                    className="object-contain p-1.5"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-6 bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10">
          <div className="space-y-3 border-b border-[#454955]/12 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#3F7D20]">
                  {dict.categoryLabels[product.category]} · {dict.familyLabels[product.family]}
                </span>
                <span className="text-[#454955]/40">·</span>
                <span className="font-medium text-[#454955]/80">
                  {dict.cutLabels[product.cutType]}
                </span>
              </div>
              {siteMode === 'staging' && product.approvalStatus === 'staging_concept' && (
                <span className="px-2.5 py-0.5 rounded-[10px] bg-[#F3EFF5] text-[#454955]/75">
                  {dict.catalog.conceptLabel}
                </span>
              )}
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] text-[#454955]">
              {product.name[locale]}
            </h1>

            <p className="text-base text-[#454955]/85 leading-relaxed">
              {product.description[locale]}
            </p>

            {/* Product Attribute Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {product.attributes.map((attr) => (
                <Link
                  key={attr}
                  href={`/${locale}/products?attribute=${encodeURIComponent(attr)}`}
                  className="px-3 py-1 rounded-[10px] bg-[#F3EFF5] hover:bg-[#3F7D20]/10 text-xs font-medium text-[#454955] hover:text-[#3F7D20] transition-colors"
                >
                  {dict.attributeLabels[attr]}
                </Link>
              ))}
            </div>
          </div>

          {/* Packaging & Honesty Disclosure */}
          <div className="bg-[#F3EFF5] rounded-[10px] p-4 border-s-4 border-[#3F7D20] space-y-1">
            <p className="text-xs font-semibold text-[#3F7D20]">{dict.catalog.packagingTitle}</p>
            <p className="text-sm text-[#454955]/85 leading-relaxed">
              {product.packagingNote[locale]}
            </p>
          </div>

          {/* Available Supply Formats */}
          {product.variants.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-[#454955]">
                {dict.catalog.variantsTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.variants.map((variant) => {
                  const selected = selectedVariantId === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`text-start border rounded-[10px] p-4 transition-colors ${
                        selected
                          ? 'border-[#3F7D20] bg-[#3F7D20]/5'
                          : 'border-[#454955]/15 hover:border-[#3F7D20]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#454955]">
                          {variant.label[locale]}
                        </span>
                        <span className="text-xs font-semibold text-[#3F7D20]">
                          {dict.channelLabels[variant.channel]}
                        </span>
                      </div>
                      <p className="text-xs text-[#454955]/75 mt-1">
                        {variant.packConcept[locale]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Commercial Conversion CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/${locale}/contact?product=${product.slug}#rfq-form`}
              data-testid="detail-request-quote-btn"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#3F7D20] px-7 text-sm font-semibold text-white hover:bg-[#326619] transition-colors"
            >
              <span>{dict.catalog.requestQuoteCta}</span>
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

            <Link
              href={`/${locale}/contact#rfq-form`}
              className="text-xs sm:text-sm font-semibold text-[#454955] hover:text-[#3F7D20] px-2 hover:underline"
            >
              {dict.catalog.contactSalesCta}
            </Link>
          </div>
        </div>
      </div>

      {/* Culinary Applications, Segments & Guarded Spec Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-[#3F7D20]">
            <Utensils className="w-4 h-4 stroke-[2]" />
            <h2 className="font-editorial text-2xl text-[#454955]">
              {dict.catalog.culinaryApplicationsTitle}
            </h2>
          </div>

          <ul className="space-y-2.5">
            {product.culinaryApplications[locale].map((app) => (
              <li key={app} className="flex items-start gap-2.5 text-sm text-[#454955]/85">
                <CheckCircle2 className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5 stroke-[2]" />
                <span>{app}</span>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#454955]/10 pt-4 space-y-2">
            <h3 className="text-xs font-semibold text-[#454955]/75">
              {dict.catalog.customerSegmentsTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.channels.map((ch) => (
                <Link
                  key={ch}
                  href={`/${locale}/products?channel=${ch}`}
                  className="px-3 py-1 rounded-[10px] bg-[#F3EFF5] border border-[#454955]/12 text-xs font-semibold text-[#454955] hover:border-[#3F7D20] hover:text-[#3F7D20] transition-colors"
                >
                  {dict.channelLabels[ch]}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 space-y-5">
          <h2 className="font-editorial text-2xl text-[#454955]">
            {dict.catalog.specificationsTitle}
          </h2>
          <dl className="divide-y divide-[#454955]/12 border-t border-b border-[#454955]/12">
            {product.specifications.map((spec) => (
              <div
                key={spec.label.en}
                className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm"
              >
                <dt className="font-semibold text-[#454955]/75">{spec.label[locale]}</dt>
                <dd className="sm:col-span-2 text-[#454955] font-medium">{spec.value[locale]}</dd>
              </div>
            ))}
          </dl>

          {/* Guarded Technical Sheet State — Honest Pending Disclosure */}
          <div className="bg-[#F3EFF5]/75 border border-[#454955]/15 rounded-[10px] p-4 flex items-start gap-3">
            <FileText className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#454955]">
                {dict.catalog.specDownloadPendingTitle}
              </p>
              <p className="text-xs text-[#454955]/80 leading-relaxed">
                {dict.catalog.specDownloadPendingNote}
              </p>
              <Link
                href={`/${locale}/contact?product=${product.slug}#rfq-form`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#3F7D20] hover:underline pt-1"
              >
                <span>{dict.catalog.requestSpecCta}</span>
                <ForwardArrow className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Related Cuts */}
      {related.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
            {dict.catalog.relatedTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                locale={locale}
                product={item}
                siteMode={siteMode}
                catalogQuery={catalogReturnQuery}
              />
            ))}
          </div>
        </section>
      )}

      {/* Alternative Cuts in Same Category */}
      {alternatives.length > 0 && (
        <section className="space-y-6 border-t border-[#454955]/12 pt-10">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
            {dict.catalog.alternativeCutsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {alternatives.map((item) => (
              <ProductCard
                key={item.id}
                locale={locale}
                product={item}
                siteMode={siteMode}
                catalogQuery={catalogReturnQuery}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
