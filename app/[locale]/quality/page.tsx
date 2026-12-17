import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ClipboardCheck, FileCheck2, ShieldCheck, Snowflake } from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.quality,
    description: dict.home.qualityBody,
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
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const docs = isRtl
    ? [
        {
          icon: FileCheck2,
          title: 'بطاقات المواصفات الفنية للمنتجات',
          body: 'تتضمن مقاسات التقطيع، معايير اللون والمادة الجافة، إرشادات الطهي، وظروف التخزين، وتُصدر لكل صنف تجاري معتمد عند الطلب.',
        },
        {
          icon: Snowflake,
          title: 'إرشادات سلسلة التبريد والتداول',
          body: 'توثيق واضح لدرجات التخزين الموصى بها وممارسات المناولة للحفاظ على القرمشة وجودة البطاطس المجمدة من الشحن وحتى القلي.',
        },
        {
          icon: ClipboardCheck,
          title: 'وثائق التصدير والامتثال للسوق المستهدف',
          body: 'يتم تنسيق حزمة وثائق التصدير والبطاقات الغذائية وفق المتطلبات التنظيمية الخاصة بكل دولة وجهة بعد تأكيد تفاصيل الطلب.',
        },
      ]
    : [
        {
          icon: FileCheck2,
          title: 'Product Technical Data Sheets',
          body: 'Covering cut dimensions, color/texture parameters, preparation guidance, and storage instructions—issued per approved commercial SKU.',
        },
        {
          icon: Snowflake,
          title: 'Cold-Chain & Handling Discipline',
          body: 'Clear storage temperature and handling guidance designed to protect crispness and yield from commercial dispatch through kitchen preparation.',
        },
        {
          icon: ClipboardCheck,
          title: 'Destination-Aligned Export Documentation',
          body: 'Shipping and regulatory documentation packages are coordinated according to each importing country’s formal requirements during RFQ review.',
        },
      ];

  return (
    <div>
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
                <ShieldCheck className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
                <span>{dict.home.qualityEyebrow}</span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] text-[#454955]">
                {dict.home.qualityTitle}
              </h1>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {dict.home.qualityBody}
              </p>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#F3EFF5]">
              <Image
                src="/images/v4-iqf-sorting.jpg"
                alt={
                  isRtl
                    ? 'شرائح بطاطس متجانسة على خط الفرز والتجميد السريع الفردي'
                    : 'Uniform peeled potato strips moving along a stainless steel IQF sorting conveyor'
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="office" />

      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#454955]/15 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/15">
            {docs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="py-8 md:px-8 first:md:ps-0 last:md:pe-0 space-y-3">
                  <Icon className="w-5 h-5 text-[#3F7D20] stroke-[1.75]" />
                  <h2 className="font-editorial text-2xl text-[#454955]">{item.title}</h2>
                  <p className="text-sm text-[#454955]/80 leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-[#3F7D20]/25 rounded-[10px] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
                {isRtl
                  ? 'سياسة نشر الشهادات والاعتمادات الرسمية'
                  : 'Verified Certification Publishing Policy'}
              </h2>
              <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'التزاماً بالشفافية التجارية، لا تعرض Tebara Foods أي شعارات أو أرقام شهادات جودة أو سلامة غذاء قبل التحقق الرسمي منها وإتاحتها للنشر العام. يمكن للمشترين التجاريين طلب ملف الوثائق المعتمد مباشرة عبر نموذج الاستفسار.'
                  : 'To uphold strict commercial accuracy, Tebara Foods publishes third-party food-safety, quality, or export certificates only after formal audit verification and management release. Commercial buyers may request current approved documentation directly through our B2B inquiry desk.'}
              </p>
            </div>
            <Link
              href={`/${locale}/contact#rfq-form`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors shrink-0"
            >
              <span>{dict.catalog.requestSpecCta}</span>
              <ArrowIcon className="w-4 h-4 stroke-[2]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
