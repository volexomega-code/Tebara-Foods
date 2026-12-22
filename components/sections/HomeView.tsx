import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { FieldHero } from './FieldHero';
import { SceneSlot } from '@/components/brand/SceneSlot';
import { HomeCatalogGrid } from '@/components/sections/HomeCatalogGrid';
import { getDictionary } from '@/lib/i18n';
import { type SceneCode } from '@/lib/scenes';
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

  const meals = products.filter(p => p.servingSceneCode && p.servingCardTitle);
  const h = dict.home;
  const stories: Array<{code: SceneCode; title: string; body: string; cta: string; href: string}> = [
    {code:'H03', title:h.fieldTitle, body:h.fieldBody, cta:h.fieldCta, href:`/${locale}/about#sourcing`},
    {code:'H07', title:h.iqfTitle, body:h.iqfBody, cta:h.iqfCta, href:`/${locale}/quality`},
    {code:'H04', title:h.kitchenTitle, body:h.kitchenBody, cta:h.kitchenCta, href:`/${locale}/products/straight-cut-french-fries`},
    {code:'H05', title:h.breakfastTitle, body:h.breakfastBody, cta:h.breakfastCta, href:`/${locale}/products/classic-potato-wedges`},
    {code:'H06', title:h.horecaTitle, body:h.horecaBody, cta:h.horecaCta, href:`/${locale}/work-with-us#horeca`},
  ];

  return (
    <div>
      <FieldHero locale={locale} />

      {/* H02 • 6-SKU Product Pack Grid */}
      <section id="cuts" className="bg-[#f4f6ef] py-16 lg:py-24 scroll-mt-20">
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

      {stories.map((story, i) => (
        <section key={story.code} className={i % 2 ? 'bg-[#f4f6ef]' : 'bg-white'}>
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
            <div className={i % 2 ? 'story-row reverse' : 'story-row'}>
              <h2 className="font-editorial">{story.title}</h2>
              <SceneSlot code={story.code} locale={locale} siteMode={siteMode} className="story-image" />
              <p>{story.body}</p>
              <Link href={story.href}>{story.cta}</Link>
            </div>
          </div>
        </section>
      ))}

      <section className="meal-stories" id="on-the-table">
        <div className="meal-wrap">
          <h2 className="font-editorial">{dict.home.servingTitle}</h2>
          {meals.map((product, index) => (
            <article key={product.slug} className={index % 2 ? 'story-row reverse meal-row' : 'story-row meal-row'}>
              <h3 className="meal-title font-editorial">{product.servingCardTitle![locale]}</h3>
              <SceneSlot code={product.servingSceneCode!} locale={locale} siteMode={siteMode} className="story-image" />
              <p>{product.description[locale]}</p>
              <div className="meal-actions">
                <Link href={`/${locale}/contact?product=${product.slug}#rfq-form`}>
                  {isRtl ? 'اطلب ' : 'Enquire about '}{product.name[locale]}
                </Link>
                <Link href={`/${locale}/products/${product.slug}`}>{isRtl ? 'شوف تفاصيل الصنف' : 'See cut details'}</Link>
              </div>
            </article>
          ))}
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
