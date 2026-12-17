'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Leaf,
  Plus,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { useShortlist } from '@/components/providers/AppProviders';
import { getDictionary } from '@/lib/i18n';
import type {
  Locale,
  ProductCategory,
  ProductItem,
  ResourceArticle,
  SiteMode,
} from '@/lib/types';

const CATEGORY_TABS: Array<{ id: 'all' | ProductCategory }> = [
  { id: 'all' },
  { id: 'Fries' },
  { id: 'Wedges' },
  { id: 'Slices' },
  { id: 'Potato Specialties' },
];

export function HomeView({
  locale,
  products,
  resources,
  siteMode,
}: {
  locale: Locale;
  products: ProductItem[];
  resources: ResourceArticle[];
  siteMode: SiteMode;
}) {
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const { addItem, setDrawerOpen } = useShortlist();

  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategory>('all');
  const [spotlightId, setSpotlightId] = useState<string>(products[0]?.id ?? '');

  const visibleCatalog = useMemo(() => {
    if (selectedCategory === 'all') return products;
    const filtered = products.filter((p) => p.category === selectedCategory);
    return filtered.length > 0 ? filtered : products;
  }, [products, selectedCategory]);

  const spotlightProduct = useMemo(() => {
    return (
      visibleCatalog.find((p) => p.id === spotlightId) ??
      visibleCatalog[0] ??
      products[0] ??
      null
    );
  }, [visibleCatalog, spotlightId, products]);

  const companionProducts = useMemo(() => {
    if (!spotlightProduct) return visibleCatalog;
    return visibleCatalog.filter((p) => p.id !== spotlightProduct.id);
  }, [visibleCatalog, spotlightProduct]);

  return (
    <div>
      {/* Section 01: Full-Width Cinematic Editorial Hero */}
      <section className="relative min-h-[74vh] lg:min-h-[82vh] flex items-end lg:items-center overflow-hidden bg-[#1e2420]">
        <Image
          src="/images/v4-hero-composition.jpg"
          alt={
            isRtl
              ? 'بطاطس مقلية ذهبية مقرمشة من Tebara Foods مع عبوة خضراء تطل على حقول البطاطس المصرية'
              : 'Golden straight-cut Tebara Foods fries beside forest-green packaging overlooking Egyptian potato fields'
          }
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />

        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#1a201b]/90 via-[#1a201b]/65 to-[#1a201b]/20'
              : 'bg-gradient-to-r from-[#1a201b]/90 via-[#1a201b]/65 to-[#1a201b]/20'
          }`}
        />

        <div className="relative z-10 w-full mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="max-w-2xl space-y-6 text-white"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#72B01D]">
              <Leaf className="w-4 h-4 stroke-[2]" />
              <span>
                Tebara Foods · {isRtl ? 'الزراعة والصناعة الغذائية' : 'Agricultural Food Industry'}
              </span>
            </div>

            <h1 className="font-editorial text-[44px] sm:text-[62px] lg:text-[78px] leading-[1.03] text-white">
              {dict.home.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              {dict.home.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/${locale}/products`}
                className="min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] px-8 text-sm font-semibold text-white transition-colors"
              >
                <span>{dict.home.exploreProducts}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>

              <Link
                href={`/${locale}/contact#rfq-form`}
                className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full border border-white/75 bg-white/10 backdrop-blur-xs hover:bg-white hover:text-[#3F7D20] px-8 text-sm font-semibold text-white transition-colors"
              >
                <span>{dict.home.startInquiry}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      {/* Section 02: Interactive Product Discovery — 24-Product Category Explorer & Square Studio Spotlight */}
      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="space-y-6 border-b border-[#454955]/12 pb-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-3">
                <span className="block text-xs font-semibold text-[#3F7D20]">
                  {dict.home.rangeEyebrow}
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl leading-[1.08] text-[#454955]">
                  {dict.home.rangeTitle}
                </h2>
                <p className="text-base text-[#454955]/80 leading-relaxed">
                  {dict.home.rangeSubtitle}
                </p>
              </div>
              <Link
                href={`/${locale}/products`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline shrink-0"
              >
                <span>{dict.home.viewAllProducts}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-6 pt-2 border-t border-[#454955]/10">
              {CATEGORY_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                const count =
                  tab.id === 'all'
                    ? products.length
                    : products.filter((p) => p.category === tab.id).length;
                const label =
                  tab.id === 'all' ? dict.catalog.allCategories : dict.categoryLabels[tab.id];
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={`home-category-tab-${tab.id}`}
                    onClick={() => {
                      setSelectedCategory(tab.id);
                      const firstMatch =
                        tab.id === 'all'
                          ? products[0]
                          : products.find((p) => p.category === tab.id) ?? products[0];
                      if (firstMatch) setSpotlightId(firstMatch.id);
                    }}
                    className={`whitespace-nowrap px-2 py-2 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                      active
                        ? 'border-[#3F7D20] text-[#3F7D20]'
                        : 'border-transparent text-[#454955]/70 hover:text-[#454955]'
                    }`}
                  >
                    {label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {spotlightProduct && (
            <div
              data-testid="home-product-spotlight"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 lg:p-10"
            >
              <div className="lg:col-span-5">
                <div className="relative aspect-square w-full max-w-[420px] mx-auto bg-white border border-[#454955]/10 rounded-[10px] overflow-hidden">
                  <Image
                    src={spotlightProduct.imageUrl}
                    alt={spotlightProduct.imageAlt[locale]}
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    referrerPolicy="no-referrer"
                    className="object-contain p-4 sm:p-6"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="text-[#3F7D20]">
                      {dict.home.featuredSelectionLabel} · {dict.categoryLabels[spotlightProduct.category]}
                    </span>
                    <span className="text-[#454955]/45">·</span>
                    <span className="text-[#454955]/75">{dict.cutLabels[spotlightProduct.cutType]}</span>
                    {spotlightProduct.skinOn && (
                      <span className="px-2.5 py-0.5 rounded-[10px] bg-[#F3EFF5] text-[#3F7D20]">
                        {dict.catalog.skinOnOnly}
                      </span>
                    )}
                    {siteMode === 'staging' &&
                      spotlightProduct.approvalStatus === 'staging_concept' && (
                        <span className="px-2.5 py-0.5 rounded-[10px] bg-[#F3EFF5] text-[#454955]/70">
                          {dict.catalog.conceptLabel}
                        </span>
                      )}
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
                    {spotlightProduct.name[locale]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
                    {spotlightProduct.description[locale]}
                  </p>
                </div>

                <dl className="divide-y divide-[#454955]/12 border-t border-b border-[#454955]/12 text-xs sm:text-sm">
                  {spotlightProduct.specifications.slice(0, 3).map((spec) => (
                    <div
                      key={spec.label.en}
                      className="py-2.5 flex items-baseline justify-between gap-4"
                    >
                      <dt className="font-semibold text-[#454955]/75">{spec.label[locale]}</dt>
                      <dd className="text-end text-[#454955] font-medium">{spec.value[locale]}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={`/${locale}/contact?product=${spotlightProduct.slug}#rfq-form`}
                    className="min-h-[46px] inline-flex items-center gap-2 px-6 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{dict.catalog.requestQuoteCta}</span>
                    <ArrowIcon className="w-4 h-4 stroke-[2]" />
                  </Link>
                  <button
                    type="button"
                    data-testid="home-spotlight-shortlist-btn"
                    onClick={() => {
                      addItem({
                        productId: spotlightProduct.id,
                        productSlug: spotlightProduct.slug,
                        variantId: spotlightProduct.variants[0]?.id,
                        quantity: 1,
                      });
                      setDrawerOpen(true);
                    }}
                    className="min-h-[46px] inline-flex items-center gap-2 px-5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold transition-colors"
                  >
                    <Plus className="w-4 h-4 stroke-[2]" />
                    <span>{dict.catalog.addToShortlist}</span>
                  </button>
                  <Link
                    href={`/${locale}/products/${spotlightProduct.slug}`}
                    className="text-sm font-semibold text-[#454955] hover:text-[#3F7D20] px-2 underline-offset-4 hover:underline"
                  >
                    {dict.catalog.viewDetails}
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Companion Selection Row */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-editorial text-2xl text-[#454955]">
                {dict.home.discoverCutsTitle}
              </h3>
              <Link
                href={
                  selectedCategory === 'all'
                    ? `/${locale}/products`
                    : `/${locale}/products?category=${encodeURIComponent(selectedCategory)}`
                }
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3F7D20] hover:underline"
              >
                <span>{dict.home.viewAllProducts}</span>
                <ArrowIcon className="w-3.5 h-3.5 stroke-[2]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {companionProducts.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#454955]/12 rounded-[10px] p-4 flex items-center gap-3.5 hover:border-[#3F7D20]/45 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setSpotlightId(item.id)}
                    className="relative w-20 h-20 shrink-0 bg-white border border-[#454955]/10 rounded-[10px] overflow-hidden"
                    aria-label={item.name[locale]}
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt[locale]}
                      fill
                      sizes="80px"
                      referrerPolicy="no-referrer"
                      className="object-contain p-1.5"
                    />
                  </button>
                  <div className="space-y-1 min-w-0">
                    <span className="block text-[11px] font-semibold text-[#3F7D20] truncate">
                      {dict.cutLabels[item.cutType]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSpotlightId(item.id)}
                      className="block text-start font-editorial text-lg leading-snug text-[#454955] hover:text-[#3F7D20] transition-colors line-clamp-2"
                    >
                      {item.name[locale]}
                    </button>
                    <Link
                      href={`/${locale}/products/${item.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#3F7D20] hover:underline"
                    >
                      <span>{dict.catalog.viewDetails}</span>
                      <ArrowIcon className="w-3 h-3 stroke-[2]" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Range Discovery Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
            {[
              {
                label: dict.categoryLabels.Fries,
                sub: isRtl ? '12 منتجاً' : '12 Products',
                href: `/${locale}/products?category=Fries`,
              },
              {
                label: dict.categoryLabels.Wedges,
                sub: isRtl ? '4 منتجات' : '4 Products',
                href: `/${locale}/products?category=Wedges`,
              },
              {
                label: dict.categoryLabels.Slices,
                sub: isRtl ? '4 منتجات' : '4 Products',
                href: `/${locale}/products?category=Slices`,
              },
              {
                label: dict.categoryLabels['Potato Specialties'],
                sub: isRtl ? '4 منتجات' : '4 Products',
                href: `/${locale}/products?category=${encodeURIComponent('Potato Specialties')}`,
              },
              {
                label: dict.catalog.skinOnOnly,
                sub: isRtl ? 'تشكيلة القشرة الطبيعية' : 'Rustic Skin-On Cuts',
                href: `/${locale}/products?skinOn=skin-on`,
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white border border-[#454955]/12 hover:border-[#3F7D20] rounded-[10px] p-4 transition-colors group"
              >
                <span className="block text-sm font-semibold text-[#454955] group-hover:text-[#3F7D20]">
                  {item.label}
                </span>
                <span className="block text-xs text-[#454955]/70 mt-0.5">{item.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: From Field to Future — Editorial Connected Chain */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
                <Sprout className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
                <span>{dict.home.sourcingEyebrow}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#454955] leading-[1.08]">
                {dict.home.sourcingTitle}
              </h2>
              <p className="text-base text-[#454955]/85 leading-relaxed">
                {dict.home.sourcingBody}
              </p>
              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline pt-1"
              >
                <span>{dict.home.sourcingCta}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>

            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#F3EFF5]">
              <Image
                src="/images/sourcing-potato-harvest.jpg"
                alt={
                  isRtl
                    ? 'بطاطس طازجة محصودة في صناديق خشبية بجانب حقول خضراء'
                    : 'Freshly harvested golden potatoes in woven field crates beside green crops'
                }
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#454955]/15">
            {dict.home.sourcingSteps.map((step) => (
              <div
                key={step.step}
                className="pt-6 pb-4 pe-6 border-b lg:border-b-0 border-[#454955]/10 space-y-2"
              >
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#72B01D]" />
                  <span className="text-xs font-bold tracking-wider text-[#3F7D20]">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl text-[#454955]">{step.title}</h3>
                <p className="text-sm text-[#454955]/80 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="office" />

      {/* Section 04: Differentiated Business Solutions (Editorial Channel Showcases) */}
      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-16">
          <div className="max-w-2xl space-y-3">
            <span className="block text-xs font-semibold text-[#3F7D20]">
              {dict.home.segmentsEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl leading-[1.08] text-[#454955]">
              {dict.home.segmentsTitle}
            </h2>
            <p className="text-base text-[#454955]/80 leading-relaxed">
              {dict.home.segmentsSubtitle}
            </p>
          </div>

          {/* HoReCa Showcase Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[10px] border border-[#454955]/12 overflow-hidden">
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/v4-horeca-kitchen.jpg"
                alt={
                  isRtl
                    ? 'شيف يقدم بطاطس مقلية ذهبية وودجز في مطبخ تجاري احترافي'
                    : 'Chef plating crispy golden French fries and potato wedges on a commercial kitchen pass'
                }
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-8 lg:p-10 space-y-4">
              <span className="text-xs font-semibold text-[#3F7D20]">
                {dict.home.segments[0]?.channel}
              </span>
              <h3 className="font-editorial text-3xl text-[#454955]">
                {dict.home.segments[0]?.title}
              </h3>
              <p className="text-sm sm:text-base text-[#454955]/80 leading-relaxed">
                {dict.home.segments[0]?.desc}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/${locale}/products?channel=horeca`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
                >
                  <span>{dict.home.exploreProducts}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
                <Link
                  href={dict.home.segments[0]?.href ?? `/${locale}/work-with-us#horeca`}
                  className="text-xs font-semibold text-[#454955]/75 hover:text-[#3F7D20]"
                >
                  {dict.nav.workWithUs}
                </Link>
              </div>
            </div>
          </div>

          {/* Retail & Packaging Collection Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[10px] border border-[#454955]/12 overflow-hidden">
            <div className="lg:col-span-5 p-8 lg:p-10 space-y-4 order-2 lg:order-1">
              <span className="text-xs font-semibold text-[#3F7D20]">
                {dict.home.segments[1]?.channel}
              </span>
              <h3 className="font-editorial text-3xl text-[#454955]">
                {dict.home.segments[1]?.title}
              </h3>
              <p className="text-sm sm:text-base text-[#454955]/80 leading-relaxed">
                {dict.home.segments[1]?.desc}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/${locale}/products?channel=retail`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
                >
                  <span>{dict.home.exploreProducts}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
                <Link
                  href={dict.home.segments[1]?.href ?? `/${locale}/work-with-us#retail`}
                  className="text-xs font-semibold text-[#454955]/75 hover:text-[#3F7D20]"
                >
                  {dict.nav.workWithUs}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden order-1 lg:order-2">
              <Image
                src="/images/v4-packaging-collection.jpg"
                alt={
                  isRtl
                    ? 'مجموعة عبوات التجزئة الخضراء وكيس الهوريكا الشفاف للبطاطس المجمدة'
                    : 'Forest green retail frozen potato pouches and transparent commercial foodservice pack concept'
                }
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>

          {/* Regional Distribution & International Export Hairline Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#454955]/15 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/15">
            {dict.home.segments.slice(2, 4).map((seg) => (
              <Link
                key={seg.id}
                href={seg.href}
                className="group py-8 md:px-8 first:md:ps-0 last:md:pe-0 flex flex-col justify-between gap-4 hover:bg-white/60 transition-colors rounded-[10px]"
              >
                <div className="space-y-2.5">
                  <span className="block text-xs font-semibold text-[#3F7D20]">{seg.channel}</span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#454955] group-hover:text-[#3F7D20] transition-colors">
                    {seg.title}
                  </h3>
                  <p className="text-sm text-[#454955]/80 leading-relaxed">{seg.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F7D20]">
                  <span>{dict.nav.startInquiry}</span>
                  <ArrowIcon className="w-3.5 h-3.5 stroke-[2]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Quality, IQF Discipline & Verified Documentation */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#F3EFF5]">
              <Image
                src="/images/v4-iqf-sorting.jpg"
                alt={
                  isRtl
                    ? 'شرائح بطاطس متجانسة على خط الفرز والتجميد السريع الفردي'
                    : 'Uniform peeled potato strips moving along a stainless steel IQF sorting conveyor'
                }
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
                <ShieldCheck className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
                <span>{dict.home.qualityEyebrow}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955] leading-tight">
                {dict.home.qualityTitle}
              </h2>
              <p className="text-base text-[#454955]/85 leading-relaxed">
                {dict.home.qualityBody}
              </p>
              <ul className="space-y-3 border-t border-[#454955]/12 pt-4">
                {dict.home.qualityPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-[#454955]/85">
                    <CheckCircle2 className="w-5 h-5 text-[#3F7D20] shrink-0 mt-0.5 stroke-[1.75]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/quality`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline pt-1"
              >
                <span>{dict.home.qualityCta}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>
          </div>

          {/* Commercial Resources Ledger */}
          <div className="space-y-6 border-t border-[#454955]/12 pt-12">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#3F7D20]">
                  {dict.home.resourcesEyebrow}
                </span>
                <h2 className="font-editorial text-3xl text-[#454955]">
                  {dict.home.resourcesTitle}
                </h2>
              </div>
              <Link
                href={`/${locale}/resources`}
                className="text-sm font-semibold text-[#3F7D20] hover:underline"
              >
                {dict.nav.resources}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/12 border-t border-[#454955]/12">
              {resources.map((article) => (
                <article
                  key={article.slug}
                  className="py-6 md:px-8 first:md:ps-0 last:md:pe-0 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase text-[#3F7D20]">
                      {article.category}
                    </span>
                    <h3 className="font-editorial text-2xl text-[#454955]">
                      {article.title[locale]}
                    </h3>
                    <p className="text-sm text-[#454955]/80 leading-relaxed">
                      {article.excerpt[locale]}
                    </p>
                  </div>
                  <Link
                    href={`/${locale}/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3F7D20] hover:underline"
                  >
                    <span>{dict.home.readArticle}</span>
                    <ArrowIcon className="w-4 h-4 stroke-[2]" />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* Office Green Conversion Band */}
          <div className="bg-[#3F7D20] text-white rounded-[10px] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <h2 className="font-editorial text-3xl sm:text-4xl text-white">
                {dict.home.ctaTitle}
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                {dict.home.ctaSubtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/contact#rfq-form`}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#3F7D20] hover:bg-[#F3EFF5] px-8 text-sm font-semibold transition-colors shrink-0"
            >
              <span>{dict.home.ctaButton}</span>
              <ArrowIcon className="w-4 h-4 stroke-[2]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
