'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Plus, RotateCcw, Search, X } from 'lucide-react';
import { filterProducts } from '@/lib/domain';
import { getDictionary } from '@/lib/i18n';
import { showPreviewPlaceholders } from '@/lib/scenes';
import { useShortlist } from '@/components/providers/AppProviders';
import { ProductCarousel } from '@/components/catalog/ProductCarousel';
import { ProductCard } from '@/components/catalog/ProductCard';
import type { Locale, ProductCategory, ProductItem, SiteMode } from '@/lib/types';

const LAUNCH_CATEGORIES: ProductCategory[] = ['Fries', 'Wedges'];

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
      });
    }
  }

  const syncUrl = (patch: { q?: string; category?: string }) => {
    const next = {
      q: patch.q !== undefined ? patch.q : filters.q,
      category: patch.category !== undefined ? patch.category : filters.category,
    };
    setFilters(next);

    const params = new URLSearchParams();
    if (next.q.trim()) params.set('q', next.q.trim());
    if (next.category && next.category !== 'all') params.set('category', next.category);

    const qs = params.toString();
    setLastLocalQs(qs);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const currentQueryString = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.q.trim()) params.set('q', filters.q.trim());
    if (filters.category && filters.category !== 'all') params.set('category', filters.category);
    return params.toString();
  }, [filters.q, filters.category]);

  const filtered = useMemo(
    () =>
      filterProducts(initialProducts, {
        query: filters.q,
        category: filters.category,
        siteMode,
      }),
    [initialProducts, filters.q, filters.category, siteMode]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: initialProducts.length };
    for (const c of LAUNCH_CATEGORIES) {
      counts[c] = initialProducts.filter((p) => p.category === c).length;
    }
    return counts;
  }, [initialProducts]);

  const hasActiveFilters = Boolean(filters.q.trim() || filters.category !== 'all');

  const handleReset = () => {
    setFilters({ q: '', category: 'all' });
    setLastLocalQs('');
    router.replace(pathname, { scroll: false });
  };

  // No published SKUs in this mode
  if (initialProducts.length === 0) {
    return (
      <div className="bg-white border border-[#454955]/15 rounded-[10px] p-10 text-center space-y-4">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
          {dict.catalog.noApprovedTitle}
        </h2>
        <p className="text-sm sm:text-base text-[#454955]/80 max-w-xl mx-auto">
          {dict.catalog.noApprovedBody}
        </p>
        <Link
          href={`/${locale}/contact#rfq-form`}
          className="min-h-[44px] inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm font-semibold hover:bg-[#326619]"
        >
          <span>{dict.catalog.contactSalesCta}</span>
          <ArrowIcon className="w-4 h-4 stroke-[2]" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Category tabs (All / Fries / Wedges) + Search */}
      <div className="bg-white border border-[#454955]/12 rounded-[10px] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={dict.catalog.allCategories}>
          <button
            type="button"
            onClick={() => syncUrl({ category: 'all' })}
            className={`min-h-[40px] px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              filters.category === 'all'
                ? 'bg-[#3F7D20] text-white'
                : 'bg-[#F3EFF5] text-[#454955] hover:text-[#3F7D20]'
            }`}
          >
            {dict.catalog.allCategories} ({categoryCounts.all})
          </button>

          {LAUNCH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => syncUrl({ category: cat })}
              className={`min-h-[40px] px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filters.category === cat
                  ? 'bg-[#3F7D20] text-white'
                  : 'bg-[#F3EFF5] text-[#454955] hover:text-[#3F7D20]'
              }`}
            >
              {dict.categoryLabels[cat]} ({categoryCounts[cat]})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="w-4 h-4 text-[#454955]/50 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={filters.q}
              onChange={(e) => syncUrl({ q: e.target.value })}
              placeholder={dict.catalog.searchPlaceholder}
              className="w-full min-h-[42px] rounded-[10px] border border-[#454955]/20 bg-white ps-9 pe-3 text-sm text-[#454955] focus:outline-none focus:border-[#3F7D20]"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 rounded-[10px] border border-[#454955]/20 text-xs font-semibold text-[#454955] hover:border-[#3F7D20] hover:text-[#3F7D20] shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{dict.catalog.resetFilters}</span>
            </button>
          )}
        </div>
      </div>

      {/* Live count */}
      <div className="flex items-center justify-between text-sm text-[#454955]/80">
        <span data-testid="catalog-results-count" className="font-semibold">
          {dict.catalog.resultsCount(filtered.length)}
        </span>
      </div>

      {/* Results grid or empty state */}
      {filtered.length > 0 ? (
        <ProductCarousel locale={locale} count={filtered.length} key={currentQueryString}>
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              locale={locale}
              product={product}
              siteMode={siteMode}
              catalogQuery={currentQueryString}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </ProductCarousel>
      ) : (
        <div className="bg-white border border-[#454955]/15 rounded-[10px] p-10 text-center space-y-4">
          <h2 className="font-editorial text-2xl text-[#454955]">{dict.catalog.emptyTitle}</h2>
          <p className="text-sm text-[#454955]/80">{dict.catalog.emptyBody}</p>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm font-semibold hover:bg-[#326619]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{dict.catalog.resetFilters}</span>
          </button>
        </div>
      )}

      {/* SEO/GEO concise Q&A inside /products */}
      <section className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 space-y-5">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
          {dict.catalog.faqTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/12">
          {dict.catalog.faqItems.map((item) => (
            <div key={item.q} className="pt-4 md:pt-0 md:px-6 first:pt-0 first:md:ps-0 last:md:pe-0 space-y-2">
              <h3 className="text-base font-semibold text-[#454955]">{item.q}</h3>
              <p className="text-sm text-[#454955]/80 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Accessible Quick View Modal */}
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
              <span className="text-xs font-semibold text-[#3F7D20]">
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
              <div className="relative aspect-square w-full rounded-[10px] overflow-hidden bg-[#F3EFF5] border border-[#454955]/10">
                {!quickViewProduct.imagePending && quickViewProduct.imageUrl ? (
                  <Image
                    src={quickViewProduct.imageUrl}
                    alt={quickViewProduct.imageAlt[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-contain p-4"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#3F7D20] text-white text-xs font-bold">
                      {quickViewProduct.packCode ?? 'PACK'}
                    </span>
                    <span className="font-mono text-xs text-[#454955]" dir="ltr">
                      {quickViewProduct.slug}
                    </span>
                    {showPreviewPlaceholders(siteMode) && (
                      <span className="text-[11px] text-[#454955]/75">
                        {isRtl ? 'بانتظار صورة العبوة المعتمدة' : 'Awaiting approved packshot'}
                      </span>
                    )}
                  </div>
                )}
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
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{dict.catalog.addToShortlist}</span>
                  </button>
                  <Link
                    href={
                      currentQueryString
                        ? `/${locale}/products/${quickViewProduct.slug}?from=${encodeURIComponent(currentQueryString)}`
                        : `/${locale}/products/${quickViewProduct.slug}`
                    }
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold"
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
    </div>
  );
}
