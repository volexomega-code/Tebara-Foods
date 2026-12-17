import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, PackageCheck } from 'lucide-react';
import { GreenWaveDivider } from '@/components/brand/GreenWaveDivider';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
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
    title: dict.nav.workWithUs,
    description: dict.home.segmentsSubtitle,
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
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const settings = await catalogRepository.getSiteSettings();

  const horecaBullets = isRtl
    ? [
        'تقطيعات متعددة تشمل الأصابع المستقيمة والمموجة والودجز',
        'بطاقات مواصفات فنية وتوجيهات طهي معتمدة لكل صنف',
        'تنسيق مرن للكميات الدورية وتوريد الفروع عبر طلبات عرض السعر',
      ]
    : [
        'Core cut profiles spanning Straight Cut, Crinkle Cut, and Potato Wedges',
        'Structured technical specification sheets issued per approved SKU',
        'Direct commercial RFQ intake for recurring deliveries and multi-site supply',
      ];

  const retailBullets = isRtl
    ? [
        'هوية عبوات نظيفة تعكس الطابع الزراعي والأصالة والجودة',
        'معلومات منتج واضحة باللغتين العربية والإنجليزية',
        'دعم تجاري لاختيار التشكيلة المناسبة لمتطلبات كل سلسلة تجزئة',
      ]
    : [
        'Clean green-and-white visual architecture tailored for frozen aisles',
        'Bilingual Arabic and English commercial presentation',
        'Assortment coordination aligned to supermarket category plans',
      ];

  const secondaryChannels = isRtl
    ? [
        {
          id: 'distribution',
          title: 'التوزيع الإقليمي والجملة',
          subtitle: 'الموزعون المعتمدون وشركاء سلاسل التبريد',
          body: 'نرحب بشراكات التوزيع مع الشركات التي تمتلك بنية لوجستية مبردة وتغطية فعّالة لأسواق الهوريكا أو التجزئة.',
          bullets: [
            'استقبال منظم لطلبات الموزعين مع متابعة برقم مرجعي فريد',
            'مشاركة تفاصيل التغليف والطبليات عبر المواصفات الرسمية',
            'تنسيق مباشر مع الفريق التجاري لتخطيط التوريد والتوسع الجغرافي',
          ],
          ctaHref: '/ar/contact#rfq-form',
        },
        {
          id: 'export',
          title: 'التصدير الدولي',
          subtitle: 'المستوردون وشركاء التجارة العابرة للحدود',
          body: 'نوفر مساراً واضحاً لطلبات التصدير يتيح للمستوردين تحديد دولة الوجهة والميناء والوثائق الجمركية والصحية المطلوبة منذ الخطوة الأولى.',
          bullets: [
            'تحديد متطلبات الوجهة ومواصفات البطاقة الغذائية مسبقاً',
            'توجيه وثائق الشحن والتصدير المعتمدة وفق كل سوق مستورد',
            'فريق متابعة مخصص لطلبات التصدير وتوريد الحاويات',
          ],
          ctaHref: '/ar/contact#rfq-form',
        },
      ]
    : [
        {
          id: 'distribution',
          title: 'Regional Distribution',
          subtitle: 'Wholesale Buyers & Cold-Chain Partners',
          body: 'We partner with established cold-chain distributors serving foodservice and grocery networks with structured documentation and responsive commercial coordination.',
          bullets: [
            'Dedicated RFQ tracking with unique commercial reference numbers',
            'Palletization and master-carton details shared on verified spec sheets',
            'Direct alignment on regional coverage and ordering cadence',
          ],
          ctaHref: '/en/contact#rfq-form',
        },
        {
          id: 'export',
          title: 'International Export',
          subtitle: 'Importers & Cross-Border Trade Partners',
          body: 'Export buyers can specify destination country, target port, labeling language, and required import documentation directly in our commercial inquiry workflow.',
          bullets: [
            'Destination-aligned documentation guidance from first contact',
            'Structured specification review before commercial confirmation',
            'Direct follow-up from the Tebara Foods export commercial desk',
          ],
          ctaHref: '/en/contact#rfq-form',
        },
      ];

  const optionalServices = [
    settings.privateLabelEnabled
      ? {
          id: 'private-label',
          title: isRtl ? 'التصنيع للعلامات التجارية الخاصة' : 'Private Label Supply',
          body: isRtl
            ? 'متاح للاستفسار التجاري المعتمد وفق الحد الأدنى للكميات ومتطلبات التغليف.'
            : 'Available for verified commercial inquiries subject to MOQ and packaging approval.',
        }
      : null,
    settings.tollProcessingEnabled
      ? {
          id: 'toll-processing',
          title: isRtl ? 'التصنيع للغير' : 'Toll Processing',
          body: isRtl
            ? 'خدمات تجهيز وتجميد مخصصة تخضع للاتفاق الفني والجدول التشغيلي.'
            : 'Dedicated processing arrangements subject to technical alignment and scheduling.',
        }
      : null,
    settings.coldStorageEnabled
      ? {
          id: 'cold-storage',
          title: isRtl ? 'خدمات التخزين المبرد' : 'Cold Storage Services',
          body: isRtl
            ? 'تخزين مبرد للشركاء التجاريين وفق السعة المعتمدة.'
            : 'Commercial cold-chain storage services subject to verified availability.',
        }
      : null,
  ].filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div>
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-22">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold text-[#3F7D20]">{dict.home.segmentsEyebrow}</span>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] text-[#454955]">
              {dict.home.segmentsTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#454955]/80 leading-relaxed">
              {dict.home.segmentsSubtitle}
            </p>
          </div>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-16">
          {/* HoReCa Editorial Split */}
          <article
            id="horeca"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[10px] border border-[#454955]/12 overflow-hidden scroll-mt-24"
          >
            <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/v4-horeca-kitchen.jpg"
                alt={
                  isRtl
                    ? 'شيف يقدم بطاطس مقلية ذهبية وودجز في مطبخ تجاري احترافي'
                    : 'Chef plating crispy golden French fries and potato wedges on a commercial kitchen pass'
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 lg:p-10 space-y-5">
              <div>
                <span className="text-xs font-semibold text-[#3F7D20]">
                  {isRtl
                    ? 'المطاعم، الفنادق، سلاسل الوجبات السريعة، وشركات التموين'
                    : 'Restaurants, Hotels, QSR Chains & Catering'}
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955] mt-1">
                  {isRtl ? 'الفنادق والمطاعم والضيافة (HoReCa)' : 'HoReCa & Foodservice'}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'نستقبل طلبات المطابخ التجارية التي تبحث عن تقطيع متجانس، وأداء قلي موثوق، وتوجهات تغليف مخصصة للجملة تساعد على سرعة التحضير وتقليل الهدر.'
                  : 'We support professional kitchens seeking uniform cut geometry, dependable frying performance, and practical bulk packaging directions designed for high-pace service.'}
              </p>
              <ul className="space-y-2 text-sm text-[#454955]/85">
                {horecaBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <PackageCheck className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5 stroke-[1.75]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href={`/${locale}/contact#rfq-form`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{dict.nav.startInquiry}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
          </article>

          {/* Retail Editorial Split */}
          <article
            id="retail"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[10px] border border-[#454955]/12 overflow-hidden scroll-mt-24"
          >
            <div className="lg:col-span-6 p-8 lg:p-10 space-y-5 order-2 lg:order-1">
              <div>
                <span className="text-xs font-semibold text-[#3F7D20]">
                  {isRtl
                    ? 'التجارة الحديثة، الهايبر ماركت، ومتاجر الأغذية المجمدة'
                    : 'Modern Trade, Hypermarkets & Grocery Chains'}
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#454955] mt-1">
                  {isRtl ? 'سلاسل التجزئة والسوبر ماركت' : 'Retail & Supermarkets'}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'تعمل Tebara Foods على تطوير تشكيلة تجزئة بهوية بصرية واضحة وجذابة على أرفف المجمدات، مع بيانات تغليف مرتبة للمستهلك النهائي.'
                  : 'Tebara Foods retail packaging directions prioritize crisp shelf legibility, bilingual product clarity, and a fresh agricultural identity built to earn household trust.'}
              </p>
              <ul className="space-y-2 text-sm text-[#454955]/85">
                {retailBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <PackageCheck className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5 stroke-[1.75]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href={`/${locale}/contact#rfq-form`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{dict.nav.startInquiry}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden order-1 lg:order-2">
              <Image
                src="/images/v4-packaging-collection.jpg"
                alt={
                  isRtl
                    ? 'مجموعة عبوات التجزئة الخضراء وكيس الهوريكا الشفاف للبطاطس المجمدة'
                    : 'Forest green retail frozen potato pouches and transparent commercial foodservice pack concept'
                }
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </article>

          {/* Distribution & Export Hairline Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#454955]/15 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/15">
            {secondaryChannels.map((ch) => (
              <article
                key={ch.id}
                id={ch.id}
                className="py-10 md:px-10 first:md:ps-0 last:md:pe-0 space-y-4 scroll-mt-24 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-[#3F7D20]">{ch.subtitle}</span>
                  <h2 className="font-editorial text-3xl text-[#454955]">{ch.title}</h2>
                  <p className="text-sm sm:text-base text-[#454955]/80 leading-relaxed">{ch.body}</p>
                  <ul className="space-y-2 text-sm text-[#454955]/85 pt-2">
                    {ch.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <PackageCheck className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5 stroke-[1.75]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    href={ch.ctaHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{dict.nav.startInquiry}</span>
                    <ArrowIcon className="w-4 h-4 stroke-[2]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {optionalServices.length > 0 && (
            <div className="pt-4 space-y-6">
              <h2 className="font-editorial text-3xl text-[#454955]">
                {isRtl ? 'خدمات تجارية إضافية مفعّلة' : 'Additional Enabled Commercial Services'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#454955]/15 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/15">
                {optionalServices.map((svc) => (
                  <div key={svc.id} className="py-6 md:px-6 first:md:ps-0 last:md:pe-0 space-y-2">
                    <h3 className="font-editorial text-2xl text-[#454955]">{svc.title}</h3>
                    <p className="text-sm text-[#454955]/80 leading-relaxed">{svc.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
