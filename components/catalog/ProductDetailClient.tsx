'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { useShortlist } from '@/components/providers/AppProviders';
import { getDictionary } from '@/lib/i18n';
import type { Locale, ProductItem, SiteMode } from '@/lib/types';

export function ProductDetailClient({
  locale,
  product,
  related,
  siteMode,
}: {
  locale: Locale;
  product: ProductItem;
  related: ProductItem[];
  siteMode: SiteMode;
}) {
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const { addItem, setDrawerOpen } = useShortlist();

  const [selectedVariantId, setSelectedVariantId] = useState<string>(product.variants[0]?.id ?? '');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeImage = product.gallery[selectedImageIdx] ?? {
    url: product.imageUrl,
    alt: product.imageAlt,
  };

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
    <div className="space-y-16">
      <Link
        href={`/${locale}/products`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
      >
        <BackArrow className="w-4 h-4 stroke-[1.75]" />
        <span>{dict.catalog.backToCatalog}</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-white border border-[#454955]/12">
            <Image
              src={activeImage.url}
              alt={activeImage.alt[locale]}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          {product.gallery.length > 1 && (
            <div className="flex gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative w-24 aspect-[4/3] overflow-hidden border-2 transition-colors ${
                    selectedImageIdx === idx ? 'border-[#3F7D20]' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt[locale]}
                    fill
                    sizes="96px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-6 bg-white border border-[#454955]/12 p-6 sm:p-10">
          <div className="space-y-3 border-b border-[#454955]/12 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-semibold text-[#3F7D20]">
                {dict.cutLabels[product.cutType]}
              </span>
              {siteMode === 'staging' && product.approvalStatus === 'staging_concept' && (
                <span className="text-[#454955]/65">{dict.catalog.conceptLabel}</span>
              )}
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#454955]">
              {product.name[locale]}
            </h1>
            <p className="text-base text-[#454955]/85 leading-relaxed">
              {product.description[locale]}
            </p>
          </div>

          <div className="bg-[#F3EFF5] p-4 border-s-2 border-[#3F7D20] space-y-1">
            <p className="text-xs font-semibold text-[#3F7D20]">{dict.catalog.packagingTitle}</p>
            <p className="text-sm text-[#454955]/85 leading-relaxed">
              {product.packagingNote[locale]}
            </p>
          </div>

          {product.variants.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-[#454955]">
                {dict.catalog.variantsTitle}
              </h2>
              <div className="grid grid-cols-1 gap-2.5">
                {product.variants.map((variant) => {
                  const selected = selectedVariantId === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`text-start border p-4 transition-colors ${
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

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={handleAdd}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#3F7D20] px-7 text-sm font-semibold text-white hover:bg-[#326619] transition-colors"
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

            <button
              type="button"
              onClick={() => {
                handleAdd();
                setDrawerOpen(true);
              }}
              className="min-h-[46px] inline-flex items-center justify-center rounded-full border border-[#3F7D20] px-6 text-sm font-semibold text-[#3F7D20] hover:bg-[#F3EFF5] transition-colors"
            >
              {dict.catalog.requestSpecCta}
            </button>
          </div>
        </div>
      </div>

      <section className="bg-white border-t border-b border-[#454955]/15 p-6 sm:p-10 space-y-5">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
          {dict.catalog.specificationsTitle}
        </h2>
        <dl className="divide-y divide-[#454955]/12">
          {product.specifications.map((spec) => (
            <div
              key={spec.label.en}
              className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm"
            >
              <dt className="font-semibold text-[#454955]/75">{spec.label[locale]}</dt>
              <dd className="sm:col-span-2 text-[#454955] font-medium">{spec.value[locale]}</dd>
            </div>
          ))}
        </dl>
      </section>

      {related.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
            {dict.catalog.relatedTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/${locale}/products/${item.slug}`}
                className="bg-white border border-[#454955]/12 overflow-hidden group"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F3EFF5] overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <p className="text-xs font-semibold text-[#3F7D20]">
                    {dict.cutLabels[item.cutType]}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#454955] group-hover:text-[#3F7D20] transition-colors">
                    {item.name[locale]}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
