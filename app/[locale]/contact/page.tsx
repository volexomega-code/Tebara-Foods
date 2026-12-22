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
      ? 'اعثر على أرقام مبيعات Tebara Foods وبريد التوظيف أو أرسل طلباً بالأصناف والكمية وبلد التسليم.'
      : 'Find sales and careers contacts or send a quote request with product cuts, volume and delivery country.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { en: '/en/contact', ar: '/ar/contact' },
    },
    openGraph: { title, description, type: 'website', locale: locale === 'ar' ? 'ar_EG' : 'en_US' },
  };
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
  const dict = getDictionary(locale);
  const [settings, products, sp] = await Promise.all([
    catalogRepository.getSiteSettings(),
    catalogRepository.listPublicProducts(),
    searchParams,
  ]);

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
        <div className="max-w-3xl space-y-3">
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#454955]">
            {dict.rfq.pageTitle}
          </h1>
          <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed">
            {dict.rfq.pageSubtitle}
          </p>
        </div>

        <ContactRfqClient
          locale={locale}
          settings={settings}
          products={products}
          initialProductSlug={initialProductSlug}
          initialInquiryType={initialInquiryType}
        />

        {/* SEO/GEO concise Q&A */}
        <section className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 space-y-2 max-w-3xl">
          <h2 className="text-lg font-semibold text-[#454955]">{dict.rfq.faqQ}</h2>
          <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
            {dict.rfq.faqA}
          </p>
        </section>
      </div>
    </div>
  );
}
