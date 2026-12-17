'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Mail, MapPin, Phone, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { INQUIRY_TYPES, rfqSubmissionSchema } from '@/lib/domain';
import { getDictionary } from '@/lib/i18n';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import { useShortlist } from '@/components/providers/AppProviders';
import type { InquiryType, Locale, ProductItem, SiteSettings } from '@/lib/types';

interface SubmissionReceipt {
  reference: string;
  inquiryId: string;
  notificationNote: string;
  odooStatus: string;
}

function createIdempotencyKey(): string {
  return `teb_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function ContactRfqClient({
  locale,
  settings,
  products = SEED_PRODUCTS,
  initialProductSlug,
}: {
  locale: Locale;
  settings: SiteSettings;
  products?: ProductItem[];
  initialProductSlug?: string;
}) {
  const dict = getDictionary(locale);
  const { items, addItem, removeItem, clearShortlist } = useShortlist();
  const appliedQuerySlugRef = useRef<string | null>(null);

  const [quickAddSlug, setQuickAddSlug] = useState<string>('');
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => createIdempotencyKey());
  const [honeypot, setHoneypot] = useState('');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('horeca_supply');
  const [estimatedVolume, setEstimatedVolume] = useState('');
  const [packagingPreference, setPackagingPreference] = useState('');
  const [orderFrequency, setOrderFrequency] = useState('');
  const [targetDeliveryDate, setTargetDeliveryDate] = useState('');
  const [requirements, setRequirements] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (!initialProductSlug || appliedQuerySlugRef.current === initialProductSlug) return;
    appliedQuerySlugRef.current = initialProductSlug;

    const match = products.find((p) => p.slug === initialProductSlug);
    if (!match) return;

    const alreadySelected = items.some((entry) => entry.productId === match.id);
    if (!alreadySelected) {
      addItem({
        productId: match.id,
        productSlug: match.slug,
        variantId: match.variants[0]?.id,
        quantity: 1,
      });
    }
  }, [initialProductSlug, products, items, addItem]);

  const resolvedShortlist = useMemo(
    () =>
      items
        .map((entry) => {
          const product =
            products.find((p) => p.id === entry.productId) ??
            SEED_PRODUCTS.find((p) => p.id === entry.productId);
          return product ? { entry, product } : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [items, products]
  );

  const handleQuickAdd = () => {
    if (!quickAddSlug) return;
    const match = products.find((p) => p.slug === quickAddSlug);
    if (!match) return;
    addItem({
      productId: match.id,
      productSlug: match.slug,
      variantId: match.variants[0]?.id,
      quantity: 1,
    });
    setQuickAddSlug('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const payload = {
      locale,
      idempotencyKey,
      honeypot,
      fullName,
      company,
      businessEmail,
      phone,
      country,
      inquiryType,
      estimatedVolume,
      packagingPreference,
      orderFrequency,
      targetDeliveryDate,
      requirements,
      privacyAccepted,
      items,
    };

    const clientCheck = rfqSubmissionSchema.safeParse(payload);
    if (!clientCheck.success) {
      setErrorMessage(
        clientCheck.error.issues[0]?.message ||
          (locale === 'ar'
            ? 'يرجى استكمال جميع الحقول المطلوبة بشكل صحيح.'
            : 'Please complete all required fields accurately.')
      );
      return;
    }

    setSubmitting(true);
    try {
      const apiRes = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const apiData = (await apiRes.json()) as {
        ok?: boolean;
        duplicate?: boolean;
        error?: string;
        inquiryId?: string;
        reference?: string;
        notificationNote?: string;
        odooStatus?: string;
      };

      if (!apiRes.ok || !apiData.ok || !apiData.inquiryId || !apiData.reference) {
        setErrorMessage(
          apiData.error ||
            (locale === 'ar'
              ? 'تعذر تسجيل الطلب التجاري. يرجى المحاولة مرة أخرى.'
              : 'Could not record inquiry. Please review fields and retry.')
        );
        return;
      }

      clearShortlist();
      setReceipt({
        reference: apiData.reference,
        inquiryId: apiData.inquiryId,
        notificationNote: apiData.notificationNote || dict.rfq.notificationPendingNote,
        odooStatus: apiData.odooStatus || 'disabled',
      });

      document.getElementById('rfq-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Network error.';
      setErrorMessage(
        locale === 'ar'
          ? `تعذر إرسال الطلب: ${detail}`
          : `Could not submit inquiry: ${detail}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForAnother = () => {
    setReceipt(null);
    setIdempotencyKey(createIdempotencyKey());
    setFullName('');
    setCompany('');
    setBusinessEmail('');
    setPhone('');
    setCountry('');
    setEstimatedVolume('');
    setPackagingPreference('');
    setOrderFrequency('');
    setTargetDeliveryDate('');
    setRequirements('');
    setPrivacyAccepted(false);
    setErrorMessage('');
  };

  const hasVerifiedContacts = Boolean(
    settings.verifiedEmail ||
      settings.verifiedPhone ||
      settings.verifiedAddressEn ||
      settings.verifiedAddressAr
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div
        id="rfq-form"
        className="lg:col-span-8 bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10 scroll-mt-24"
      >
        {receipt ? (
          <div className="space-y-6 py-4" data-testid="rfq-receipt">
            <div className="inline-flex items-center gap-2 text-[#3F7D20] font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 stroke-[2]" />
              <span>{dict.rfq.receiptTitle}</span>
            </div>
            <div className="space-y-2">
              <h2 className="font-editorial text-3xl text-[#454955]">{dict.rfq.receiptTitle}</h2>
              <p className="text-sm sm:text-base text-[#454955]/80 leading-relaxed">
                {dict.rfq.receiptSubtitle}
              </p>
            </div>
            <div className="bg-[#F3EFF5] border border-[#3F7D20]/25 rounded-[10px] p-6 space-y-2">
              <p className="text-xs font-semibold text-[#3F7D20]">{dict.rfq.referenceLabel}</p>
              <p
                className="font-editorial text-3xl tabular-nums text-[#454955]"
                data-testid="rfq-reference"
              >
                {receipt.reference}
              </p>
            </div>
            <div className="border border-[#454955]/12 rounded-[10px] p-4 text-xs text-[#454955]/80 leading-relaxed">
              {receipt.notificationNote || dict.rfq.notificationPendingNote}
            </div>
            <button
              type="button"
              onClick={resetForAnother}
              className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#3F7D20] px-7 text-sm font-medium text-white hover:bg-[#326619]"
            >
              {dict.rfq.startAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
              {dict.rfq.formTitle}
            </h2>

            {/* Selected Products & Direct 24-Product Picker */}
            <div className="bg-[#F3EFF5]/70 border border-[#454955]/10 rounded-[10px] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#454955]">
                  {dict.rfq.selectedProductsTitle}
                </h3>
                <Link
                  href={`/${locale}/products`}
                  className="text-xs font-semibold text-[#3F7D20] hover:underline"
                >
                  {dict.rfq.addProductsLink}
                </Link>
              </div>

              {resolvedShortlist.length === 0 ? (
                <p className="text-xs text-[#454955]/75 leading-relaxed">
                  {dict.rfq.noSelectedProducts}
                </p>
              ) : (
                <ul className="space-y-2" data-testid="rfq-selected-products">
                  {resolvedShortlist.map(({ entry, product }) => (
                    <li
                      key={`${entry.productId}-${entry.variantId ?? 'base'}`}
                      className="flex items-center justify-between gap-3 bg-white rounded-[10px] px-3.5 py-2.5 text-sm border border-[#454955]/10"
                    >
                      <span className="font-medium text-[#454955]">
                        {product.name[locale]}{' '}
                        <span className="text-xs text-[#3F7D20] tabular-nums">
                          (×{entry.quantity})
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(entry.productId, entry.variantId)}
                        aria-label={`Remove ${product.name[locale]}`}
                        className="p-1 text-[#454955]/60 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1 border-t border-[#454955]/10">
                <select
                  aria-label={dict.rfq.quickAddProductLabel}
                  value={quickAddSlug}
                  onChange={(e) => setQuickAddSlug(e.target.value)}
                  className="flex-1 min-h-[42px] border border-[#454955]/20 rounded-[10px] bg-white px-3 text-xs sm:text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                >
                  <option value="">{dict.rfq.quickAddPlaceholder}</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.slug}>
                      {p.name[locale]} ({dict.categoryLabels[p.category]})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  disabled={!quickAddSlug}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-5 rounded-full bg-[#3F7D20] disabled:opacity-45 hover:bg-[#326619] text-white text-xs font-semibold transition-colors shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{dict.rfq.quickAddButton}</span>
                </button>
              </div>
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="rfq-website-hp">Website</label>
              <input
                id="rfq-website-hp"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="rfq-fullname" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.fullName} *
                </label>
                <input
                  id="rfq-fullname"
                  name="fullName"
                  type="text"
                  required
                  maxLength={120}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-company" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.company} *
                </label>
                <input
                  id="rfq-company"
                  name="company"
                  type="text"
                  required
                  maxLength={140}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-email" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.businessEmail} *
                </label>
                <input
                  id="rfq-email"
                  name="businessEmail"
                  type="email"
                  required
                  maxLength={160}
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-phone" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.phone}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </label>
                <input
                  id="rfq-phone"
                  name="phone"
                  type="tel"
                  maxLength={40}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-country" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.country} *
                </label>
                <input
                  id="rfq-country"
                  name="country"
                  type="text"
                  required
                  maxLength={100}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-type" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.inquiryType} *
                </label>
                <select
                  id="rfq-type"
                  name="inquiryType"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] bg-white px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                >
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {dict.inquiryTypeLabels[t]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-volume" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.estimatedVolume}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </label>
                <input
                  id="rfq-volume"
                  name="estimatedVolume"
                  type="text"
                  maxLength={160}
                  value={estimatedVolume}
                  onChange={(e) => setEstimatedVolume(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-packaging" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.packagingPreference}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </label>
                <input
                  id="rfq-packaging"
                  name="packagingPreference"
                  type="text"
                  maxLength={160}
                  value={packagingPreference}
                  onChange={(e) => setPackagingPreference(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-frequency" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.orderFrequency}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </label>
                <input
                  id="rfq-frequency"
                  name="orderFrequency"
                  type="text"
                  maxLength={100}
                  value={orderFrequency}
                  onChange={(e) => setOrderFrequency(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rfq-delivery" className="text-xs font-semibold text-[#454955]">
                  {dict.rfq.targetDeliveryDate}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </label>
                <input
                  id="rfq-delivery"
                  name="targetDeliveryDate"
                  type="date"
                  value={targetDeliveryDate}
                  onChange={(e) => setTargetDeliveryDate(e.target.value)}
                  className="w-full min-h-[44px] border border-[#454955]/20 rounded-[10px] px-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rfq-requirements" className="text-xs font-semibold text-[#454955]">
                {dict.rfq.requirements} *
              </label>
              <textarea
                id="rfq-requirements"
                name="requirements"
                required
                rows={4}
                maxLength={3000}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder={dict.rfq.requirementsPlaceholder}
                className="w-full border border-[#454955]/20 rounded-[10px] p-3.5 text-sm text-[#454955] focus:border-[#3F7D20] focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer text-xs text-[#454955]/85 leading-relaxed">
              <input
                id="rfq-privacy"
                name="privacyAccepted"
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#3F7D20]"
              />
              <span>
                {dict.rfq.privacyText}{' '}
                <Link href={`/${locale}/privacy`} className="font-semibold text-[#3F7D20] underline">
                  {dict.rfq.privacyLink}
                </Link>
                .
              </span>
            </label>

            {errorMessage && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-[10px] p-3.5 text-xs font-medium text-red-800"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              data-testid="rfq-submit-btn"
              disabled={submitting}
              className="min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#3F7D20] px-8 text-sm font-medium text-white hover:bg-[#326619] disabled:opacity-60 transition-colors"
            >
              {submitting ? dict.rfq.submittingButton : dict.rfq.submitButton}
            </button>
          </form>
        )}
      </div>

      <aside className="lg:col-span-4 space-y-5">
        <div className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
            <ShieldCheck className="w-4 h-4 stroke-[1.75]" />
            <span>{dict.rfq.verifiedContactsTitle}</span>
          </div>

          {hasVerifiedContacts ? (
            <div className="space-y-3 text-sm text-[#454955]/85">
              {settings.verifiedEmail && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#3F7D20] shrink-0" />
                  <span>{settings.verifiedEmail}</span>
                </div>
              )}
              {settings.verifiedPhone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#3F7D20] shrink-0" />
                  <span dir="ltr">{settings.verifiedPhone}</span>
                </div>
              )}
              {(locale === 'ar' ? settings.verifiedAddressAr : settings.verifiedAddressEn) && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#3F7D20] shrink-0 mt-0.5" />
                  <span>
                    {locale === 'ar' ? settings.verifiedAddressAr : settings.verifiedAddressEn}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-[#454955]/75 leading-relaxed">
              {dict.rfq.pendingContactsNote}
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
