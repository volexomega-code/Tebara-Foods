'use client';

import { useEffect, useState, useMemo, useId, useRef } from 'react';
import { useRouter } from 'next/navigation';
import coordinates from '@/lib/destinations.json';
import { sectors } from '@/lib/sectors';
import type { Locale, ProductItem } from '@/lib/types';

const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f]/g, '')
    .replace(/ة/g, 'ه');
const aliases: Record<string, string[]> = {
  SA: ['KSA', 'السعودية', 'Saudi'],
  AE: ['UAE', 'الامارات'],
  EG: ['EGY'],
  US: ['USA', 'أمريكا'],
  GB: ['UK', 'بريطانيا'],
};
export function countryName(code: string, locale: Locale) {
  return Object.hasOwn(coordinates, code)
    ? new Intl.DisplayNames([locale], { type: 'region' }).of(code) || code
    : '';
}
export function findCountry(value: string) {
  const normalized = norm(value);
  if (!normalized) return '';
  const ar = new Intl.DisplayNames(['ar'], { type: 'region' });
  const en = new Intl.DisplayNames(['en'], { type: 'region' });
  return (
    Object.keys(coordinates).find((code) =>
      [code, ar.of(code)!, en.of(code)!, ...(aliases[code] || [])].some((s) => norm(s) === normalized),
    ) || ''
  );
}
type Props = {
  locale: Locale;
  channel?: string;
  products?: ProductItem[];
  onContinue?: () => void;
  showMap?: boolean;
};
export function Destination({ locale, channel, products, onContinue, showMap = true }: Props) {
  const ar = locale === 'ar';
  const uid = useId();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const [kind, setKind] = useState(channel || '');
  const [product, setProduct] = useState('');
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const key = 'tb.destination.' + (channel || 'map');
  const countries = useMemo(() => {
    const en = new Intl.DisplayNames(['en'], { type: 'region' });
    const arabic = new Intl.DisplayNames(['ar'], { type: 'region' });
    return Object.keys(coordinates)
      .map((code) => {
        const english = en.of(code)!,
          local = arabic.of(code)!;
        return {
          code,
          label: ar ? local : english,
          search: [code, english, local, ...(aliases[code] || [])].map(norm),
        };
      })
      .sort((a, b) => a.label.localeCompare(b.label, locale));
  }, [ar, locale]);
  const matching = countries.filter((c) => c.search.some((s) => s.includes(norm(query))));
  const results = selected
    ? countries.filter((c) => c.code === selected).concat(matching.filter((c) => c.code !== selected))
    : matching;
  function pick(code: string) {
    setSelected(code);
    setQuery(countryName(code, locale));
    setIndex(-1);
    setOpen(false);
    setError('');
  }
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      if (raw) {
        const draft = JSON.parse(raw);
        if (Object.hasOwn(coordinates, draft.country)) pick(draft.country);
        if (!channel && sectors.some((s) => s.channel === draft.kind)) setKind(draft.kind);
        if (products?.some((p) => p.slug === draft.product)) setProduct(draft.product);
      }
    } catch {}
  }, [key, locale, channel, products]);
  useEffect(() => {
    const save = () => {
      try {
        sessionStorage.setItem(key, JSON.stringify({ country: selected, kind, product }));
      } catch {}
    };
    window.addEventListener('tebara-language', save);
    return () => window.removeEventListener('tebara-language', save);
  }, [key, selected, kind, product]);
  function proceed() {
    if (!selected) {
      setError(ar ? 'اختر بلد التسليم من النتائج.' : 'Select a delivery country from the results.');
      input.current?.focus();
      return;
    }
    if (!kind) {
      setError(ar ? 'اختار نوع الطلب المناسب لنشاطك.' : 'Choose a supply channel.');
      return;
    }
    if (selected === 'EG' && kind === 'export_inquiry') {
      setError(
        ar
          ? 'للاستيراد من مصر، اختار بلد الوصول خارج مصر.'
          : 'For imports from Egypt select a destination outside Egypt.',
      );
      return;
    }
    const sp = new URLSearchParams({ country: selected, channel: kind });
    if (product) sp.set('product', product);
    onContinue?.();
    router.push('/' + locale + '/contact?' + sp.toString() + '#rfq-form');
  }
  const coords = coordinates[selected as keyof typeof coordinates];
  const x = coords ? 540 + 3 * coords[1] : 630,
    y = coords ? 265 - 3 * coords[0] : 184;
  const fields = (
    <div className="tb-destination">
      {showMap && (
        <>
          <span className="tb-tag">{ar ? 'استفسارات التوريد' : 'Supply enquiries'}</span>
          <h2 id="supply-title" className="font-editorial">
            {ar ? 'من مصر لحد فين؟' : 'Where should we deliver?'}
          </h2>
          <p>
            {ar
              ? 'اختار بلد التسليم ونوع الطلب. هننقل اختيارك لنموذج التوريد.'
              : 'Choose a destination and supply channel. Both carry over to your enquiry.'}
          </p>
        </>
      )}
      <div className="tb-fields">
        <div
          className="tb-picker"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setOpen(false);
              if (selected) setQuery(countryName(selected, locale));
            }
          }}
        >
          <label htmlFor={uid}>{ar ? 'بلد التسليم' : 'Delivery country'}</label>
          <input
            id={uid}
            ref={input}
            type="search"
            value={query}
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-controls={uid + '-list'}
            aria-expanded={open}
            aria-activedescendant={open && index >= 0 ? uid + '-' + index : undefined}
            placeholder={ar ? 'اسم البلد أو الكود' : 'Name or code'}
            onChange={(e) => {
              const v = e.target.value;
              setQuery(v);
              setSelected(countries.find((c) => c.search.includes(norm(v)))?.code || '');
              setError('');
              setIndex(-1);
              setOpen(true);
            }}
            onFocus={(e) => {
              e.target.select();
              setOpen(true);
            }}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setOpen(false);
                return;
              }
              if (e.key === 'Enter') {
                e.preventDefault();
                const c = results[Math.max(0, index)];
                if (c) pick(c.code);
                return;
              }
              if (!['ArrowUp', 'ArrowDown'].includes(e.key) || !results.length) return;
              e.preventDefault();
              setOpen(true);
              const i = Math.min(results.length - 1, Math.max(0, index + (e.key === 'ArrowUp' ? -1 : 1)));
              setIndex(i);
              document.getElementById(uid + '-' + i)?.scrollIntoView({ block: 'nearest' });
            }}
          />
          <div
            hidden={!open}
            role="listbox"
            id={uid + '-list'}
            className="tb-list"
            aria-label={ar ? 'الدول' : 'Countries'}
          >
            {open &&
              results.map((c, i) => (
                <button
                  type="button"
                  role="option"
                  key={c.code}
                  id={uid + '-' + i}
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(c.code)}
                  aria-selected={index === i || (index === -1 && selected === c.code)}
                >
                  {c.label} · <bdi>{c.code}</bdi>
                </button>
              ))}
            {!results.length && (
              <small>{ar ? 'جرّب اسم تاني أو كود البلد.' : 'Try another spelling or a country code.'}</small>
            )}
          </div>
        </div>
        {!channel && (
          <label>
            {ar ? 'نوع الطلب' : 'Supply channel'}
            <select
              value={kind}
              onChange={(e) => {
                setKind(e.target.value);
                setError('');
              }}
            >
              <option value="">{ar ? 'اختار نشاطك' : 'Choose a channel'}</option>
              {sectors.map((s) => (
                <option key={s.id} value={s.channel}>
                  {s[locale][0]}
                </option>
              ))}
            </select>
          </label>
        )}
        {products && (
          <label>
            {ar ? 'الصنف' : 'Product'}
            <select value={product} onChange={(e) => setProduct(e.target.value)}>
              <option value="">{ar ? 'اختار لاحقًا' : 'Decide later'}</option>
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name[locale]}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="tb-actions">
        <button type="button" className="tb-button" onClick={proceed}>
          {ar ? 'كمّل طلب التوريد' : 'Continue to enquiry'}
        </button>
      </div>
      <small role="status" className={error ? 'tb-error' : ''}>
        {error ||
          (ar
            ? 'فريق المبيعات هيراجع إمكانية التوريد للوجهة المختارة.'
            : 'Sales will check whether delivery is available.')}
      </small>
    </div>
  );
  if (!showMap) return fields;
  return (
    <section className="tb-shop tb-map" aria-labelledby="supply-title" id="supply">
      <div className="tb-pair">
        <figure>
          <div className="supply-world" dir="ltr">
            <svg viewBox="0 0 1080 470" aria-hidden="true">
              {coords && selected !== 'EG' && (
                <g key={selected}>
                  <path
                    d={
                      'M630 184 Q' +
                      (x + 630) / 2 +
                      ' ' +
                      Math.max(8, Math.min(184, y) - Math.max(60, Math.abs(x - 630) * 0.45)) +
                      ' ' +
                      x +
                      ' ' +
                      y
                    }
                    stroke="#36711e"
                    strokeWidth="4"
                    pathLength="1"
                    fill="none"
                  />
                  <circle cx={x} cy={y} r="11" fill="#d88313" />
                </g>
              )}
              <circle cx="630" cy="184" r="20" fill="#72b01d66" />
              <circle cx="630" cy="184" r="10" fill="#153828" />
            </svg>
          </div>
          <figcaption aria-live="polite">
            {selected === 'EG'
              ? ar
                ? 'توريد داخل مصر'
                : 'Domestic supply in Egypt'
              : countryName('EG', locale) +
                (selected ? (ar ? ' ← ' : ' → ') + countryName(selected, locale) : '')}
          </figcaption>
        </figure>
        {fields}
      </div>
    </section>
  );
}
