import { EditorialIntro } from '@/components/sections/EditorialIntro';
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
      ? 'توريد البطاطس للمطاعم والتجزئة'
      : 'Frozen Potato Supply for Business';
  const description =
    locale === 'ar'
      ? 'حدّد احتياجات مطعمك أو متجرك أو نشاط التوزيع وأرسل تفاصيل الأصناف والوجهة.'
      : 'Discuss foodservice, retail, distribution or import requirements with Tebara Foods sales.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/work-with-us`,
      languages: { en: '/en/work-with-us', ar: '/ar/work-with-us' },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: '/images/tebara/w01-wide.webp', width: 1920, height: 1080, alt: title }],
    },
  };
}

export default async function WorkWithUsPage({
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

  const optionalServices = [
    settings.privateLabelEnabled
      ? {
          id: 'private-label',
          title: isRtl ? 'علامتك الخاصة' : 'Private label',
          body: isRtl
            ? 'أرسل مواصفات العبوة والكمية.'
            : 'Share your packaging brief and volume.',
        }
      : null,
    settings.tollProcessingEnabled
      ? {
          id: 'toll-processing',
          title: isRtl ? 'التصنيع للغير' : 'Contract processing',
          body: isRtl
            ? 'أرسل المتطلبات الفنية لبحثها.'
            : 'Send your technical brief for review.',
        }
      : null,
    settings.coldStorageEnabled
      ? {
          id: 'cold-storage',
          title: isRtl ? 'التخزين المبرّد' : 'Cold storage',
          body: isRtl
            ? 'حدّد الكمية والمدة المطلوبة.'
            : 'Specify volume and duration.',
        }
      : null,
  ].filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div>
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <EditorialIntro title={isRtl ? 'توريد بطاطس مجمّدة للمطاعم والمتاجر' : 'Frozen potato supply for restaurants and retail'}
            body={isRtl ? 'احتياجات شيف بيجهّز طلبات البرجر تختلف عن مشتري بيرتّب رف الفريزر. حدّد قناتك ومدينة التسليم علشان نراجع معاك التقطيعات والعبوات والكميات.' : 'A burger kitchen orders by portions. A retailer plans by shelf and case. Tell us how you sell, where you take delivery and which cuts you want to discuss.'}
            image="/images/tebara/factory-aerial.webp" alt={isRtl ? 'منظر جوي للمصنع ومنطقة التحميل' : 'Aerial view of the factory and loading area'}
            href="#horeca" action={isRtl ? 'استكشف قنوات التوريد' : 'Explore supply channels'} />
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-12">
          {/* W01 #horeca */}
          <article
            id="horeca"
            className="balanced-pair grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 bg-white rounded-[10px] border border-[#454955]/12 p-6 sm:p-8 scroll-mt-24"
          >
            <div className="lg:col-span-1">
              <SceneSlot code="W01" locale={locale} siteMode={settings.siteMode} priority />
            </div>
            <div className="lg:col-span-1 space-y-5">
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
                {isRtl ? 'للمطاعم والفنادق.' : 'Restaurants and hotels.'}
              </h2>
              <p className="text-base text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'ابدأ تجربة التوريد بطبق من المنيو: أصابع رفيعة على صينية البرجر أو ودجز جنب المشويات. ابعت التقطيعة وعدد الفروع والاستهلاك الأسبوعي علشان تناقش العبوات المناسبة للخدمة.'
                  : 'Build a kitchen trial around one dish. Try shoestring fries on the burger tray or classic wedges beside a grilled main. Give sales the cut, number of outlets and weekly volume to discuss packs for service.'}
              </p>
              <Link
                href={`/${locale}/contact?channel=horeca_supply#rfq-form`}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
              >
                <span>{isRtl ? 'ناقش احتياجات مطبخك' : 'Discuss your kitchen’s needs'}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>
          </article>

          {/* W02 #retail */}
          <article
            id="retail"
            className="balanced-pair grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 bg-white rounded-[10px] border border-[#454955]/12 p-6 sm:p-8 scroll-mt-24"
          >
            <div className="lg:col-span-1 space-y-5 order-2 lg:order-1">
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
                {isRtl ? 'للتجزئة والسوبرماركت.' : 'Retail and supermarkets.'}
              </h2>
              <p className="text-base text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'رتّب رف الفريزر حسب استخدام الزبون. اجمع بين صنف يومي زي البطاطس الكلاسيكية وصنف للمشاركة زي الودجز المتبّلة. حدّد الأصناف وعدد الفروع ومدن التسليم لمناقشة إدراجها.'
                  : 'Plan the freezer shelf around how shoppers cook. Pair a familiar straight fry with a sharing cut such as seasoned wedges. Share the SKUs, number of stores and delivery cities to discuss a retail listing.'}
              </p>
              <Link
                href={`/${locale}/contact?channel=retail_supply#rfq-form`}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
              >
                <span>{isRtl ? 'استفسر عن عبوات التجزئة' : 'Enquire about retail packs'}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>
            <div className="lg:col-span-1 order-1 lg:order-2">
              <SceneSlot code="W02" locale={locale} siteMode={settings.siteMode} />
            </div>
          </article>

          {/* W03 #distribution & #export */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article
              id="distribution"
              className="bg-white rounded-[10px] border border-[#454955]/12 p-8 space-y-5 flex flex-col justify-between scroll-mt-24"
            >
              <div className="space-y-3">
                <h2 className="font-editorial text-3xl text-[#454955]">
                  {isRtl ? 'للموزّعين.' : 'For distributors.'}
                </h2>
                <p className="text-base text-[#454955]/85 leading-relaxed">
                  {isRtl
                    ? 'عرّفنا بالمدن اللي بتغطيها، وهل عملاؤك مطاعم أو متاجر أو الاتنين. الكمية المتوقعة لكل صنف ودورية الطلب بيساعدوا المبيعات يراجعوا التشكيلة.'
                    : 'Tell us which towns you serve and whether your customers are restaurants, shops or both. An estimated volume by cut and your usual delivery cycle help sales assess the mix.'}
                </p>
              </div>
              <div>
                <Link
                  href={`/${locale}/contact?channel=distribution#rfq-form`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{isRtl ? 'تواصل بشأن التوزيع' : 'Discuss distribution'}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </article>

            <article
              id="export"
              className="bg-white rounded-[10px] border border-[#454955]/12 p-8 space-y-5 flex flex-col justify-between scroll-mt-24"
            >
              <div className="space-y-3">
                <h2 className="font-editorial text-3xl text-[#454955]">
                  {isRtl ? 'لاستفسارات الاستيراد.' : 'For import enquiries.'}
                </h2>
                <p className="text-base text-[#454955]/85 leading-relaxed">
                  {isRtl
                    ? 'ابدأ ببلد الوصول والتقطيعة وحجم الشحنة المتوقع. اذكر لغة الملصق وشكل العبوة والمستندات المطلوبة علشان الفريق يراجع إمكانية التوريد قبل التسعير.'
                    : 'Start with the destination market, cut and estimated shipment size. Include label language, pack format and required documents so the team can check feasibility before quoting.'}
                </p>
              </div>
              <div>
                <Link
                  href={`/${locale}/contact?channel=export_inquiry#rfq-form`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{isRtl ? 'أرسل استفسار استيراد' : 'Send an import enquiry'}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </article>
          </div>

          {optionalServices.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {optionalServices.map((svc) => (
                <div
                  key={svc.id}
                  className="bg-white border border-[#454955]/12 rounded-[10px] p-6 space-y-2"
                >
                  <h3 className="font-editorial text-2xl text-[#454955]">{svc.title}</h3>
                  <p className="text-sm text-[#454955]/85">{svc.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
