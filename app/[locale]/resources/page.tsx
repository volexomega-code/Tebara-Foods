import { EditorialIntro } from '@/components/sections/EditorialIntro';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SceneSlot } from '@/components/brand/SceneSlot';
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
  const title =
    locale === 'ar'
      ? 'أدلة شراء البطاطس المجمّدة وتحضيرها'
      : 'Frozen Potato Buying and Kitchen Guides';
  const description =
    locale === 'ar'
      ? 'أدلة عملية لطلب مواصفات البطاطس واستلام العبوات وحفظها في المطبخ.'
      : 'Practical guides to requesting product sheets, receiving frozen potato packs and storing them in a kitchen.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/resources`,
      languages: { en: '/en/resources', ar: '/ar/resources' },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: '/images/tebara/r01-wide.webp', width: 1920, height: 1080, alt: title }],
    },
  };
}

export default async function ResourcesPage({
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
  const [resources, settings] = await Promise.all([
    catalogRepository.listResources(),
    catalogRepository.getSiteSettings(),
  ]);

  return (
    <div className="bg-[#F3EFF5] min-h-[70vh] py-14 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-12">
        <EditorialIntro title={isRtl ? 'أدلة شراء البطاطس المجمّدة واستلامها' : 'Buying and receiving frozen potatoes'}
          body={isRtl ? 'قرار المشتريات يبدأ بمواصفات واضحة. وعند وصول الشحنة، يحتاج المطبخ إلى مطابقة العبوة والدفعة مع الطلب. اختار الدليل المناسب للمرحلة اللي وصلت لها.' : 'Before ordering, compare cut sizes and pack specifications. At delivery, match the label and lot to your order. Pick the guide for the job in front of you.'}
          image="/images/tebara/r01-wide.webp" alt={isRtl ? 'مراجعة عبوة البطاطس مع فريق المطبخ' : 'Reviewing the pack with the kitchen team'}
          href="#kitchen-guides" action={isRtl ? 'اختار دليلك' : 'Choose a guide'} />
        <div id="kitchen-guides" className="scroll-mt-24" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resources.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-[#454955]/12 rounded-[10px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="p-4 pb-0">
                  <SceneSlot
                    code={article.sceneCode}
                    locale={locale}
                    siteMode={settings.siteMode}
                    decorativeAlt
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-3">
                  {article.categoryLabel && (
                    <span className="inline-block text-xs text-[#3F7D20]">
                      {article.categoryLabel[locale]}
                    </span>
                  )}
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
                    {article.title[locale]}
                  </h2>
                  <p className="text-sm sm:text-base text-[#454955]/80 leading-relaxed">
                    {article.excerpt[locale]}
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                <Link
                  href={`/${locale}/resources/${article.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
                >
                  <span>{dict.home.readArticle}</span>
                  <ArrowIcon className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
