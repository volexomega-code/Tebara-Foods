'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { countryName, findCountry } from '@/components/shop/Destination';
import Link from 'next/link';
import { Briefcase, CheckCircle2, Mail, Minus, Phone, Plus, Trash2 } from 'lucide-react';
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

function toTelHref(phone: string): string {
  const cleaned = phone.replace(/[^+\d]/g, '');
  return `tel:${cleaned}`;
}

export function ContactRfqClient({
  locale,
  settings,
  products = SEED_PRODUCTS,
  initialCountry,
  initialProductSlug,
  initialInquiryType,
}: {
  locale: Locale;
  settings: SiteSettings;
  products?: ProductItem[];
  initialCountry?: string;
  initialProductSlug?: string;
  initialInquiryType?: InquiryType;
}) {
  const dict = getDictionary(locale);
  const { items, addItem, updateQuantity, removeItem, clearShortlist } = useShortlist();
  const appliedQuerySlugRef = useRef<string | null>(null);

  const [quickAddSlug, setQuickAddSlug] = useState<string>('');
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => createIdempotencyKey());
  const [honeypot, setHoneypot] = useState('');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(initialCountry ?? '');
  const [inquiryType, setInquiryType] = useState<InquiryType>(initialInquiryType ?? 'horeca_supply');
  const [estimatedVolume, setEstimatedVolume] = useState('');
  const [packagingPreference, setPackagingPreference] = useState('');
  const [orderFrequency, setOrderFrequency] = useState('');
  const [targetDeliveryDate, setTargetDeliveryDate] = useState('');
  const [requirements, setRequirements] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [units,setUnits] = useState<Record<string,string>>({});
  const localizedUnits: Record<string,string> = locale==='ar' ?
    {confirm:'حدّد الوحدة',kg:'كجم',bags:'أكياس',cases:'كراتين'} :
    {confirm:'Confirm unit',kg:'kg',bags:'Bags',cases:'Cases'};
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [errorField, setErrorField] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  // Transfer a plan once, or restore a language switch in this tab only.
  // Never include contact information in the URL.
  useEffect(()=>{
    try {
      const draft = JSON.parse(sessionStorage.getItem('tb.language.rfq')||'null');
      const plan = JSON.parse(sessionStorage.getItem('tb.supply')||'null');
      sessionStorage.removeItem('tb.language.rfq');
      sessionStorage.removeItem('tb.supply');
      if(draft && draft.until>Date.now() && draft.target===locale){
        const restore = (v:unknown)=>typeof v==='string'?v:'';
        setFullName(restore(draft.fullName));setCompany(restore(draft.company));
        setBusinessEmail(restore(draft.businessEmail));setPhone(restore(draft.phone));
        setCountry(countryName(restore(draft.code),locale)||restore(draft.country));
        if(INQUIRY_TYPES.includes(draft.inquiryType))setInquiryType(draft.inquiryType);
        setEstimatedVolume(restore(draft.estimatedVolume));setPackagingPreference(restore(draft.packagingPreference));
        setOrderFrequency(restore(draft.orderFrequency));setTargetDeliveryDate(restore(draft.targetDeliveryDate));
        setRequirements(restore(draft.requirements));
        if(draft.units && typeof draft.units==='object')setUnits(draft.units);
        if(draft.idempotencyKey && /^teb_[a-z0-9_]+$/.test(draft.idempotencyKey))setIdempotencyKey(draft.idempotencyKey);
        if(draft.applied)appliedQuerySlugRef.current=initialProductSlug||null;
      } else if(plan && plan.channel===initialInquiryType){
        if(typeof plan.volume==='string')setEstimatedVolume(plan.volume);
        if(typeof plan.notes==='string')setRequirements(plan.notes);
        if(typeof plan.frequency==='string')setOrderFrequency(plan.frequency);
      }
    } catch { /* URL basics still work when storage is disabled. */ }
  },[locale,initialInquiryType,initialProductSlug]);

  useEffect(()=>{
    function save(){
      if(receipt)return;
      try {
        sessionStorage.setItem('tb.language.rfq',JSON.stringify({
          target:locale==='ar'?'en':'ar',until:Date.now()+60000,code:findCountry(country),country,inquiryType,
          fullName,company,businessEmail,phone,estimatedVolume,packagingPreference,orderFrequency,targetDeliveryDate,
          requirements,units,idempotencyKey,applied:!!appliedQuerySlugRef.current
        }));
      }catch{}
    }
    window.addEventListener('tebara-language',save);
    return ()=>window.removeEventListener('tebara-language',save);
  },[receipt,locale,country,inquiryType,fullName,company,businessEmail,phone,estimatedVolume,packagingPreference,
    orderFrequency,targetDeliveryDate,requirements,units,idempotencyKey]);

  useEffect(() => {
    if (!initialProductSlug || appliedQuerySlugRef.current === initialProductSlug) return;
    appliedQuerySlugRef.current = initialProductSlug;

    const match = products.find((p) => p.slug === initialProductSlug);
    if (!match) return;

    addItem({
      productId: match.id,
      productSlug: match.slug,
      variantId: match.variants[0]?.id,
      quantity: 1,
    }, 'ensure');
  }, [initialProductSlug, products, addItem]);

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

  useEffect(()=>{
    if(errorMessage)document.querySelector('#rfq-form [role="alert"]')?.scrollIntoView({block:'center'});
  },[errorMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setErrorField(null);

    if(submitting)return;
    if(inquiryType==='export_inquiry' && findCountry(country)==='EG'){
      setErrorField('country');
      setErrorMessage(locale==='ar'?'حدّد بلد الوصول خارج مصر أو غيّر نوع الطلب.':'Select a destination outside Egypt or change the enquiry type.');
      return;
    }
    const lines = items.map(item=>({...item,unit:units[item.productId]||'confirm'}));
    const note = lines.filter(i=>i.unit!=='confirm').map(i=>i.productSlug+' × '+i.quantity+' '+i.unit).join(' · ');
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
      items: lines,
    };

    const clientCheck = rfqSubmissionSchema.safeParse(payload);
    if (!clientCheck.success) {
      const firstIssue = clientCheck.error.issues[0];
      setErrorField(firstIssue?.path?.join('.') || null);
      setErrorMessage(dict.rfq.validationNotice);
      return;
    }

    // Keep units visible in the existing sales and export views as well as on the item record.
    if(note && requirements.length+note.length<2999)payload.requirements=requirements+'\n'+note;
    setSubmitting(true);
    try {
      const apiRes = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const apiData = (await apiRes.json()) as {
        ok?: boolean;
        error?: string;
        field?: string;
        inquiryId?: string;
        reference?: string;
        notificationNote?: string;
        odooStatus?: string;
      };

      if (!apiRes.ok || !apiData.ok || !apiData.inquiryId || !apiData.reference) {
        setErrorField(apiData.field ?? null);
        setErrorMessage(dict.rfq.errorNotice);
        return;
      }

      clearShortlist();
      setUnits({});
      try{sessionStorage.removeItem('tb.language.rfq');sessionStorage.removeItem('tb.supply')}catch{}
      setReceipt({
        reference: apiData.reference,
        inquiryId: apiData.inquiryId,
        notificationNote: apiData.notificationNote || dict.rfq.notificationPendingNote,
        odooStatus: apiData.odooStatus || 'disabled',
      });

      document.getElementById('rfq-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      setErrorMessage(dict.rfq.errorNotice);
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
    setErrorField(null);
  };

  const inputClass = (field: string) =>
    `w-full min-h-[44px] rounded-[10px] border bg-white px-3.5 text-sm text-[#454955] focus:outline-none focus:border-[#3F7D20] ${
      errorField === field ? 'border-red-600' : 'border-[#454955]/20'
    }`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div
        id="rfq-form"
        className="min-w-0 lg:col-span-8 bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10 scroll-mt-24"
      >
        {receipt ? (
          <div className="space-y-6 py-4" data-testid="rfq-receipt">
            <div className="inline-flex items-center gap-2 text-[#3F7D20] font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 stroke-[2]" />
              <span>{dict.rfq.receiptTitle}</span>
            </div>
            <p className="text-base text-[#454955]/85 leading-relaxed">
              {dict.rfq.receiptBody(receipt.reference)}
            </p>
            <div className="bg-[#F3EFF5] border border-[#3F7D20]/25 rounded-[10px] p-6 space-y-2">
              <p className="text-xs font-semibold text-[#3F7D20]">{dict.rfq.referenceLabel}</p>
              <p className="font-editorial text-3xl tabular-nums text-[#454955]" data-testid="rfq-reference">
                <bdi dir="ltr">{receipt.reference}</bdi>
              </p>
            </div>
            <div className="border border-[#454955]/12 rounded-[10px] p-4 text-xs text-[#454955]/80 leading-relaxed">
              {receipt.notificationNote || dict.rfq.notificationPendingNote}
            </div>
            <button
              type="button"
              onClick={resetForAnother}
              className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#3F7D20] px-7 text-sm font-semibold text-white hover:bg-[#326619]"
            >
              {dict.rfq.startAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
              {dict.rfq.formTitle}
            </h2>
            {(country || estimatedVolume || initialInquiryType || items.length>0) && <div data-testid="supply-brief" className="rounded-[10px] p-4 bg-[#edf3df] text-[#14392a] text-sm break-words">
              <h3 className="font-medium">{locale==='ar'?'ملخص طلب التوريد':'Supply enquiry summary'}</h3>
              <p>{[country,dict.inquiryTypeLabels[inquiryType],estimatedVolume,orderFrequency].filter(Boolean).join(' · ')}</p>
              {resolvedShortlist.map(({entry,product})=><p key={entry.productId+'-'+entry.variantId}>
                {product.name[locale]} × {entry.quantity} {units[entry.productId] && units[entry.productId]!=='confirm'?localizedUnits[units[entry.productId]]:''}
              </p>)}
              {estimatedVolume && <small>{locale==='ar'?'التقدير منفصل عن عدد العبوات. أكّد الكمية ووحدتها لكل صنف.':'Volume is an estimate. Confirm each line’s quantity and unit separately.'}</small>}
            </div>}


            {/* Requested cuts picker */}
            <div className="bg-[#F3EFF5]/70 border border-[#454955]/10 rounded-[10px] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#454955]">
                  {dict.rfq.selectedProductsTitle}
                </h3>
                <Link href={`/${locale}/products`} className="text-xs font-semibold text-[#3F7D20] hover:underline">
                  {dict.rfq.addProductsLink}
                </Link>
              </div>

              {resolvedShortlist.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#454955]/75">{dict.rfq.noSelectedProducts}</p>
              ) : (
                <ul className="space-y-2">
                  {resolvedShortlist.map(({ entry, product }) => (
                    <li
                      key={`${entry.productId}::${entry.variantId ?? ''}`}
                      className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#454955]/12 rounded-[10px] px-3.5 py-2.5 text-sm"
                    >
                      <span className="font-medium text-[#454955]">
                        {product.name[locale]}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <select className="bg-[#edf3df] rounded-lg p-2" aria-label={(locale==='ar'?'وحدة ':'Unit for ')+product.name[locale]}
                          value={units[entry.productId]||'confirm'} onChange={e=>setUnits({...units,[entry.productId]:e.target.value})}>
                          {Object.entries(localizedUnits).map(([v,label])=><option key={v} value={v}>{label}</option>)}
                        </select>
                        <button
                          type="button"
                          aria-label={locale === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'}
                          onClick={() =>
                            updateQuantity(entry.productId, entry.variantId, entry.quantity - 1)
                          }
                          className="w-8 h-8 rounded-full border border-[#454955]/20 flex items-center justify-center hover:bg-[#F3EFF5]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input type="number" min="1" max="9999" dir="ltr" className="text-sm tabular-nums w-16 text-center p-1 rounded bg-[#f4f6ef]"
                          aria-label={(locale==='ar'?'كمية ':'Quantity for ')+product.name[locale]} value={entry.quantity}
                          onChange={e=>updateQuantity(entry.productId,entry.variantId,Number(e.target.value)||1)}/>
                        <button
                          type="button"
                          aria-label={locale === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                          onClick={() =>
                            updateQuantity(entry.productId, entry.variantId, entry.quantity + 1)
                          }
                          className="w-8 h-8 rounded-full border border-[#454955]/20 flex items-center justify-center hover:bg-[#F3EFF5]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(entry.productId, entry.variantId)}
                          aria-label={dict.shortlist.remove}
                          className="text-[#454955]/60 hover:text-red-700 p-1 ms-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {products.length > 0 && (
                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <select
                    aria-label={dict.rfq.quickAddProductLabel}
                    value={quickAddSlug}
                    onChange={(e) => setQuickAddSlug(e.target.value)}
                    className="min-w-0 w-full flex-1 min-h-[42px] rounded-[10px] border border-[#454955]/20 bg-white px-3 text-sm text-[#454955]"
                  >
                    <option value="">{dict.rfq.quickAddPlaceholder}</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name[locale]}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleQuickAdd}
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 rounded-[10px] bg-[#3F7D20] text-white text-sm font-semibold hover:bg-[#326619]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{dict.rfq.quickAddButton}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Spam honeypot (hidden from humans) */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website_url">Leave blank</label>
              <input
                id="website_url"
                name="website_url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="rounded-[10px] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">{dict.rfq.fullName} *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass('fullName')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">{dict.rfq.company} *</span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={inputClass('company')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">{dict.rfq.businessEmail} *</span>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  className={inputClass('businessEmail')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">{dict.rfq.phone}</span>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass('phone')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">{dict.rfq.country} *</span>
                <input
                  type="text"
                  required
                  data-testid="rfq-country" value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={inputClass('country')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">{dict.rfq.inquiryType} *</span>
                <select
                  data-testid="rfq-channel" value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                  className={inputClass('inquiryType')}
                >
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {dict.inquiryTypeLabels[t]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">
                  {dict.rfq.estimatedVolume}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </span>
                <input
                  type="text"
                  data-testid="rfq-volume" value={estimatedVolume}
                  onChange={(e) => setEstimatedVolume(e.target.value)}
                  className={inputClass('estimatedVolume')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">
                  {dict.rfq.packagingPreference}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </span>
                <input
                  type="text"
                  value={packagingPreference}
                  onChange={(e) => setPackagingPreference(e.target.value)}
                  className={inputClass('packagingPreference')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">
                  {dict.rfq.orderFrequency}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </span>
                <input
                  type="text"
                  value={orderFrequency}
                  onChange={(e) => setOrderFrequency(e.target.value)}
                  className={inputClass('orderFrequency')}
                />
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="font-semibold text-[#454955]">
                  {dict.rfq.targetDeliveryDate}{' '}
                  <span className="font-normal text-[#454955]/60">{dict.rfq.optionalTag}</span>
                </span>
                <input
                  type="date"
                  value={targetDeliveryDate}
                  onChange={(e) => setTargetDeliveryDate(e.target.value)}
                  className={inputClass('targetDeliveryDate')}
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-sm">
              <span className="font-semibold text-[#454955]">{dict.rfq.requirements} *</span>
              <textarea
                rows={4}
                required
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder={dict.rfq.requirementsPlaceholder}
                className={`w-full rounded-[10px] border bg-white p-3.5 text-sm text-[#454955] focus:outline-none focus:border-[#3F7D20] ${
                  errorField === 'requirements' ? 'border-red-600' : 'border-[#454955]/20'
                }`}
              />
            </label>

            <label className="flex items-start gap-2.5 text-sm text-[#454955]/85 cursor-pointer">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#3F7D20]"
              />
              <span>
                {dict.rfq.privacyText}{' '}
                <Link href={`/${locale}/privacy`} className="font-semibold text-[#3F7D20] hover:underline">
                  {dict.rfq.privacyLink}
                </Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#3F7D20] hover:bg-[#326619] disabled:opacity-60 text-white px-8 text-sm font-semibold transition-colors"
            >
              {submitting ? dict.rfq.submittingButton : dict.rfq.submitButton}
            </button>

            <p className="text-xs text-[#454955]/75">{dict.rfq.consumerNote}</p>
          </form>
        )}
      </div>

      {/* Sidebar: Sales (2 phones + sales@) & HR (separate) */}
      <aside className="lg:col-span-4 space-y-6">
        <div className="bg-white border border-[#454955]/12 rounded-[10px] p-6 space-y-4">
          <h2 className="font-editorial text-2xl text-[#454955]">
            {dict.rfq.salesContactsTitle}
          </h2>
          <div className="space-y-3 text-sm text-[#454955]">
            {settings.verifiedPhone && (
              <a
                href={toTelHref(settings.verifiedPhone)}
                className="flex items-center gap-2.5 hover:text-[#3F7D20] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#3F7D20] shrink-0" />
                <span dir="ltr" className="font-medium tabular-nums">
                  {settings.verifiedPhone}
                </span>
              </a>
            )}
            {settings.verifiedPhoneSecondary && (
              <a
                href={toTelHref(settings.verifiedPhoneSecondary)}
                className="flex items-center gap-2.5 hover:text-[#3F7D20] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#3F7D20] shrink-0" />
                <span dir="ltr" className="font-medium tabular-nums">
                  {settings.verifiedPhoneSecondary}
                </span>
              </a>
            )}
            {settings.verifiedEmail && (
              <a
                href={`mailto:${settings.verifiedEmail}`}
                className="flex items-center gap-2.5 hover:text-[#3F7D20] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#3F7D20] shrink-0" />
                <span dir="ltr" className="font-medium break-all">
                  {settings.verifiedEmail}
                </span>
              </a>
            )}
          </div>
        </div>

        <section
          id="jobs"
          aria-labelledby="jobs-title"
          tabIndex={-1}
          className="scroll-mt-24 bg-white border border-[#454955]/12 rounded-[10px] p-6 space-y-3 target:bg-[#f5faef] target:border-[#72B01D]"
        >
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#3F7D20]" />
            <h2 id="jobs-title" className="font-editorial text-2xl text-[#454955]">{dict.rfq.hrTitle}</h2>
          </div>
          <p className="text-sm text-[#454955]/80 leading-relaxed">{dict.rfq.hrNote}</p>
          {settings.verifiedHrEmail && (
            <a
              href={`mailto:${settings.verifiedHrEmail}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
              dir="ltr"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{settings.verifiedHrEmail}</span>
            </a>
          )}
        </section>
      </aside>
    </div>
  );
}
