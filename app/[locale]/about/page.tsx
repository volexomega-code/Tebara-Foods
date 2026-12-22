import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { SceneSlot } from '@/components/brand/SceneSlot';
import { isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const title =
    locale === 'ar'
      ? 'قصة العلامة والمائدة المصرية'
      : 'Our Story and the Egyptian Table';
  const description =
    locale === 'ar'
      ? 'تعرّف على قصة Tebara Foods وعلاقة شكل التقطيعة بأطباق البيت المصري ومطبخ المطعم.'
      : 'Discover how Egyptian home cooking and professional kitchens shape the Tebara Foods potato range.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/about`,
      languages: { en: '/en/about', ar: '/ar/about' },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: '/images/tebara/a01-wide.webp', width: 1920, height: 1080, alt: title }],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const settings = await catalogRepository.getSiteSettings();

  const principles = isRtl
    ? [
        {
          title: 'هوية مصرية',
          body: 'أطباقنا تستلهم البيت المصري والمطبخ الذي يقدّمها كل يوم.',
        },
        {
          title: 'تقطيعة واضحة',
          body: 'تعرّف على الصنف من شكل القطعة واسمه على العبوة.',
        },
        {
          title: 'مواصفات عند الاختيار',
          body: 'اطلب ورقة الصنف لتراجع المكونات والتحضير مع فريقك.',
        },
      ]
    : [
        {
          title: 'Egyptian roots',
          body: 'Our serving ideas come from home tables and everyday kitchens in Egypt.',
        },
        {
          title: 'Recognisable cuts',
          body: 'Match the shape on the plate to the name on the pack.',
        },
        {
          title: 'Details for the buyer',
          body: 'Ask for the product sheet to review ingredients and preparation with your team.',
        },
      ];

  const stages = isRtl
    ? [
        {
          step: '01',
          title: 'الاختيار',
          body: 'يبدأ التجهيز بفحص البطاطس الخام.',
          scene: 'H03' as const,
        },
        {
          step: '02',
          title: 'التقطيع',
          body: 'شكل النصل يحدد الإصبع المستقيم أو الودجز أو التموّج.',
          scene: 'F01' as const,
        },
        {
          step: '03',
          title: 'التجميد الفردي',
          body: 'تتجمّد القطع منفصلة.',
          scene: 'H07' as const,
        },
        {
          step: '04',
          title: 'التعبئة',
          body: 'يوضح اسم الصنف على الكيس ما سيصل إلى المطبخ.',
          scene: null,
        },
      ]
    : [
        {
          step: '01',
          title: 'Selection',
          body: 'Preparation starts with inspection of raw potatoes.',
          scene: 'H03' as const,
        },
        {
          step: '02',
          title: 'Cutting',
          body: 'Blade geometry gives each fry or wedge its shape.',
          scene: 'F01' as const,
        },
        {
          step: '03',
          title: 'Individual freezing',
          body: 'Pieces freeze individually.',
          scene: 'H07' as const,
        },
        {
          step: '04',
          title: 'Packing',
          body: 'The name on the bag identifies the cut for the kitchen.',
          scene: null,
        },
      ];

  return (
    <div>
      {/* A01 • Story opener */}
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-[#454955]">
                {isRtl
                  ? 'قصة Tebara Foods تبدأ من المائدة المصرية'
                  : 'Tebara Foods, rooted in the Egyptian table'}
              </h1>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'على مائدة الفطور طبق ودجز يتشاركه الجميع، وفي مطبخ المطعم أصابع تُقدّم إلى جوار البرجر. تجمع منتجاتنا بين هذين الاستخدامين في مجموعة تقطيعات بطاطس مجمّدة يسهل الاختيار بينها.'
                  : 'A dish of wedges shared at breakfast. A side of straight fries at a busy burger counter. Our frozen potato range brings both settings to the table with cuts you can recognise at a glance.'}
              </p>
              <div className="pt-1">
                <Link
                  href={`/${locale}/products`}
                  className="min-h-[46px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{isRtl ? 'اكتشف التقطيعات' : 'Explore the cuts'}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SceneSlot code="A01" locale={locale} siteMode={settings.siteMode} priority />
            </div>
          </div>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      {/* Three text-only principles */}
      <section className="bg-[#F3EFF5] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#454955]/15 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/15">
            {principles.map((item) => (
              <div key={item.title} className="py-8 md:px-8 first:md:ps-0 last:md:pe-0 space-y-2.5">
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">{item.title}</h2>
                <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A02 #sourcing • The journey of a potato */}
      <section id="sourcing" className="bg-white py-16 lg:py-24 scroll-mt-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-12">
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[48px] text-[#454955]">
            {isRtl ? 'رحلة حبة البطاطس' : 'The journey of a potato'}
          </h2>

          <div className="space-y-12">
            {stages.map((stage, idx) => (
              <div
                key={stage.step}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-[#454955]/12 pt-10"
              >
                <div
                  className={`lg:col-span-5 space-y-3 ${
                    idx % 2 === 1 && stage.scene ? 'lg:order-2' : ''
                  }`}
                >
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F3EFF5] text-xs font-bold text-[#3F7D20] tabular-nums">
                    {stage.step}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
                    {stage.title}
                  </h3>
                  <p className="text-base text-[#454955]/85 leading-relaxed">{stage.body}</p>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 && stage.scene ? 'lg:order-1' : ''
                  }`}
                >
                  {stage.scene ? (
                    <SceneSlot code={stage.scene} locale={locale} siteMode={settings.siteMode} />
                  ) : (
                    <div className="rounded-[10px] border border-[#454955]/12 bg-[#F3EFF5] p-6 sm:p-8 text-sm text-[#454955]/85">
                      {isRtl
                        ? 'اسم التقطيعة على العبوة يوضح ما سيصل إلى المطبخ. تصفّح الكتالوج لمقارنة العبوات.'
                        : 'The name on the pack identifies the cut for the kitchen. Browse the range to compare cuts.'}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Q02 referral */}
          <div className="bg-[#F3EFF5] border border-[#3F7D20]/20 rounded-[10px] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
                {isRtl ? 'الجودة وسلامة الغذاء' : 'Quality and food safety'}
              </h2>
              <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'اطّلع على حالة الشهادات واطلب مواصفات الصنف من فريقنا.'
                  : 'View certification progress and request a product sheet from our team.'}
              </p>
            </div>
            <Link
              href={`/${locale}/quality#certifications`}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors shrink-0"
            >
              <span>{isRtl ? 'حالة الشهادات' : 'Certification progress'}</span>
              <ArrowIcon className="w-4 h-4 stroke-[2]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
