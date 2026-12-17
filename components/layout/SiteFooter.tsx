import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Lock } from 'lucide-react';
import { BRAND_LOGO_PATH } from '@/lib/seed-data';
import { getDictionary } from '@/lib/i18n';
import type { Locale, SiteSettings } from '@/lib/types';

export function SiteFooter({ locale, settings }: { locale: Locale; settings: SiteSettings }) {
  const dict = getDictionary(locale);
  const hasVerifiedContacts = Boolean(
    settings.verifiedEmail ||
      settings.verifiedPhone ||
      settings.verifiedAddressEn ||
      settings.verifiedAddressAr
  );

  return (
    <footer className="bg-white border-t border-[#454955]/10 text-[#454955]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-3 space-y-5">
            <Link href={`/${locale}`} className="inline-block rounded-[10px]">
              <Image
                src={BRAND_LOGO_PATH}
                alt={dict.brandName}
                width={156}
                height={52}
                loading="eager"
                referrerPolicy="no-referrer"
                className="w-[144px] h-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#454955]/80 leading-relaxed max-w-sm">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">{dict.footer.navigationTitle}</h2>
            <ul className="space-y-2.5 text-sm text-[#454955]/80">
              <li><Link href={`/${locale}`} className="hover:text-[#3F7D20] transition-colors">{dict.nav.home}</Link></li>
              <li><Link href={`/${locale}/about`} className="hover:text-[#3F7D20] transition-colors">{dict.nav.about}</Link></li>
              <li><Link href={`/${locale}/products`} className="hover:text-[#3F7D20] transition-colors">{dict.nav.products}</Link></li>
              <li><Link href={`/${locale}/quality`} className="hover:text-[#3F7D20] transition-colors">{dict.nav.quality}</Link></li>
              <li><Link href={`/${locale}/resources`} className="hover:text-[#3F7D20] transition-colors">{dict.nav.resources}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">{dict.footer.categoriesTitle}</h2>
            <ul className="space-y-2.5 text-sm text-[#454955]/80">
              <li><Link href={`/${locale}/products?category=Fries`} className="hover:text-[#3F7D20] transition-colors">{dict.categoryLabels.Fries}</Link></li>
              <li><Link href={`/${locale}/products?category=Wedges`} className="hover:text-[#3F7D20] transition-colors">{dict.categoryLabels.Wedges}</Link></li>
              <li><Link href={`/${locale}/products?category=Slices`} className="hover:text-[#3F7D20] transition-colors">{dict.categoryLabels.Slices}</Link></li>
              <li><Link href={`/${locale}/products?category=Potato+Specialties`} className="hover:text-[#3F7D20] transition-colors">{dict.categoryLabels['Potato Specialties']}</Link></li>
              <li><Link href={`/${locale}/products?skinOn=skin-on`} className="hover:text-[#3F7D20] transition-colors">{dict.catalog.skinOnOnly}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">{dict.footer.commercialTitle}</h2>
            <ul className="space-y-2.5 text-sm text-[#454955]/80">
              <li><Link href={`/${locale}/work-with-us#horeca`} className="hover:text-[#3F7D20] transition-colors">{dict.dropdowns.workItems[0].label}</Link></li>
              <li><Link href={`/${locale}/work-with-us#retail`} className="hover:text-[#3F7D20] transition-colors">{dict.dropdowns.workItems[1].label}</Link></li>
              <li><Link href={`/${locale}/work-with-us#export`} className="hover:text-[#3F7D20] transition-colors">{dict.dropdowns.workItems[2].label}</Link></li>
              <li><Link href={`/${locale}/contact#rfq-form`} className="font-medium text-[#3F7D20] hover:underline">{dict.nav.startInquiry}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-[#454955]">{dict.footer.contactTitle}</h2>
            {hasVerifiedContacts ? (
              <div className="space-y-1.5 text-sm text-[#454955]/80">
                {settings.verifiedEmail && <p>{settings.verifiedEmail}</p>}
                {settings.verifiedPhone && <p dir="ltr">{settings.verifiedPhone}</p>}
                {(locale === 'ar' ? settings.verifiedAddressAr : settings.verifiedAddressEn) && (
                  <p>{locale === 'ar' ? settings.verifiedAddressAr : settings.verifiedAddressEn}</p>
                )}
              </div>
            ) : (
              <p className="text-xs text-[#454955]/75 leading-relaxed">
                {dict.footer.pendingContactText}
              </p>
            )}

            <div className="pt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#454955]/75">
              <Link href={`/${locale}/privacy`} className="hover:text-[#3F7D20] underline">
                {dict.footer.privacy}
              </Link>
              <Link href={`/${locale}/terms`} className="hover:text-[#3F7D20] underline">
                {dict.footer.terms}
              </Link>
              <Link href="/admin" className="inline-flex items-center gap-1 hover:text-[#3F7D20]">
                <Lock className="w-3 h-3" />
                <span>{dict.footer.adminLink}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#454955]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#454955]/70">
          <p>{dict.footer.copyright}</p>
          <p>{settings.siteMode === 'staging' ? 'Staging Preview Mode' : 'Tebara Foods'}</p>
        </div>
      </div>
    </footer>
  );
}
