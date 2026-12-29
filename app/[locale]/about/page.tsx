import { pageMetadata } from '@/lib/seo';
import { EditorialIntro } from '@/components/sections/EditorialIntro';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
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
      ? 'رحلة البطاطس المصرية من الحقل إلى التجميد'
      : 'Egyptian Potato Sourcing, Cutting and Freezing';
  const description =
    locale === 'ar'
      ? 'تعرّف على قصة Tebara Foods وعلاقة شكل التقطيعة بأطباق البيت المصري ومطبخ المطعم.'
      : 'Discover how Egyptian home cooking and professional kitchens shape the Tebara Foods potato range.';

  return pageMetadata(locale, '/about', title, description, '/images/tebara/a01-wide.webp');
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
          body: 'قبل التقطيع، بيبدأ الفريق بفحص الحبة كاملة. هنا لسه شكل البطاطس زي ما خرجت من إيد المزارع.',
          scene: 'H03' as const,
        },
        {
          step: '02',
          title: 'التقطيع',
          body: 'هنا بيبدأ شكل الطبق يتحدد. التقطيع المستقيم يطلع أصابع للبرجر، والودجز تحتفظ بقلب سميك يناسب طبق المشاركة.',
          scene: 'F01' as const,
        },
        {
          step: '03',
          title: 'التجميد الفردي',
          body: 'القطع بتمرّ على خط التجميد منفصلة. دي مرحلة التجميد السريع الفردي اللي اسمها على الكيس IQF.',
          scene: 'H07' as const,
        },
        {
          step: '04',
          title: 'التعبئة',
          body: 'بعد التجميد، بنعبّي كل تقطيعة في أكياس محكمة الغلق علشان توصل لمطبخك جاهزة للتحضير.',
          scene: 'packing' as const,
        },
      ]
    : [
        {
          step: '01',
          title: 'Selection',
          body: 'Before cutting, the team inspects the potatoes as whole tubers. Here you can still recognise the shape the grower lifted from the soil.',
          scene: 'H03' as const,
        },
        {
          step: '02',
          title: 'Cutting',
          body: 'This is where the menu starts to take shape. A straight blade gives a familiar fry, while a wedge cut leaves a thicker centre for a sharing dish.',
          scene: 'F01' as const,
        },
        {
          step: '03',
          title: 'Individual freezing',
          body: 'The pieces travel along the freezing line separately. This is individual quick freezing, the process identified by IQF on the pack.',
          scene: 'H07' as const,
        },
        {
          step: '04',
          title: 'Packing',
          body: 'After freezing, we seal each cut in its own bag, ready for your kitchen.',
          scene: 'packing' as const,
        },
      ];

  return (
    <div>
      {/* A01 • Story opener */}
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <EditorialIntro title={isRtl ? 'من حبة في الحقل لطبق على السفرة.' : 'From the field to a shared table.'}
            body={isRtl ? 'في الحقل بنشوف الحبة كاملة. في المطبخ بنشوف الودجز جنب الفول، والأصابع الرفيعة جنب البرجر. وبين الاتنين، التقطيع والتجميد همّ اللي بيدّوا لكل طبق شكله.' : 'Start with a whole potato in an Egyptian field. Follow it through cutting and individual freezing to the wedges passed across a breakfast table or the fries beside a burger.'}
            image="/images/tebara/a01-wide.webp" alt={isRtl ? 'جرار في حقل البطاطس المصري' : 'Tractor in an Egyptian potato field'}
            href="#sourcing" action={isRtl ? 'تتبّع رحلة البطاطس' : 'Follow the potato'} />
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
                className="balanced-pair grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-[#454955]/12 pt-10"
              >
                <div
                  className={`lg:col-span-1 space-y-3 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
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
                  className={`lg:col-span-1 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  {stage.scene === 'packing' ? (
                    <div className="relative aspect-video w-full overflow-hidden rounded-[10px]">
                      <Image
                        src="/images/tebara/packing-fries.webp"
                        alt={isRtl ? 'فحص لحام كيس أصابع البطاطس المجمّدة على خط التعبئة' : 'Checking the seal on a bag of frozen fries at the packing line'}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1023px) 100vw, (max-width: 1360px) 50vw, 624px"
                      />
                    </div>
                  ) : (
                    <SceneSlot code={stage.scene} locale={locale} siteMode={settings.siteMode} />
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
