import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Leaf, Sprout } from 'lucide-react';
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
  return {
    title: locale === 'ar' ? 'عن الشركة' : 'About',
    description:
      locale === 'ar'
        ? 'تعرّف على قصة Tebara Foods ورؤيتها التجارية ومنهجيتها من الحقل إلى التجميد.'
        : 'Discover the Tebara Foods brand story, agricultural inspiration, and disciplined field-to-freezer approach.',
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
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const pillars = isRtl
    ? [
        {
          title: 'هوية مستوحاة من الأرض المصرية',
          body: 'تستلهم Tebara Foods إيقاعها البصري وقيمها من الإرث الزراعي المصري، مع تقديم علامة تجارية حديثة تخاطب أسواق الغذاء الإقليمية والدولية.',
        },
        {
          title: 'انضباط تجاري وشفافية كاملة',
          body: 'نؤمن بأن شراكات الغذاء طويلة الأمد تُبنى على المواصفات الدقيقة والوثائق الموثقة وليس على الوعود الإعلانية غير المدعومة.',
        },
        {
          title: 'توجيه واضح لكل قناة بيع',
          body: 'صُمم موقعنا وسير العمل التجاري لخدمة مطابخ الهوريكا وسلاسل التجزئة وشركاء التوزيع والتصدير بوضوح تام في المتطلبات والتواصل.',
        },
      ]
    : [
        {
          title: 'Rooted in Egyptian Agricultural Heritage',
          body: 'Tebara Foods draws its visual character and product focus from Egypt’s deep agricultural roots while operating to contemporary international food-trade expectations.',
        },
        {
          title: 'Commercial Discipline & Transparency',
          body: 'Long-term food partnerships depend on verifiable specifications, honest communication, and documented commercial workflows rather than unsubstantiated slogans.',
        },
        {
          title: 'Built for Modern Buyer Channels',
          body: 'Our portfolio direction and B2B intake workflows are organized specifically around HoReCa kitchens, retail frozen aisles, regional distributors, and export buyers.',
        },
      ];

  return (
    <div>
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
                <Leaf className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
                <span>{isRtl ? 'عن Tebara Foods' : 'About Tebara Foods'}</span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] leading-[1.06] text-[#454955]">
                {isRtl
                  ? 'علامة غذائية بروح زراعية أصيلة ومعايير تجارية دولية'
                  : 'An agricultural food brand built for modern commercial standards'}
              </h1>
              <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
                {isRtl
                  ? 'انطلقت Tebara Foods برؤية واضحة: تقديم منتجات بطاطس مجمدة متجانسة تمنح المطابخ التجارية وسلاسل التجزئة وشركاء التصدير ثباتاً في الجودة ووضوحاً في الوثائق التجارية.'
                  : 'Tebara Foods is structured around a clear mission: supplying consistent frozen potato products backed by disciplined commercial workflows for foodservice operators, retail buyers, and international distributors.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={`/${locale}/products`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.exploreProducts}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
                <Link
                  href={`/${locale}/contact#rfq-form`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#3F7D20] text-[#3F7D20] hover:bg-[#F3EFF5] text-sm font-semibold transition-colors"
                >
                  <span>{dict.nav.startInquiry}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#F3EFF5]">
                <Image
                  src="/images/sourcing-potato-harvest.jpg"
                  alt={
                    isRtl
                      ? 'بطاطس طازجة محصودة في صناديق خشبية بجانب حقول خضراء'
                      : 'Freshly harvested golden potatoes in field crates beside green potato crops'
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
        </div>
      </section>

      <GreenWaveDivider fillBottom="#F3EFF5" accentTone="apple" />

      <section className="bg-[#F3EFF5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-[#3F7D20]">
              {isRtl ? 'ركائز العلامة التجارية' : 'Brand Principles'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#454955]">
              {isRtl
                ? 'ما يميز منهجية العمل في Tebara Foods'
                : 'How Tebara Foods approaches commercial supply'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#454955]/15 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/15">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="py-8 md:px-8 first:md:ps-0 last:md:pe-0 space-y-3">
                <h3 className="font-editorial text-2xl text-[#454955]">{pillar.title}</h3>
                <p className="text-sm text-[#454955]/80 leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sourcing" className="bg-white py-16 lg:py-24 scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
              <Sprout className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
              <span>{dict.home.sourcingEyebrow}</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#454955]">
              {dict.home.sourcingTitle}
            </h2>
            <p className="text-base text-[#454955]/80 leading-relaxed">
              {dict.home.sourcingBody}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#454955]/15">
            {dict.home.sourcingSteps.map((step) => (
              <div
                key={step.step}
                className="pt-6 pb-4 pe-6 border-b lg:border-b-0 border-[#454955]/10 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#72B01D]" />
                  <span className="text-xs font-bold tracking-wider text-[#3F7D20]">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl text-[#454955]">{step.title}</h3>
                <p className="text-sm text-[#454955]/80 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
