'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale } from '@/lib/types';

export function ProductCarousel({ children, locale, count }: {
  children: ReactNode;
  locale: Locale;
  count: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [edges, setEdges] = useState({ start: true, end: false });
  const rtl = locale === 'ar';
  const Prev = rtl ? ArrowRight : ArrowLeft;
  const Next = rtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const distance = Math.abs(el.scrollLeft);
      const start = distance <= 2;
      const end = distance >= el.scrollWidth - el.clientWidth - 2;
      setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); el.removeEventListener('scroll', update); };
  }, [count, locale]);

  function move(direction: number) {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    el.scrollBy({ left: direction * step * (rtl ? -1 : 1), behavior: motion });
  }

  return <section aria-label={rtl ? 'تصفّح تقطيعات البطاطس' : 'Browse potato cuts'} className="cut-carousel">
    <div id={trackId} ref={track} className="pack-shelf cut-track" dir={rtl ? 'rtl' : 'ltr'}>
      {children}
    </div>
    {!(edges.start && edges.end) && <div className="cut-controls">
      <button type="button" aria-controls={trackId} aria-label={rtl ? 'المنتج السابق' : 'Previous product'} disabled={edges.start} onClick={() => move(-1)}><Prev aria-hidden="true" size={19} /></button>
      <button type="button" aria-controls={trackId} aria-label={rtl ? 'المنتج التالي' : 'Next product'} disabled={edges.end} onClick={() => move(1)}><Next aria-hidden="true" size={19} /></button>
    </div>}
  </section>;
}
