import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactRfqClient } from '@/components/inquiry/ContactRfqClient';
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
    title: dict.nav.contact,
    description: dict.rfq.pageSubtitle,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        en: '/en/contact',
        ar: '/ar/contact',
      },
    },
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

  return (
    <div className="bg-[#F3EFF5] min-h-[75vh] py-14 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold text-[#3F7D20]">Tebara Foods — B2B</span>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#454955]">
            {dict.rfq.pageTitle}
          </h1>
          <p className="text-base text-[#454955]/80 leading-relaxed">
            {dict.rfq.pageSubtitle}
          </p>
        </div>

        <ContactRfqClient
          locale={locale}
          settings={settings}
          products={products}
          initialProductSlug={initialProductSlug}
        />
      </div>
    </div>
  );
}
