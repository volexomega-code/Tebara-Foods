import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { FieldHero } from './FieldHero';
import { SceneSlot } from '@/components/brand/SceneSlot';
import { HomeCatalogGrid } from '@/components/sections/HomeCatalogGrid';
import { getDictionary } from '@/lib/i18n';
import { BrandStory, SupplyMap } from './HomeJourney';
import './journey.css';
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

  const h = dict.home;
  return (
    <div>
      <FieldHero locale={locale} />
      <BrandStory locale={locale} />
      {products.length ? <HomeCatalogGrid locale={locale} products={products} /> : (
        <section id="on-the-table" className="journey">
          <p>{dict.catalog.noApprovedBody}</p>
          <Link className="journey-link" href={`/${locale}/contact#rfq-form`}>{h.startInquiry}</Link>
        </section>
      )}
      <SupplyMap locale={locale} />
      <section className="bg-[#f4f6ef]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
          <div className="story-row">
            <h2 className="font-editorial">{h.horecaTitle}</h2>
            <SceneSlot code="H06" locale={locale} siteMode={siteMode} className="story-image" />
            <p>{h.horecaBody}</p>
            <Link href={`/${locale}/work-with-us#horeca`}>{h.horecaCta}</Link>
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
