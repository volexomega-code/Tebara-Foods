import { EditorialIntro } from '@/components/sections/EditorialIntro';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ClipboardCheck, FileText, Snowflake } from 'lucide-react';
import { CertificationBadges } from '@/components/brand/CertificationBadges';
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
      ? 'الجودة وسلامة الغذاء ومواصفات البطاطس'
      : 'Potato Quality and Product Specifications';
  const description =
    locale === 'ar'
      ? 'تعرّف على التجميد السريع الفردي وحالة إجراءات الشهادات وكيفية طلب بطاقة الصنف.'
      : 'Learn what IQF means, check certification progress and request the sheet for a specific potato cut.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/quality`,
      languages: { en: '/en/quality', ar: '/ar/quality' },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: '/images/tebara/q01-wide.webp', width: 1920, height: 1080, alt: title }],
    },
  };
}

export default async function QualityPage({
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

  const cards = isRtl
    ? [
        {
          icon: FileText,
          title: 'بطاقة الصنف',
          body: 'اطلب مقاس التقطيع والمكونات وإرشادات التحضير الخاصة بالمنتج.',
        },
        {
          icon: Snowflake,
          title: 'التجميد الفردي IQF',
          body: 'تتجمّد القطع كل واحدة على حدة. اتبع إرشادات الحفظ الموجودة على الكيس.',
        },
        {
          icon: ClipboardCheck,
          title: 'مستندات التوريد',
          body: 'حدّد دولة التسليم والوثائق التي يحتاجها فريق المشتريات.',
        },
      ]
    : [
        {
          icon: FileText,
          title: 'Product sheet',
          body: 'Request cut size, ingredients and preparation instructions for the product.',
        },
        {
          icon: Snowflake,
          title: 'Individual quick freezing (IQF)',
          body: 'Each piece freezes separately. Follow the storage instructions on the pack.',
        },
        {
          icon: ClipboardCheck,
          title: 'Supply documentation',
          body: 'Tell us the delivery country and the documents your purchasing team needs.',
        },
      ];

  return (
    <div>
      {/* Q01 Opener */}
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <EditorialIntro title={isRtl ? 'جودة البطاطس تبدأ بمعرفة الصنف.' : 'Know what goes into each cut.'}
            body={isRtl ? 'قبل تجربة صنف جديد، طابق اسم الكيس مع بطاقة المواصفات وراجع المكونات ومسببات الحساسية وطريقة التحضير. وللتوريد، حدّد السوق علشان فريقنا يراجع المستندات المطلوبة.' : 'Two fries can look alike but have different ingredients. Match the bag to its specification sheet and check the cut, coating, allergens and preparation method before your kitchen trial.'}
            image="/images/tebara/q01-wide.webp" alt={isRtl ? 'فحص تقطيعة بطاطس على خط الإنتاج' : 'Inspecting a cut fry at the production line'}
            href={`/${locale}/contact?channel=specifications_samples#rfq-form`} action={isRtl ? 'اطلب بطاقة مواصفات' : 'Request a product sheet'} />
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="office" />

      {/* Three Quality Documentation Cards */}
      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white border border-[#454955]/12 rounded-[10px] p-7 space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#3F7D20] stroke-[1.75]" />
                  <h2 className="font-editorial text-2xl text-[#454955]">{item.title}</h2>
                  <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Q02 #certifications */}
          <div id="certifications" className="space-y-6 scroll-mt-24">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
                {isRtl ? 'حالة الشهادات' : 'Certification progress'}
              </h2>
              <p className="text-base text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'تعمل Tebara Foods على استكمال إجراءات الجودة وسلامة الغذاء التالية.'
                  : 'Tebara Foods is working towards the following quality and food safety certifications.'}
              </p>
            </div>

            <CertificationBadges locale={locale} />

            <p className="text-xs text-[#454955]/75 leading-relaxed max-w-3xl">
              {isRtl
                ? 'لو بتجهّز ملف اعتماد مورد، اذكر المستند المطلوب في طلب التوريد وهيوضح لك فريقنا إيه المتاح للصنف اللي اخترته.'
                : 'Preparing a supplier approval file? Include the document you need in your enquiry and our team will confirm what is available for your chosen cut.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
