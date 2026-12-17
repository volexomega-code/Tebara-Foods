import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocaleSync } from '@/components/layout/LocaleSync';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ShortlistDrawer } from '@/components/layout/ShortlistDrawer';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import { BRAND_LOGO_PATH } from '@/lib/seed-data';
import type { Locale } from '@/lib/types';

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const settings = await catalogRepository.getSiteSettings();
  const isStaging = settings.siteMode !== 'production';

  const defaultTitle =
    locale === 'ar'
      ? 'Tebara Foods — من الحقل إلى المستقبل'
      : 'Tebara Foods — From field to future.';
  const description =
    locale === 'ar'
      ? 'منتجات بطاطس مجمدة من Tebara Foods للمطابخ التجارية وسلاسل التجزئة وشركاء التوزيع والتصدير.'
      : 'Tebara Foods frozen potato products built for commercial kitchens, retail assortments, and international distribution partners.';

  return {
    title: {
      default: defaultTitle,
      template: '%s | Tebara Foods',
    },
    description,
    alternates: {
      languages: {
        en: '/en',
        ar: '/ar',
      },
    },
    robots: isStaging
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: defaultTitle,
      description,
      type: 'website',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const [settings, products] = await Promise.all([
    catalogRepository.getSiteSettings(),
    catalogRepository.listPublicProducts(),
  ]);
  const baseUrl = process.env.APP_URL || 'https://tebarafoods.example';

  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Tebara Foods',
    url: `${baseUrl}/${locale}`,
    logo: `${baseUrl}${BRAND_LOGO_PATH}`,
    ...(settings.verifiedEmail ? { email: settings.verifiedEmail } : {}),
    ...(settings.verifiedPhone ? { telephone: settings.verifiedPhone } : {}),
  };

  return (
    <div
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-white text-[#454955]"
    >
      <LocaleSync locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#3F7D20] focus:text-white focus:text-sm focus:font-semibold"
      >
        {dict.skipToContent}
      </a>

      {settings.siteMode === 'staging' && (
        <div className="bg-[#F3EFF5] border-b border-[#454955]/10 text-[#454955]">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-2 text-xs leading-relaxed text-center">
            {dict.stagingNotice}
          </div>
        </div>
      )}

      <SiteHeader locale={locale} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter locale={locale} settings={settings} />
      <ShortlistDrawer locale={locale} products={products} />
    </div>
  );
}
