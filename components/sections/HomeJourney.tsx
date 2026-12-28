'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import coordinates from '@/lib/destinations.json';
import type { Locale } from '@/lib/types';

const story = [
  { file: 'h03', ar: ['من الحقل', 'أول خطوة إننا نختار البطاطس اللي تناسب كل تقطيعة.'],
    en: ['In the field', 'We start by choosing the right potato for each cut.'] },
  { file: 'h07', ar: ['في المصنع', 'بعد التقطيع، بنجمّد كل قطعة لوحدها علشان تاخد الكمية اللي محتاجها.'],
    en: ['At the factory', 'We freeze each piece separately so you can pour out just what you need.'] },
  { file: 'h05', ar: ['على السفرة', 'أول رغيف سخن، وطبق ودجز بيتنقّل من إيد لإيد على سفرة الفطار.'],
    en: ['At the table', 'The first loaf of warm bread arrives and a plate of wedges makes its way around the table.'] },
];

export function BrandStory({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const ar = locale === 'ar';
  const Arrow = ar ? ArrowLeft : ArrowRight;
  return (
    <section className="journey" aria-labelledby="our-story">
      <h2 className="font-editorial" id="our-story">{ar ? 'حكاية Tebara Foods' : 'Our Brand Story'}</h2>
      <p>{ar ? 'قبل ما الودجز توصل لسفرة الفطار، وقبل ما أصابع البطاطس تتحط جنب البرجر، حكايتنا بتبدأ في أرض مصر.'
        : 'Before the wedges reach the breakfast table or the fries land beside a burger, our story starts in Egypt’s fields.'}</p>
      <div className="story-panels">
        {story.map((panel, i) => (
          <button key={panel.file} type="button" aria-expanded={active === i}
            onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <Image src={`/images/tebara/${panel.file}-wide.webp`} alt="" fill unoptimized />
            <span className="font-editorial">{panel[locale][0]}</span>
            <small aria-hidden={i !== active}>{panel[locale][1]}</small>
          </button>
        ))}
      </div>
      <div className="story-links">
        <Link className="journey-link" href={`/${locale}/about`}>{ar ? 'اعرف حكايتنا' : 'Read our story'} <Arrow /></Link>
        <Link className="journey-link" href={`/${locale}/quality`}>{ar ? 'الجودة والتجميد السريع' : 'Quality and freezing'} <Arrow /></Link>
      </div>
    </section>
  );
}

// Country centres from world-countries 5.1.0 (ODbL). Use the same projection as world.svg.
export function SupplyMap({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const names = new Intl.DisplayNames([locale], { type: 'region' });
  const options = Object.entries(coordinates).map(([code, [lat, lon]]) => ({
    code, label: names.of(code) ?? code, x: 540 + 3 * lon, y: 265 - 3 * lat,
  })).sort((a, b) => a.label.localeCompare(b.label, locale));
  const [query, setQuery] = useState('');
  const selected = options.find(o => o.label.toLowerCase() === query.trim().toLowerCase());
  const target = selected && selected.code !== 'EG' ? selected : null;
  const channel = target ? 'export_inquiry' : 'horeca_supply';
  return (
    <section className="journey" aria-labelledby="supply-title">
      <h2 className="font-editorial" id="supply-title">{ar ? 'من مصر، لحد فين؟' : 'Where should we deliver?'}</h2>
      <p>{ar ? 'اختار بلدك واسأل فريق المبيعات عن الأصناف والكميات المتاحة للتوريد.' :
        'Choose a destination to ask our sales team about available cuts and quantities.'}</p>
      <div className="supply-world" dir="ltr">
        <svg viewBox="0 0 1080 470" aria-hidden="true">
          {target && <g key={target.code}>
            <path d={`M630 184 Q${(target.x + 630) / 2} ${Math.max(0, Math.min(184, target.y) - Math.max(60, Math.abs(target.x - 630) * .45))} ${target.x} ${target.y}`}
              stroke="#3f7d20" strokeWidth="3" fill="none" pathLength="1" />
            <circle cx={target.x} cy={target.y} r="8" fill="#3f7d20" />
          </g>}
          <circle cx="630" cy="184" r="17" fill="#72b01d66" />
          <circle cx="630" cy="184" r="8" fill="#204d26" />
        </svg>
      </div>
      <div className="destination">
        <label htmlFor="country">{ar ? 'من مصر إلى' : 'From Egypt to'}</label>
        <input id="country" list="markets" autoComplete="off" type="search" value={query}
          placeholder={ar ? 'اختار بلد التوريد' : 'Choose a country'} onChange={e => setQuery(e.target.value)} />
        <datalist id="markets">{options.map(o => <option key={o.code} value={o.label} />)}</datalist>
        {selected ? <Link className="quote-link" href={`/${locale}/contact?country=${selected.code}&channel=${channel}#rfq-form`}>
          {ar ? 'استفسر عن التوريد' : 'Ask about supply'}
        </Link> : <button className="quote-link" disabled>{ar ? 'استفسر عن التوريد' : 'Ask about supply'}</button>}
      </div>
      <small aria-live="polite">{query && !selected ? (ar ? 'اختار اسم البلد من القائمة.' : 'Select a country from the list.') :
        (ar ? 'اختيار البلد للاستفسار فقط. فريق المبيعات هيأكد إمكانية التوريد.' : 'Destination requests are subject to confirmation by our sales team.')}</small>
    </section>
  );
}
