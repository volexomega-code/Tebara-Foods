'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Eye, Plus, RotateCcw, Search, X } from 'lucide-react';
import { filterProducts } from '@/lib/domain';
import { getDictionary } from '@/lib/i18n';
import { useShortlist } from '@/components/providers/AppProviders';
import type { Locale, PackagingChannel, ProductCutType, ProductItem, SiteMode } from '@/lib/types';

const CUT_OPTIONS: ProductCutType[] = [
  'straight-cut',
  'crinkle-cut',
  'wedges',
  'foodservice-pack',
];
const CHANNEL_OPTIONS: PackagingChannel[] = ['horeca', 'retail', 'distribution', 'export'];

export function ProductCatalogClient({
  locale,
  initialProducts,
  siteMode,
}: {
  locale: Locale;
  initialProducts: ProductItem[];
  siteMode: SiteMode;
}) {
  const dict = getDictionary(locale);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { addItem, setDrawerOpen } = useShortlist();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [cut, setCut] = useState(searchParams.get('cut') ?? 'all');
  const [channel, setChannel] = useState(searchParams.get('channel') ?? 'all');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const syncUrl = (nextQ: string, nextCut: string, nextChannel: string) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set('q', nextQ.trim());
    if (nextCut && nextCut !== 'all') params.set('cut', nextCut);
    if (nextChannel && nextChannel !== 'all') params.set('channel', nextChannel);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filtered = useMemo(
    () => filterProducts(initialProducts, { query, cut, channel, siteMode }),
    [initialProducts, query, cut, channel, siteMode]
  );

  const handleReset = () => {
    setQuery('');
    setCut('all');
    setChannel('all');
    router.replace(pathname, { scroll: false });
  };

  const hasFilters = Boolean(query.trim() || cut !== 'all' || channel !== 'all');

  if (siteMode === 'production' && initialProducts.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-[#454955]/10 p-10 text-center space-y-4">
        <h2 className="font-editorial text-3xl text-[#454955]">{dict.catalog.noApprovedTitle}</h2>
        <p className="text-sm text-[#454955]/80 max-w-xl mx-auto leading-relaxed">
          {dict.catalog.noApprovedBody}
        </p>
        <Link
          href={`/${locale}/contact#rfq-form`}
          className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#3F7D20] text-white text-sm font-semibold"
        >
          {dict.nav.startInquiry}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {siteMode === 'staging' && (
        <div className="rounded-2xl bg-white border border-[#3F7D20]/25 p-5 space-y-1.5">
          <p className="text-xs font-semibold text-[#3F7D20]">{dict.catalog.stagingBannerTitle}</p>
          <p className="text-xs sm:text-sm text-[#454955]/80 leading-relaxed">
            {dict.catalog.stagingBannerBody}
          </p>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#454955]/10 p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#454955]/50 absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                syncUrl(e.target.value, cut, channel);
              }}
              placeholder={dict.catalog.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-4 rounded-xl border border-[#454955]/20 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 text-xs text-[#454955]/75">
            <span>{dict.catalog.resultsCount(filtered.length)}</span>
            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 font-semibold text-[#3F7D20] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{dict.catalog.resetFilters}</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setCut('all');
              syncUrl(query, 'all', channel);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              cut === 'all'
                ? 'bg-[#3F7D20] text-white'
                : 'bg-[#F3EFF5] text-[#454955] hover:bg-[#3F7D20]/10'
            }`}
          >
            {dict.catalog.allCuts}
          </button>
          {CUT_OPTIONS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCut(c);
                syncUrl(query, c, channel);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                cut === c
                  ? 'bg-[#3F7D20] text-white'
                  : 'bg-[#F3EFF5] text-[#454955] hover:bg-[#3F7D20]/10'
              }`}
            >
              {dict.cutLabels[c]}
            </button>
          ))}

          <span className="hidden sm:inline-block mx-1 h-4 w-px bg-[#454955]/15" />

          <button
            type="button"
            onClick={() => {
              setChannel('all');
              syncUrl(query, cut, 'all');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              channel === 'all'
                ? 'bg-[#454955] text-white'
                : 'bg-white border border-[#454955]/15 text-[#454955] hover:border-[#3F7D20]/40'
            }`}
          >
            {dict.catalog.allChannels}
          </button>
          {CHANNEL_OPTIONS.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => {
                setChannel(ch);
                syncUrl(query, cut, ch);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                channel === ch
                  ? 'bg-[#454955] text-white'
                  : 'bg-white border border-[#454955]/15 text-[#454955] hover:border-[#3F7D20]/40'
              }`}
            >
              {dict.channelLabels[ch]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#454955]/10 p-10 text-center space-y-3">
          <h2 className="font-editorial text-2xl text-[#454955]">{dict.catalog.emptyTitle}</h2>
          <p className="text-sm text-[#454955]/75">{dict.catalog.emptyBody}</p>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2 rounded-full bg-[#3F7D20] text-white text-xs font-semibold"
          >
            {dict.catalog.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="bg-white rounded-2xl border border-[#454955]/10 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="relative aspect-[4/3] w-full bg-[#F3EFF5]">
                  <Link href={`/${locale}/products/${product.slug}`} className="block w-full h-full">
                    <Image
                      src={product.imageUrl}
                      alt={product.imageAlt[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(product)}
                    className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#454955] hover:text-[#3F7D20] text-xs font-semibold shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{dict.catalog.quickView}</span>
                  </button>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#3F7D20]">
                      {dict.cutLabels[product.cutType]}
                    </span>
                    {siteMode === 'staging' && product.approvalStatus === 'staging_concept' && (
                      <span className="text-[#454955]/65">{dict.catalog.conceptLabel}</span>
                    )}
                  </div>
                  <h2 className="font-editorial text-2xl text-[#454955]">
                    <Link
                      href={`/${locale}/products/${product.slug}`}
                      className="hover:text-[#3F7D20] transition-colors"
                    >
                      {product.name[locale]}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#454955]/80 leading-relaxed">
                    {product.summary[locale]}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#454955]/10 flex items-center justify-between gap-2">
                <Link
                  href={`/${locale}/products/${product.slug}`}
                  className="text-xs font-semibold text-[#3F7D20] hover:underline"
                >
                  {dict.catalog.viewDetails}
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
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-xs font-semibold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{dict.catalog.addToShortlist}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#454955]/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name[locale]}
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewProduct(null);
          }}
        >
          <div className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#454955]/10">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[220px] bg-[#F3EFF5]">
                <Image
                  src={quickViewProduct.imageUrl}
                  alt={quickViewProduct.imageAlt[locale]}
                  fill
                  sizes="320px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="md:col-span-7 p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#3F7D20]">
                      {dict.cutLabels[quickViewProduct.cutType]}
                    </span>
                    <h3 className="font-editorial text-2xl text-[#454955]">
                      {quickViewProduct.name[locale]}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label={dict.nav.closeMenu}
                    className="w-8 h-8 rounded-full hover:bg-[#F3EFF5] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#454955]/85 leading-relaxed">
                  {quickViewProduct.description[locale]}
                </p>
                <p className="text-xs text-[#454955]/75 bg-[#F3EFF5] rounded-xl p-3">
                  {quickViewProduct.packagingNote[locale]}
                </p>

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
                    className="min-h-[42px] px-5 rounded-full bg-[#3F7D20] text-white text-xs font-semibold hover:bg-[#326619]"
                  >
                    {dict.catalog.addToShortlist}
                  </button>
                  <Link
                    href={`/${locale}/products/${quickViewProduct.slug}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="min-h-[42px] inline-flex items-center px-5 rounded-full border border-[#3F7D20] text-[#3F7D20] text-xs font-semibold hover:bg-[#3F7D20]/5"
                  >
                    {dict.catalog.viewDetails}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
