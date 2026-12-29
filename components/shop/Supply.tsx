'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { sectors } from '@/lib/sectors';
import { Destination } from './Destination';
import type { Locale, ProductItem } from '@/lib/types';

type Pair = [string, string];
export function Supply({ locale, products }: { locale: Locale; products: ProductItem[] }) {
  const ar = locale === 'ar';
  const [active, setActive] = useState('horeca');
  useEffect(() => {
    function sync() {
      const id = location.hash.slice(1);
      setActive(sectors.some((s) => s.id === id) ? id : 'horeca');
    }
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    const route = (event: MouseEvent) => {
      if (event.metaKey || event.altKey || event.shiftKey || event.ctrlKey || event.button !== 0) return;
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (
        link &&
        link.origin === location.origin &&
        link.pathname === location.pathname &&
        sectors.some((s) => '#' + s.id === link.hash)
      )
        setActive(link.hash.slice(1));
    };
    document.addEventListener('click', route, true);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
      document.removeEventListener('click', route, true);
    };
  }, []);
  return (
    <>
      <div className="tb-switch">
        <nav aria-label={ar ? 'نوع النشاط' : 'Business type'}>
          {sectors.map((s) => (
            <a
              key={s.id}
              href={'#' + s.id}
              aria-current={s.id === active ? 'location' : undefined}
              onClick={() => setActive(s.id)}
            >
              {s[locale][0]}
            </a>
          ))}
        </nav>
        {sectors.map((s) => (
          <span className="tb-anchor" key={s.id} id={s.id} />
        ))}
      </div>
      {sectors.map((s, i) => (
        <section
          key={s.id}
          className="tb-pair tb-channel"
          aria-labelledby={'head-' + s.id}
          hidden={active !== s.id}
        >
          <Image
            className="tb-channel-image"
            unoptimized
            width={s.id === 'distribution' ? 1448 : 1200}
            height={s.id === 'distribution' ? 1086 : 675}
            src={s.img}
            alt={'imageAlt' in s ? s.imageAlt[locale] : s[locale][0]}
          />
          <div>
            <span className="tb-tag">{s[locale][0]}</span>
            <h2 className="font-editorial" id={'head-' + s.id}>
              {s[locale][1]}
            </h2>
            <p>{s[locale][2]}</p>
            <Estimate locale={locale} index={i} products={products} />
          </div>
        </section>
      ))}
    </>
  );
}

function Estimate({ locale, index, products }: { locale: Locale; index: number; products: ProductItem[] }) {
  const s = sectors[index],
    copy = s[locale],
    ar = locale === 'ar';
  const [fields, change] = useState<Pair>(['', '']);
  const [amount, setAmount] = useState('');
  const key = 'tb.plan.' + s.id;
  useEffect(() => {
    try {
      const stored = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (
        stored &&
        Array.isArray(stored.fields) &&
        stored.fields.length === 2 &&
        stored.fields.every((f: unknown) => typeof f === 'string')
      ) {
        change(stored.fields);
        setAmount(String(stored.amount || ''));
      }
    } catch {}
  }, [key]);
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify({ fields, amount }));
    } catch {}
  }, [fields, amount, key]);
  const a = Number(fields[0]),
    b = Number(fields[1]);
  const total =
    index < 2 && a > 0 && b > 0 && Number.isSafeInteger(a * b) && Number.isInteger(a) && Number.isInteger(b)
      ? (a * b) / (index === 0 ? 1000 : 1)
      : 0;
  const volume = index < 2 ? total : Number(amount);
  const valid = volume > 0 && Number.isFinite(volume);
  const handoff = () => {
    const info = fields.map((v, n) => (v.trim() ? copy[n + 3] + ' · ' + v.trim() : '')).filter(Boolean);
    try {
      sessionStorage.setItem(
        'tb.supply',
        JSON.stringify({
          channel: s.channel,
          volume: valid ? String(volume) + ' ' + copy[6] : '',
          notes: info.join('\n'),
          frequency: index === 2 && b > 0 ? fields[1] + (ar ? ' زيارات شهريًا' : ' drops per month') : '',
        }),
      );
    } catch {}
  };
  return (
    <>
      <div className="tb-fields">
        {[0, 1].map((n) => {
          const numeric = index < 2 || (index === 2 && n === 1);
          return (
            <label key={n}>
              {copy[n + 3]}
              <input
                type={numeric ? 'number' : 'text'}
                maxLength={140}
                min={numeric ? 1 : undefined}
                step={numeric ? 1 : undefined}
                value={fields[n]}
                onChange={(e) => change(n ? [fields[0], e.target.value] : [e.target.value, fields[1]])}
              />
            </label>
          );
        })}
        {index > 1 && (
          <label>
            {copy[6]}
            <input
              type="number"
              min="0.001"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
        )}
      </div>
      <output className="tb-estimate" aria-live="polite">
        {valid ? (
          <>
            {new Intl.NumberFormat(locale).format(volume)} {copy[6]}
            {index === 2 && b > 0 && Number.isInteger(b) && (
              <>
                {' '}
                · {new Intl.NumberFormat(locale).format(volume * b)} {ar ? 'كجم شهريًا' : 'kg per month'}
              </>
            )}
          </>
        ) : index < 2 && fields.every(Boolean) ? (
          ar ? (
            'اكتب رقمين صحيحين أكبر من صفر.'
          ) : (
            'Enter two positive whole numbers.'
          )
        ) : null}
      </output>
      <h3 className="font-editorial">{copy[5]}</h3>
      <Destination
        locale={locale}
        products={products}
        channel={s.channel}
        showMap={false}
        onContinue={handoff}
      />
    </>
  );
}
