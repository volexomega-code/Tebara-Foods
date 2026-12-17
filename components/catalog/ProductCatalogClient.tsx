'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Plus, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  filterProducts,
  PRODUCT_ATTRIBUTES,
  PRODUCT_CATEGORIES,
  PRODUCT_CUT_TYPES,
  PRODUCT_FAMILIES,
} from '@/lib/domain';
import { getDictionary } from '@/lib/i18n';
import { useShortlist } from '@/components/providers/AppProviders';
import { ProductCard } from '@/components/catalog/ProductCard';
import type { Locale, PackagingChannel, ProductItem, SiteMode } from '@/lib/types';

const CHANNEL_OPTIONS: PackagingChannel[] = ['horeca', 'retail', 'distribution', 'export'];

interface FilterPatch {
  q?: string;
  category?: string;
  family?: string;
  cut?: string;
  skinOn?: string;
  attribute?: string;
  channel?: string;
}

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
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { addItem, setDrawerOpen } = useShortlist();

  const urlQs = searchParams.toString();
  const [filters, setFilters] = useState(() => ({
    q: searchParams.get('q') ?? '',
    category: searchParams.get('category') ?? 'all',
    family: searchParams.get('family') ?? 'all',
    cut: searchParams.get('cut') ?? 'all',
    skinOn: searchParams.get('skinOn') ?? 'all',
    attribute: searchParams.get('attribute') ?? 'all',
    channel: searchParams.get('channel') ?? 'all',
  }));
  const [prevUrlQs, setPrevUrlQs] = useState(urlQs);
  const [lastLocalQs, setLastLocalQs] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  if (prevUrlQs !== urlQs) {
    setPrevUrlQs(urlQs);
    if (lastLocalQs !== urlQs) {
      setFilters({
        q: searchParams.get('q') ?? '',
        category: searchParams.get('category') ?? 'all',
        family: searchParams.get('family') ?? 'all',
        cut: searchParams.get('cut') ?? 'all',
        skinOn: searchParams.get('skinOn') ?? 'all',
        attribute: searchParams.get('attribute') ?? 'all',
        channel: searchParams.get('channel') ?? 'all',
      });
    }
  }

  const queryInput = filters.q;
  const category = filters.category;
  const family = filters.family;
  const cut = filters.cut;
  const skinOn = filters.skinOn;
  const attribute = filters.attribute;
  const channel = filters.channel;

  const syncUrl = (patch: FilterPatch) => {
    const next = {
      q: patch.q !== undefined ? patch.q : filters.q,
      category: patch.category !== undefined ? patch.category : filters.category,
      family: patch.family !== undefined ? patch.family : filters.family,
      cut: patch.cut !== undefined ? patch.cut : filters.cut,
      skinOn: patch.skinOn !== undefined ? patch.skinOn : filters.skinOn,
      attribute: patch.attribute !== undefined ? patch.attribute : filters.attribute,
      channel: patch.channel !== undefined ? patch.channel : filters.channel,
    };
    setFilters(next);

    const params = new URLSearchParams();
    if (next.q.trim()) params.set('q', next.q.trim());
    if (next.category && next.category !== 'all') params.set('category', next.category);
    if (next.family && next.family !== 'all') params.set('family', next.family);
    if (next.cut && next.cut !== 'all') params.set('cut', next.cut);
    if (next.skinOn && next.skinOn !== 'all') params.set('skinOn', next.skinOn);
    if (next.attribute && next.attribute !== 'all') params.set('attribute', next.attribute);
    if (next.channel && next.channel !== 'all') params.set('channel', next.channel);

    const qs = params.toString();
    setLastLocalQs(qs);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const currentQueryString = useMemo(() => {
    const params = new URLSearchParams();
    if (queryInput.trim()) params.set('q', queryInput.trim());
    if (category && category !== 'all') params.set('category', category);
    if (family && family !== 'all') params.set('family', family);
    if (cut && cut !== 'all') params.set('cut', cut);
    if (skinOn && skinOn !== 'all') params.set('skinOn', skinOn);
    if (attribute && attribute !== 'all') params.set('attribute', attribute);
    if (channel && channel !== 'all') params.set('channel', channel);
    return params.toString();
  }, [queryInput, category, family, cut, skinOn, attribute, channel]);

  const filtered = useMemo(
    () =>
      filterProducts(initialProducts, {
        query: queryInput,
        category,
        family,
        cut,
        skinOn,
        attribute,
        channel,
        siteMode,
      }),
    [initialProducts, queryInput, category, family, cut, skinOn, attribute, channel, siteMode]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: initialProducts.length };
    for (const c of PRODUCT_CATEGORIES) {
      counts[c] = initialProducts.filter((p) => p.category === c).length;
    }
    return counts;
  }, [initialProducts]);

  const handleReset = () => {
    const empty = {
      q: '',
      category: 'all',
      family: 'all',
      cut: 'all',
      skinOn: 'all',
      attribute: 'all',
      channel: 'all',
    };
    setFilters(empty);
    setLastLocalQs('');
    router.replace(pathname, { scroll: false });
  };

  const activeChips: Array<{ key: string; label: string; clear: () => void }> = [];
  if (queryInput.trim()) {
    activeChips.push({
      key: 'q',
      label: `"${queryInput.trim()}"`,
      clear: () => syncUrl({ q: '' }),
    });
  }
  if (category !== 'all') {
    activeChips.push({
      key: 'category',
      label: `${dict.catalog.categoryFilterLabel}: ${
        dict.categoryLabels[category as keyof typeof dict.categoryLabels] ?? category
      }`,
      clear: () => syncUrl({ category: 'all' }),
    });
  }
  if (family !== 'all') {
    activeChips.push({
      key: 'family',
      label: `${dict.catalog.familyFilterLabel}: ${
        dict.familyLabels[family as keyof typeof dict.familyLabels] ?? family
      }`,
      clear: () => syncUrl({ family: 'all' }),
    });
  }
  if (cut !== 'all') {
    activeChips.push({
      key: 'cut',
      label: `${dict.catalog.cutFilterLabel}: ${
        dict.cutLabels[cut as keyof typeof dict.cutLabels] ?? cut
      }`,
      clear: () => syncUrl({ cut: 'all' }),
    });
  }
  if (skinOn !== 'all') {
    activeChips.push({
      key: 'skinOn',
      label: `${dict.catalog.skinFilterLabel}: ${
        skinOn === 'skin-on' ? dict.catalog.skinOnOnly : dict.catalog.peeledOnly
      }`,
      clear: () => syncUrl({ skinOn: 'all' }),
    });
  }
  if (attribute !== 'all') {
    activeChips.push({
      key: 'attribute',
      label: `${dict.catalog.attributeFilterLabel}: ${
        dict.attributeLabels[attribute as keyof typeof dict.attributeLabels] ?? attribute
      }`,
      clear: () => syncUrl({ attribute: 'all' }),
    });
  }
  if (channel !== 'all') {
    activeChips.push({
      key: 'channel',
      label: `${dict.catalog.channelFilterLabel}: ${
        dict.channelLabels[channel as keyof typeof dict.channelLabels] ?? channel
      }`,
      clear: () => syncUrl({ channel: 'all' }),
    });
  }

  if (siteMode === 'production' && initialProducts.length === 0) {
    return (
      <div className="bg-white border border-[#454955]/15 rounded-[10px] py-14 px-6 text-center space-y-4">
        <h2 className="font-editorial text-3xl text-[#454955]">{dict.catalog.noApprovedTitle}</h2>
        <p className="text-sm text-[#454955]/80 max-w-xl mx-auto leading-relaxed">
          {dict.catalog.noApprovedBody}
        </p>
        <Link
          href={`/${locale}/contact#rfq-form`}
          className="inline-flex items-center justify-center min-h-[44px] px-7 rounded-full bg-[#3F7D20] text-white text-sm font-semibold"
        >
          {dict.nav.startInquiry}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {siteMode === 'staging' && (
        <div className="bg-white border border-[#3F7D20]/25 rounded-[10px] px-6 py-4 space-y-1">
          <p className="text-xs font-semibold text-[#3F7D20]">{dict.catalog.stagingBannerTitle}</p>
          <p className="text-xs sm:text-sm text-[#454955]/80 leading-relaxed">
            {dict.catalog.stagingBannerBody}
          </p>
        </div>
      )}

      {/* Multi-Facet Search & Filter Workspace */}
      <div className="bg-white border border-[#454955]/15 rounded-[10px] p-5 sm:p-6 space-y-5">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#454955]/10 pb-4">
          <button
            type="button"
            data-testid="catalog-category-all"
            onClick={() => syncUrl({ category: 'all' })}
            className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs sm:text-sm font-semibold transition-colors ${
              category === 'all'
                ? 'bg-[#3F7D20] text-white'
                : 'bg-[#F3EFF5] text-[#454955] hover:text-[#3F7D20]'
            }`}
          >
            {dict.catalog.allCategories} ({categoryCounts.all ?? 0})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-testid={`catalog-category-${cat}`}
              onClick={() => syncUrl({ category: cat })}
              className={`whitespace-nowrap px-4 py-2 rounded-[10px] text-xs sm:text-sm font-semibold transition-colors ${
                category === cat
                  ? 'bg-[#3F7D20] text-white'
                  : 'bg-[#F3EFF5] text-[#454955] hover:text-[#3F7D20]'
              }`}
            >
              {dict.categoryLabels[cat]} ({categoryCounts[cat] ?? 0})
            </button>
          ))}
        </div>

        {/* Search + Result Counter */}
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#454955]/50 absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              data-testid="catalog-search-input"
              value={queryInput}
              onChange={(e) => syncUrl({ q: e.target.value })}
              placeholder={dict.catalog.searchPlaceholder}
              aria-label={dict.catalog.searchPlaceholder}
              className="w-full min-h-[46px] ps-10 pe-10 border border-[#454955]/25 rounded-[10px] bg-[#F3EFF5]/40 text-sm text-[#454955] focus:bg-white focus:border-[#3F7D20] focus:outline-none transition-colors"
            />
            {queryInput && (
              <button
                type="button"
                aria-label={dict.catalog.resetFilters}
                onClick={() => syncUrl({ q: '' })}
                className="absolute end-3 top-1/2 -translate-y-1/2 p-1 text-[#454955]/60 hover:text-[#454955]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs sm:text-sm font-medium text-[#454955]/80">
            <span data-testid="catalog-results-count">{dict.catalog.resultsCount(filtered.length)}</span>
            {activeChips.length > 0 && (
              <button
                type="button"
                data-testid="catalog-reset-btn"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 font-semibold text-[#3F7D20] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{dict.catalog.resetFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Multi-Facet Select Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 border-t border-[#454955]/10 pt-4">
          <label className="space-y-1 block">
            <span className="text-[11px] font-semibold text-[#454955]/75 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-[#3F7D20]" />
              <span>{dict.catalog.familyFilterLabel}</span>
            </span>
            <select
              aria-label={dict.catalog.familyFilterLabel}
              value={family}
              onChange={(e) => syncUrl({ family: e.target.value })}
              className="w-full min-h-[42px] px-3 text-xs sm:text-sm border border-[#454955]/20 rounded-[10px] bg-white text-[#454955] focus:border-[#3F7D20] focus:outline-none"
            >
              <option value="all">{dict.catalog.allFamilies}</option>
              {PRODUCT_FAMILIES.map((f) => (
                <option key={f} value={f}>
                  {dict.familyLabels[f]}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 block">
            <span className="text-[11px] font-semibold text-[#454955]/75 block">
              {dict.catalog.cutFilterLabel}
            </span>
            <select
              aria-label={dict.catalog.cutFilterLabel}
              value={cut}
              onChange={(e) => syncUrl({ cut: e.target.value })}
              className="w-full min-h-[42px] px-3 text-xs sm:text-sm border border-[#454955]/20 rounded-[10px] bg-white text-[#454955] focus:border-[#3F7D20] focus:outline-none"
            >
              <option value="all">{dict.catalog.allCuts}</option>
              {PRODUCT_CUT_TYPES.map((c) => (
                <option key={c} value={c}>
                  {dict.cutLabels[c]}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 block">
            <span className="text-[11px] font-semibold text-[#454955]/75 block">
              {dict.catalog.skinFilterLabel}
            </span>
            <select
              aria-label={dict.catalog.skinFilterLabel}
              value={skinOn}
              onChange={(e) => syncUrl({ skinOn: e.target.value })}
              className="w-full min-h-[42px] px-3 text-xs sm:text-sm border border-[#454955]/20 rounded-[10px] bg-white text-[#454955] focus:border-[#3F7D20] focus:outline-none"
            >
              <option value="all">{dict.catalog.allSkinOptions}</option>
              <option value="skin-on">{dict.catalog.skinOnOnly}</option>
              <option value="peeled">{dict.catalog.peeledOnly}</option>
            </select>
          </label>

          <label className="space-y-1 block">
            <span className="text-[11px] font-semibold text-[#454955]/75 block">
              {dict.catalog.attributeFilterLabel}
            </span>
            <select
              aria-label={dict.catalog.attributeFilterLabel}
              value={attribute}
              onChange={(e) => syncUrl({ attribute: e.target.value })}
              className="w-full min-h-[42px] px-3 text-xs sm:text-sm border border-[#454955]/20 rounded-[10px] bg-white text-[#454955] focus:border-[#3F7D20] focus:outline-none"
            >
              <option value="all">{dict.catalog.allAttributes}</option>
              {PRODUCT_ATTRIBUTES.map((attr) => (
                <option key={attr} value={attr}>
                  {dict.attributeLabels[attr]}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 block">
            <span className="text-[11px] font-semibold text-[#454955]/75 block">
              {dict.catalog.channelFilterLabel}
            </span>
            <select
              aria-label={dict.catalog.channelFilterLabel}
              value={channel}
              onChange={(e) => syncUrl({ channel: e.target.value })}
              className="w-full min-h-[42px] px-3 text-xs sm:text-sm border border-[#454955]/20 rounded-[10px] bg-white text-[#454955] focus:border-[#3F7D20] focus:outline-none"
            >
              <option value="all">{dict.catalog.allChannels}</option>
              {CHANNEL_OPTIONS.map((ch) => (
                <option key={ch} value={ch}>
                  {dict.channelLabels[ch]}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#454955]/10">
            <span className="text-xs font-semibold text-[#454955]/70">
              {dict.catalog.activeFiltersLabel}:
            </span>
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[10px] bg-[#F3EFF5] border border-[#3F7D20]/25 text-xs font-medium text-[#454955] hover:border-[#3F7D20]"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3 text-[#3F7D20]" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#454955]/15 rounded-[10px] py-14 px-6 text-center space-y-4">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
            {dict.catalog.emptyTitle}
          </h2>
          <p className="text-sm text-[#454955]/75 max-w-lg mx-auto">{dict.catalog.emptyBody}</p>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[42px] px-6 rounded-full bg-[#3F7D20] text-white text-xs font-semibold"
          >
            {dict.catalog.resetFilters}
          </button>
        </div>
      ) : (
        <div
          data-testid="catalog-product-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              locale={locale}
              product={product}
              siteMode={siteMode}
              catalogQuery={currentQueryString || undefined}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      {/* Products for Foodservice & Multi-Channel RFQ Consolidation Banner */}
      <div className="bg-white border border-[#3F7D20]/20 rounded-[10px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-semibold text-[#3F7D20]">
            {dict.catalog.primaryCategoryLabel}
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
            {dict.catalog.foodserviceBannerTitle}
          </h2>
          <p className="text-sm text-[#454955]/80 leading-relaxed">
            {dict.catalog.foodserviceBannerBody}
          </p>
        </div>
        <Link
          href={`/${locale}/contact#rfq-form`}
          className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] px-7 text-sm font-semibold text-white transition-colors shrink-0"
        >
          <span>{dict.catalog.requestQuoteCta}</span>
          <ArrowIcon className="w-4 h-4 stroke-[2]" />
        </Link>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#454955]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name[locale]}
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewProduct(null);
          }}
        >
          <div className="w-full max-w-2xl bg-white rounded-[10px] overflow-hidden shadow-2xl border border-[#454955]/15">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative aspect-square bg-white border-b md:border-b-0 md:border-e border-[#454955]/10">
                <Image
                  src={quickViewProduct.imageUrl}
                  alt={quickViewProduct.imageAlt[locale]}
                  fill
                  sizes="320px"
                  referrerPolicy="no-referrer"
                  className="object-contain p-5"
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#3F7D20]">
                      {dict.categoryLabels[quickViewProduct.category]} ·{' '}
                      {dict.cutLabels[quickViewProduct.cutType]}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
                      {quickViewProduct.name[locale]}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label={dict.nav.closeMenu}
                    className="w-9 h-9 rounded-full hover:bg-[#F3EFF5] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#454955]/85 leading-relaxed">
                  {quickViewProduct.description[locale]}
                </p>
                <p className="text-xs text-[#454955]/80 bg-[#F3EFF5] rounded-[10px] p-3.5 border-s-2 border-[#3F7D20]">
                  {quickViewProduct.packagingNote[locale]}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    href={`/${locale}/contact?product=${quickViewProduct.slug}#rfq-form`}
                    onClick={() => setQuickViewProduct(null)}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#3F7D20] text-white text-xs font-semibold hover:bg-[#326619]"
                  >
                    <span>{dict.catalog.requestQuoteCta}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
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
                    className="min-h-[42px] inline-flex items-center gap-1 px-4 rounded-full border border-[#3F7D20] text-[#3F7D20] text-xs font-semibold hover:bg-[#F3EFF5]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{dict.catalog.addToShortlist}</span>
                  </button>
                  <Link
                    href={`/${locale}/products/${quickViewProduct.slug}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="min-h-[42px] inline-flex items-center px-3 text-xs font-semibold text-[#454955] hover:text-[#3F7D20] hover:underline"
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
