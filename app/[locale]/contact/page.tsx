import destinations from '@/lib/destinations.json';
import { pageMetadata } from '@/lib/seo';
import { EditorialIntro } from '@/components/sections/EditorialIntro';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactRfqClient } from '@/components/inquiry/ContactRfqClient';
import { INQUIRY_TYPES } from '@/lib/domain';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { InquiryType, Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const title =
    locale === 'ar'
      ? 'تواصل مع المبيعات واطلب عرض سعر'
      : 'Contact Sales and Request a Quote';
  const description =
    locale === 'ar'
      ? 'تواصل مع مبيعات Tebara Foods في مصر لطلب مواصفات البطاطس المجمّدة وعينات الأصناف وعروض التوريد، أو راسل الموارد البشرية للتوظيف.'
      : 'Contact Tebara Foods sales in Egypt for frozen potato specifications, samples and supply enquiries. Reach HR directly for careers.';

  return pageMetadata(locale, '/contact', title, description);
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const isRtl = locale === 'ar';
  const dict = getDictionary(locale);
  const [settings, products, sp] = await Promise.all([
    catalogRepository.getSiteSettings(),
    catalogRepository.listPublicProducts(),
    searchParams,
  ]);

  const initialCountry = typeof sp.country === 'string' && Object.hasOwn(destinations, sp.country)
    ? new Intl.DisplayNames([locale], { type: 'region' }).of(sp.country)
    : undefined;
  const initialProductSlug =
    typeof sp.product === 'string' && /^[a-z0-9-]+$/.test(sp.product) ? sp.product : undefined;

  const rawChannel = typeof sp.channel === 'string' ? sp.channel : undefined;
  const initialInquiryType: InquiryType | undefined =
    rawChannel && INQUIRY_TYPES.includes(rawChannel as InquiryType)
      ? (rawChannel as InquiryType)
      : undefined;

  return (
    <div className="bg-[#F3EFF5] min-h-[75vh] py-14 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-10">
        <EditorialIntro title={dict.rfq.pageTitle} body={dict.rfq.pageSubtitle}
          image="/images/tebara/r02-wide.webp" alt={isRtl ? 'استلام عبوات البطاطس في المطبخ' : 'Receiving packs of frozen fries in a kitchen'}
          href="#rfq-form" action={isRtl ? 'جهّز استفسار التوريد' : 'Prepare your supply enquiry'} />
        <ContactRfqClient
          key={[locale,initialCountry,initialInquiryType,initialProductSlug].join('|')}
          locale={locale}
          settings={settings}
          products={products}
          initialCountry={initialCountry}
          initialProductSlug={initialProductSlug}
          initialInquiryType={initialInquiryType}
        />

        {/* Match the enquiry column and its inner text edges in both directions. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section aria-labelledby="quote-faq" className="min-w-0 lg:col-span-8 bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10 space-y-2">
            <h2 id="quote-faq" className="text-lg font-semibold text-[#454955]">{dict.rfq.faqQ}</h2>
            <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
              {dict.rfq.faqA}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
