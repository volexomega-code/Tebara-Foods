import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { HeroVideoSlot } from '@/components/brand/HeroVideoSlot';
import { SceneSlot } from '@/components/brand/SceneSlot';
import { HomeCatalogGrid } from '@/components/sections/HomeCatalogGrid';
import { getDictionary } from '@/lib/i18n';
import { showPreviewPlaceholders, type SceneCode } from '@/lib/scenes';
import type { Locale, ProductItem, ResourceArticle, SiteMode } from '@/lib/types';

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

  // Exact serving-idea order S01–S06 matching the prompt table
  const servingOrder: Array<{
    scene: SceneCode;
    slug: string;
    fallbackTitle: { en: string; ar: string };
  }> = [
    {
      scene: 'S01',
      slug: 'shoestring-fries',
      fallbackTitle: { en: 'Burger and shoestring fries', ar: 'برجر مع أصابع رفيعة' },
    },
    {
      scene: 'S02',
      slug: 'straight-cut-french-fries',
      fallbackTitle: { en: 'Chicken pane and straight fries', ar: 'بانيه وبطاطس كلاسيكية' },
    },
    {
      scene: 'S03',
      slug: 'classic-potato-wedges',
      fallbackTitle: { en: 'Wedges with ful and taamiya', ar: 'ودجز مع الفول والطعمية' },
    },
    {
      scene: 'S04',
      slug: 'seasoned-potato-wedges',
      fallbackTitle: { en: 'Pizza and seasoned wedges', ar: 'بيتزا وودجز متبّلة' },
    },
    {
      scene: 'S05',
      slug: 'crinkle-cut-fries',
      fallbackTitle: { en: 'Fried chicken and crinkle fries', ar: 'دجاج مقلي وبطاطس مموّجة' },
    },
    {
      scene: 'S06',
      slug: 'coated-fries-7mm',
      fallbackTitle: { en: 'Savoury crêpe and coated fries', ar: 'كريب مالح وبطاطس مغلّفة' },
    },
  ];

  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const visibleServingItems = servingOrder.filter(
    (item) => bySlug.has(item.slug) || showPreviewPlaceholders(siteMode)
  );

  return (
    <div>
      {/* H01 • Hero (Video + H1 + 2 HTML CTAs) */}
      <section className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="max-w-4xl space-y-5">
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[64px] leading-[1.08] text-[#454955]">
              {dict.home.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#454955]/85 leading-relaxed max-w-2xl">
              {dict.home.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#cuts"
                className="min-h-[46px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
              >
                <span>{dict.home.exploreProducts}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </a>
              <Link
                href={`/${locale}/contact#rfq-form`}
                className="min-h-[46px] inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold transition-colors"
              >
                <span>{dict.home.startInquiry}</span>
              </Link>
            </div>
          </div>

          <HeroVideoSlot locale={locale} siteMode={siteMode} />
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      {/* H02 • 6-SKU Product Pack Grid */}
      <section id="cuts" className="bg-[#F3EFF5] py-16 lg:py-24 scroll-mt-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[48px] leading-[1.1] text-[#454955]">
                {dict.home.rangeTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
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

          {products.length > 0 ? (
            <HomeCatalogGrid locale={locale} products={products} siteMode={siteMode} />
          ) : (
            <div className="bg-white border border-[#454955]/15 rounded-[10px] p-10 text-center space-y-4">
              <p className="text-base text-[#454955]/85">{dict.catalog.noApprovedBody}</p>
              <Link
                href={`/${locale}/contact#rfq-form`}
                className="min-h-[44px] inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm font-semibold hover:bg-[#326619]"
              >
                <span>{dict.home.startInquiry}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* H03 • Field Selection */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#454955]">
                {dict.home.fieldTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {dict.home.fieldBody}
              </p>
              <div className="pt-1">
                <Link
                  href={`/${locale}/about#sourcing`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.fieldCta}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SceneSlot code="H03" locale={locale} siteMode={siteMode} />
            </div>
          </div>
        </div>
      </section>

      {/* H04 • In an Egyptian Kitchen */}
      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <SceneSlot code="H04" locale={locale} siteMode={siteMode} />
            </div>
            <div className="lg:col-span-5 space-y-5 order-1 lg:order-2">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#454955]">
                {dict.home.kitchenTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {dict.home.kitchenBody}
              </p>
              <div className="pt-1">
                <Link
                  href={`/${locale}/products/straight-cut-french-fries`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-white text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.kitchenCta}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H05 • Breakfast Table Wedges */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#454955]">
                {dict.home.breakfastTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {dict.home.breakfastBody}
              </p>
              <div className="pt-1">
                <Link
                  href={`/${locale}/products/classic-potato-wedges`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.breakfastCta}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SceneSlot code="H05" locale={locale} siteMode={siteMode} />
            </div>
          </div>
        </div>
      </section>

      {/* H06 • Foodservice / Restaurants */}
      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <SceneSlot code="H06" locale={locale} siteMode={siteMode} />
            </div>
            <div className="lg:col-span-5 space-y-5 order-1 lg:order-2">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#454955]">
                {dict.home.horecaTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {dict.home.horecaBody}
              </p>
              <div className="pt-1">
                <Link
                  href={`/${locale}/work-with-us#horeca`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.horecaCta}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H07 • IQF Technical Glimpse */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#454955]">
                {dict.home.iqfTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {dict.home.iqfBody}
              </p>
              <div className="pt-1">
                <Link
                  href={`/${locale}/quality`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.iqfCta}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SceneSlot code="H07" locale={locale} siteMode={siteMode} />
            </div>
          </div>
        </div>
      </section>

      {/* H08 • Serving Ideas (S01–S06 Cards linking to each SKU) */}
      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[48px] leading-[1.1] text-[#454955]">
              {dict.home.servingTitle}
            </h2>
            <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
              {dict.home.servingSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServingItems.map((item) => {
              const matched = bySlug.get(item.slug);
              const title = matched?.servingCardTitle?.[locale] ?? item.fallbackTitle[locale];
              return (
                <Link
                  key={item.scene}
                  href={`/${locale}/products/${item.slug}`}
                  className="bg-white border border-[#454955]/12 hover:border-[#3F7D20]/45 rounded-[10px] overflow-hidden flex flex-col justify-between transition-colors group"
                >
                  <div className="p-3 pb-0">
                    <SceneSlot
                      code={item.scene}
                      locale={locale}
                      siteMode={siteMode}
                      decorativeAlt
                      compact
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <h3 className="font-editorial text-xl text-[#454955] group-hover:text-[#3F7D20] transition-colors">
                      {title}
                    </h3>
                    <ArrowIcon className="w-4 h-4 shrink-0 text-[#3F7D20] stroke-[2]" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* H09 • Guides Overview + Final Conversion Band */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
                {dict.home.guidesTitle}
              </h2>
              <p className="text-base text-[#454955]/85 leading-relaxed">
                {dict.home.guidesBody}
              </p>
            </div>
            <Link
              href={`/${locale}/resources`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline shrink-0"
            >
              <span>{dict.home.guidesCta}</span>
              <ArrowIcon className="w-4 h-4 stroke-[2]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map((article) => (
              <article
                key={article.slug}
                className="bg-[#F3EFF5] border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <h3 className="font-editorial text-2xl text-[#454955]">
                    {article.title[locale]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#454955]/80 leading-relaxed">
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
      </section>

      <GreenWaveDivider fillBottom="#3F7D20" accentTone="apple" />

      <section className="bg-[#3F7D20] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[48px] leading-[1.1] text-white">
              {dict.home.ctaTitle}
            </h2>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              {dict.home.ctaSubtitle}
            </p>
          </div>
          <Link
            href={`/${locale}/contact#rfq-form`}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold transition-colors shrink-0"
          >
            <span>{dict.home.ctaButton}</span>
            <ArrowIcon className="w-4 h-4 stroke-[2]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
