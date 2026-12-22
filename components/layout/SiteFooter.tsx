import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Lock } from 'lucide-react';
import { CertificationBadges } from '@/components/brand/CertificationBadges';
import { BRAND_LOGO_PATH } from '@/lib/seed-data';
import { getDictionary } from '@/lib/i18n';
import type { Locale, SiteSettings } from '@/lib/types';

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

export function SiteFooter({ locale, settings }: { locale: Locale; settings: SiteSettings }) {
  const dict = getDictionary(locale);

  return (
    <footer className="tebara-footer bg-white border-t border-[#454955]/10 text-[#454955]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-3 space-y-4">
            <Link href={`/${locale}`} className="inline-block rounded-[10px]">
              <Image
                src={BRAND_LOGO_PATH}
                alt={dict.brandName}
                width={156}
                height={52}
                loading="lazy"
                className="w-[144px] h-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#454955]/80 leading-relaxed max-w-sm">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">{dict.footer.categoriesTitle}</h2>
            <ul className="space-y-2.5 text-sm text-[#454955]/80">
              <li>
                <Link href={`/${locale}/products`} className="hover:text-[#3F7D20] transition-colors">
                  {dict.home.viewAllProducts}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/products?category=Fries`} className="hover:text-[#3F7D20] transition-colors">
                  {dict.categoryLabels.Fries}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/products?category=Wedges`} className="hover:text-[#3F7D20] transition-colors">
                  {dict.categoryLabels.Wedges}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">{dict.footer.commercialTitle}</h2>
            <ul className="space-y-2.5 text-sm text-[#454955]/80">
              <li>
                <Link href={`/${locale}/work-with-us#horeca`} className="hover:text-[#3F7D20] transition-colors">
                  {dict.dropdowns.workItems[0].label}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/work-with-us#retail`} className="hover:text-[#3F7D20] transition-colors">
                  {dict.dropdowns.workItems[1].label}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/work-with-us#distribution`} className="hover:text-[#3F7D20] transition-colors">
                  {dict.dropdowns.workItems[2].label}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/work-with-us#export`} className="hover:text-[#3F7D20] transition-colors">
                  {dict.dropdowns.workItems[3].label}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">
              {dict.footer.certificationsTitle}
            </h2>
            <CertificationBadges locale={locale} compact />
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">{dict.footer.contactTitle}</h2>
            <div className="space-y-1.5 text-sm text-[#454955]/85">
              {settings.verifiedPhone && (
                <p>
                  <a href={toTelHref(settings.verifiedPhone)} dir="ltr" className="hover:text-[#3F7D20] tabular-nums">
                    {settings.verifiedPhone}
                  </a>
                </p>
              )}
              {settings.verifiedPhoneSecondary && (
                <p>
                  <a href={toTelHref(settings.verifiedPhoneSecondary)} dir="ltr" className="hover:text-[#3F7D20] tabular-nums">
                    {settings.verifiedPhoneSecondary}
                  </a>
                </p>
              )}
              {settings.verifiedEmail && (
                <p>
                  <a href={`mailto:${settings.verifiedEmail}`} dir="ltr" className="hover:text-[#3F7D20] break-all">
                    {settings.verifiedEmail}
                  </a>
                </p>
              )}
              {settings.verifiedHrEmail && (
                <p className="pt-1 text-xs text-[#454955]/75">
                  {dict.footer.careersLabel}:{' '}
                  <a href={`mailto:${settings.verifiedHrEmail}`} dir="ltr" className="font-semibold text-[#3F7D20] hover:underline">
                    {settings.verifiedHrEmail}
                  </a>
                </p>
              )}
            </div>

            <div className="pt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#454955]/75">
              <Link href={`/${locale}/privacy`} className="hover:text-[#3F7D20] underline">
                {dict.footer.privacy}
              </Link>
              <Link href={`/${locale}/terms`} className="hover:text-[#3F7D20] underline">
                {dict.footer.terms}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#454955]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#454955]/70">
          <div className="flex flex-wrap items-center gap-4">
            <p>{dict.footer.copyright}</p>
            {settings.siteMode === 'staging' && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EFF5] border border-[#454955]/15 text-[11px] font-semibold text-[#454955]/80">
                {dict.footer.previewLabel}
              </span>
            )}
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-[11px] text-[#454955]/60 hover:text-[#3F7D20] transition-colors"
          >
            <Lock className="w-3 h-3" />
            <span>{dict.footer.adminLink}</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
