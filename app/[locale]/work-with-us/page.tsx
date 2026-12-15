import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Building2, Globe2, PackageCheck, Store, Truck } from 'lucide-react';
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

  const channels = isRtl
    ? [
        {
          id: 'horeca',
          icon: Building2,
          title: 'الفنادق والمطاعم والضيافة (HoReCa)',
          subtitle: 'المطاعم، الفنادق، سلاسل الوجبات السريعة، وشركات التموين',
          body: 'نستقبل طلبات المطابخ التجارية التي تبحث عن تقطيع متجانس، وأداء قلي موثوق، وتوجهات تغليف مخصصة للجملة تساعد على سرعة التحضير وتقليل الهدر.',
          bullets: [
            'تقطيعات متعددة تشمل الأصابع المستقيمة والمموجة والودجز',
            'بطاقات مواصفات فنية وتوجيهات طهي معتمدة لكل صنف',
            'تنسيق مرن للكميات الدورية وتوريد الفروع عبر طلبات عرض السعر',
          ],
          ctaHref: '/ar/contact',
        },
        {
          id: 'retail',
          icon: Store,
          title: 'سلاسل التجزئة والسوبر ماركت',
          subtitle: 'التجارة الحديثة، الهايبر ماركت، ومتاجر الأغذية المجمدة',
          body: 'تعمل Tebara Foods على تطوير تشكيلة تجزئة بهوية بصرية واضحة وجذابة على أرفف المجمدات، مع بيانات تغليف مرتبة للمستهلك النهائي.',
          bullets: [
            'هوية عبوات نظيفة تعكس الطابع الزراعي والأصالة والجودة',
            'معلومات منتج واضحة باللغتين العربية والإنجليزية',
            'دعم تجاري لاختيار التشكيلة المناسبة لمتطلبات كل سلسلة تجزئة',
          ],
          ctaHref: '/ar/contact',
        },
        {
          id: 'distribution',
          icon: Truck,
          title: 'التوزيع الإقليمي والجملة',
          subtitle: 'الموزعون المعتمدون وشركاء سلاسل التبريد',
          body: 'نرحب بشراكات التوزيع مع الشركات التي تمتلك بنية لوجستية مبردة وتغطية فعّالة لأسواق الهوريكا أو التجزئة.',
          bullets: [
            'استقبال منظم لطلبات الموزعين مع متابعة برقم مرجعي فريد',
            'مشاركة تفاصيل التغليف والطبليات عبر المواصفات الرسمية',
            'تنسيق مباشر مع الفريق التجاري لتخطيط التوريد والتوسع الجغرافي',
          ],
          ctaHref: '/ar/contact',
        },
        {
          id: 'export',
          icon: Globe2,
          title: 'التصدير الدولي',
          subtitle: 'المستوردون وشركاء التجارة العابرة للحدود',
          body: 'نوفر مساراً واضحاً لطلبات التصدير يتيح للمستوردين تحديد دولة الوجهة والميناء والوثائق الجمركية والصحية المطلوبة منذ الخطوة الأولى.',
          bullets: [
            'تحديد متطلبات الوجهة ومواصفات البطاقة الغذائية مسبقاً',
            'توجيه وثائق الشحن والتصدير المعتمدة وفق كل سوق مستورد',
            'فريق متابعة مخصص لطلبات التصدير وتوريد الحاويات',
          ],
          ctaHref: '/ar/contact',
        },
      ]
    : [
        {
          id: 'horeca',
          icon: Building2,
          title: 'HoReCa & Foodservice',
          subtitle: 'Restaurants, Hotels, QSR Chains & Catering',
          body: 'We support professional kitchens seeking uniform cut geometry, dependable frying performance, and practical bulk packaging directions designed for high-pace service.',
          bullets: [
            'Core cut profiles spanning Straight Cut, Crinkle Cut, and Potato Wedges',
            'Structured technical specification sheets issued per approved SKU',
            'Direct commercial RFQ intake for recurring deliveries and multi-site supply',
          ],
          ctaHref: '/en/contact',
        },
        {
          id: 'retail',
          icon: Store,
          title: 'Retail & Supermarkets',
          subtitle: 'Modern Trade, Hypermarkets & Grocery Chains',
          body: 'Tebara Foods retail packaging directions prioritize crisp shelf legibility, bilingual product clarity, and a fresh agricultural identity built to earn household trust.',
          bullets: [
            'Clean green-and-white visual architecture tailored for frozen aisles',
            'Bilingual Arabic and English commercial presentation',
            'Assortment coordination aligned to supermarket category plans',
          ],
          ctaHref: '/en/contact',
        },
        {
          id: 'distribution',
          icon: Truck,
          title: 'Regional Distribution',
          subtitle: 'Wholesale Buyers & Cold-Chain Partners',
          body: 'We partner with established cold-chain distributors serving foodservice and grocery networks with structured documentation and responsive commercial coordination.',
          bullets: [
            'Dedicated RFQ tracking with unique commercial reference numbers',
            'Palletization and master-carton details shared on verified spec sheets',
            'Direct alignment on regional coverage and ordering cadence',
          ],
          ctaHref: '/en/contact',
        },
        {
          id: 'export',
          icon: Globe2,
          title: 'International Export',
          subtitle: 'Importers & Cross-Border Trade Partners',
          body: 'Export buyers can specify destination country, target port, labeling language, and required import documentation directly in our commercial inquiry workflow.',
          bullets: [
            'Destination-aligned documentation guidance from first contact',
            'Structured specification review before commercial confirmation',
            'Direct follow-up from the Tebara Foods export commercial desk',
          ],
          ctaHref: '/en/contact',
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
      <section className="bg-white pt-12 pb-14 lg:pt-16 lg:pb-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-5 max-w-3xl">
          <span className="text-xs font-semibold text-[#3F7D20]">{dict.home.segmentsEyebrow}</span>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#454955]">
            {dict.home.segmentsTitle}
          </h1>
          <p className="text-base sm:text-lg text-[#454955]/80 leading-relaxed">
            {dict.home.segmentsSubtitle}
          </p>
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      <section className="bg-[#F3EFF5] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  className="bg-white rounded-2xl p-7 lg:p-8 border border-[#454955]/10 space-y-5 scroll-mt-24 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#72B01D]/15 text-[#3F7D20] flex items-center justify-center">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#3F7D20]">{ch.subtitle}</span>
                      <h2 className="font-editorial text-3xl text-[#454955] mt-1">{ch.title}</h2>
                    </div>
                    <p className="text-sm sm:text-base text-[#454955]/80 leading-relaxed">
                      {ch.body}
                    </p>
                    <ul className="space-y-2 text-sm text-[#454955]/85 pt-1">
                      {ch.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <PackageCheck className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5 stroke-[1.75]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3">
                    <Link
                      href={ch.ctaHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#34691a] text-white text-sm font-semibold transition-colors"
                    >
                      <span>{dict.nav.startInquiry}</span>
                      <ArrowIcon className="w-4 h-4 stroke-[2]" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {optionalServices.length > 0 && (
            <div className="pt-6 space-y-4">
              <h2 className="font-editorial text-3xl text-[#454955]">
                {isRtl ? 'خدمات تجارية إضافية مفعّلة' : 'Additional Enabled Commercial Services'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {optionalServices.map((svc) => (
                  <div
                    key={svc.id}
                    className="bg-white rounded-2xl p-6 border border-[#454955]/10 space-y-2"
                  >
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
