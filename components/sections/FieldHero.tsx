'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

const slides = [
  {
    file: 'tebara-factory-sign', focus: '72% 51%',
    ar: 'شعار Tebara Foods على واجهة المصنع بجوار بوابات التحميل',
    en: 'Tebara Foods sign above the factory loading bays',
  },
  {
    file: 'fields-at-sunset', focus: '65% 50%',
    ar: 'ري الحقول بجوار المصنع وقت الغروب',
    en: 'Sprinklers watering the fields beside the factory at sunset',
  },
  {
    file: 'fries-production-line', focus: '61% 59%',
    ar: 'عاملان يتابعان أصابع البطاطس على خط الإنتاج',
    en: 'Two operators checking fries on the production line',
  },
  {
    file: 'golden-fry-basket', focus: '71% 57%',
    ar: 'أصابع بطاطس ذهبية تتساقط من سلة القلي',
    en: 'Golden fries spilling from a fryer basket',
  },
  {
    file: 'w01-wide', focus: '68% 56%',
    ar: 'بطاطس رفيعة بجوار البرجر وعبوة Tebara Foods',
    en: 'Shoestring fries served with a burger beside the Tebara Foods pack',
  },
];

export function FieldHero({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const copy = getDictionary(locale).home;
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loaded, setLoaded] = useState<number[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const Prev = ar ? ChevronRight : ChevronLeft;
  const Next = ar ? ChevronLeft : ChevronRight;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => setPlaying(!media.matches);
    const visibility = () => setVisible(!document.hidden);
    preference();
    visibility();
    media.addEventListener('change', preference);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  const moveBy = useCallback((direction: number) => {
    // Keep the current photograph visible until the next one has decoded.
    for (let step = 1; step < slides.length; step++) {
      const target = (current + direction * step + slides.length) % slides.length;
      if (loaded.includes(target)) {
        setPrevious(current);
        setCurrent(target);
        return;
      }
    }
  }, [current, loaded]);

  useEffect(() => {
    if (!playing || !visible || loaded.length < 2) return;
    const timer = window.setTimeout(() => moveBy(1), 7000);
    return () => window.clearTimeout(timer);
  }, [moveBy, playing, visible, loaded.length]);

  return (
    <section
      className="field-hero"
      aria-label={ar ? 'من الحقل للسفرة' : 'From field to table'}
      data-playing={playing && visible}
      onFocusCapture={e => { if (e.target.matches(':focus-visible')) setPlaying(false); }}
      onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={e => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
          moveBy((ar ? dx : -dx) > 0 ? 1 : -1);
        }
      }}
    >
      <div className="field-visual">
        {slides.map((slide, index) => (
          <div
            key={slide.file}
            className="field-frame"
            data-active={index === current}
            data-previous={index === previous}
            aria-hidden={index !== current}
            style={{ '--focus': slide.focus } as CSSProperties}
          >
            <Image
              className="field-shot"
              src={'/images/tebara/' + slide.file + '.webp'}
              alt={slide[locale]}
              fill
              unoptimized
              priority={index === 0}
              loading="eager"
              fetchPriority={index === 0 ? 'high' : 'low'}
              onLoad={() => setLoaded(items => items.includes(index) ? items : [...items, index])}
            />
          </div>
        ))}
      </div>
      <div className="field-content">
        <h1 className="font-editorial">{copy.heroHeadline}</h1>
        <p>{copy.heroSubtitle}</p>
        <div className="field-links">
          <a href="#cuts">{copy.exploreProducts}</a>
          <Link href={'/' + locale + '/contact#rfq-form'}>{copy.startInquiry}</Link>
        </div>
      </div>
      <div className="field-controls">
        <button aria-label={ar ? 'المشهد السابق' : 'Previous scene'} onClick={() => moveBy(-1)}><Prev /></button>
        <span dir="ltr">{String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        <button aria-label={ar ? 'المشهد التالي' : 'Next scene'} onClick={() => moveBy(1)}><Next /></button>
        <button
          aria-label={playing ? (ar ? 'إيقاف العرض' : 'Pause slideshow') : (ar ? 'تشغيل العرض' : 'Play slideshow')}
          onClick={() => setPlaying(value => !value)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
      </div>
    </section>
  );
}
