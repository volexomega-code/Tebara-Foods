'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Leaf,
  Package,
  Plus,
  ShieldCheck,
  Sprout,
  Truck,
} from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { useShortlist } from '@/components/providers/AppProviders';
import { getDictionary } from '@/lib/i18n';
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
  const { addItem, setDrawerOpen } = useShortlist();

  return (
    <div>
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
                <Leaf className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
                <span>Tebara Foods</span>
              </div>

              <h1 className="font-editorial text-[40px] sm:text-[54px] lg:text-[68px] leading-[1.08] text-[#454955]">
                {dict.home.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed max-w-xl">
                {dict.home.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={`/${locale}/products`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#3F7D20] px-7 text-sm font-medium text-white hover:bg-[#326619] transition-colors"
                >
                  <span>{dict.home.exploreProducts}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>

                <Link
                  href={`/${locale}/contact#rfq-form`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#3F7D20] px-7 text-sm font-medium text-[#3F7D20] hover:bg-[#3F7D20]/5 transition-colors"
                >
                  <span>{dict.home.startInquiry}</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-xl border border-[#454955]/10 bg-[#F3EFF5]">
                <Image
                  src="/images/hero-fries-field.jpg"
                  alt={
                    isRtl
                      ? 'بطاطس مقلية ذهبية مقرمشة تطل على حقول بطاطس خضراء مشمسة'
                      : 'Crispy golden straight-cut French fries overlooking sunlit green potato fields'
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      <section className="bg-[#F3EFF5] py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-semibold text-[#3F7D20]">{dict.home.rangeEyebrow}</span>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-[#454955]">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#454955]/10 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                <div>
                  <Link
                    href={`/${locale}/products/${product.slug}`}
                    className="block relative aspect-[4/3] w-full bg-[#F3EFF5] overflow-hidden"
                  >
                    <Image
                      src={product.imageUrl}
                      alt={product.imageAlt[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#3F7D20]">
                        {dict.cutLabels[product.cutType]}
                      </span>
                      {siteMode === 'staging' && product.approvalStatus === 'staging_concept' && (
                        <span className="text-[#454955]/65">{dict.catalog.conceptLabel}</span>
                      )}
                    </div>
                    <h3 className="font-editorial text-2xl text-[#454955]">
                      <Link
                        href={`/${locale}/products/${product.slug}`}
                        className="hover:text-[#3F7D20] transition-colors"
                      >
                        {product.name[locale]}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#454955]/78 leading-relaxed line-clamp-3">
                      {product.summary[locale]}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-[#454955]/8">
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
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#3F7D20]/10 hover:bg-[#3F7D20] text-[#3F7D20] hover:text-white text-xs font-semibold transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2]" />
                    <span>{dict.catalog.addToShortlist}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
                <Sprout className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
                <span>{dict.home.sourcingEyebrow}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955] leading-tight">
                {dict.home.sourcingTitle}
              </h2>
              <p className="text-base text-[#454955]/80 leading-relaxed">
                {dict.home.sourcingBody}
              </p>
              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
              >
                <span>{dict.home.sourcingCta}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#454955]/10 bg-[#F3EFF5]">
                <Image
                  src="/images/sourcing-potato-harvest.jpg"
                  alt={
                    isRtl
                      ? 'بطاطس طازجة محصودة في صناديق خشبية بجانب حقول خضراء'
                      : 'Freshly harvested golden potatoes in woven field crates beside green crops'
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dict.home.sourcingSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-[#F3EFF5]/70 border border-[#454955]/10 p-6 space-y-2.5"
              >
                <span className="text-sm font-bold text-[#3F7D20]">{step.step}</span>
                <h3 className="font-editorial text-2xl text-[#454955]">{step.title}</h3>
                <p className="text-sm text-[#454955]/80 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="office" />

      <section className="bg-[#F3EFF5] py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold text-[#3F7D20]">
              {dict.home.segmentsEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
              {dict.home.segmentsTitle}
            </h2>
            <p className="text-base text-[#454955]/80 leading-relaxed">
              {dict.home.segmentsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.home.segments.map((seg, idx) => {
              const Icon = [Package, ClipboardCheck, Truck, ShieldCheck][idx] ?? Package;
              return (
                <Link
                  key={seg.id}
                  href={seg.href}
                  className="bg-white rounded-2xl p-6 border border-[#454955]/10 hover:border-[#3F7D20]/40 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#72B01D]/15 text-[#3F7D20] flex items-center justify-center">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <span className="block text-xs font-semibold text-[#3F7D20]">{seg.channel}</span>
                    <h3 className="font-editorial text-2xl text-[#454955]">{seg.title}</h3>
                    <p className="text-sm text-[#454955]/80 leading-relaxed">{seg.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F7D20]">
                    <span>{dict.nav.workWithUs}</span>
                    <ArrowIcon className="w-3.5 h-3.5 stroke-[2]" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#F3EFF5] border border-[#454955]/10 p-8 lg:p-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold text-[#3F7D20]">
                {dict.home.qualityEyebrow}
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
                {dict.home.qualityTitle}
              </h2>
              <p className="text-base text-[#454955]/80 leading-relaxed">
                {dict.home.qualityBody}
              </p>
              <Link
                href={`/${locale}/quality`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline pt-1"
              >
                <span>{dict.home.qualityCta}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#454955]/10 space-y-3.5">
              {dict.home.qualityPoints.map((pt) => (
                <div key={pt} className="flex items-start gap-3 text-sm text-[#454955]/85">
                  <CheckCircle2 className="w-5 h-5 text-[#3F7D20] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.map((article) => (
                <article
                  key={article.slug}
                  className="rounded-2xl border border-[#454955]/12 p-6 flex flex-col justify-between gap-4 hover:border-[#3F7D20]/40 transition-colors"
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

          <div className="rounded-3xl bg-[#3F7D20] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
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
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#3F7D20] hover:bg-[#F3EFF5] px-7 text-sm font-semibold transition-colors shrink-0"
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
