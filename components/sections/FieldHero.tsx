'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

const slides = [
  { file: 'golden-fries', ar: 'طبق بطاطس ذهبية مع صلصات التغميس', en: 'Golden fries with dipping sauces' },
  { file: 'factory-aerial', ar: 'المصنع وسط الحقول من الجو', en: 'The factory seen from above the fields' },
  { file: 'a01-wide', ar: 'جرار وصندوق بطاطس في الحقل', en: 'A tractor and a crate of potatoes in the field' },
  { file: 'w01-wide', ar: 'بطاطس رفيعة بجوار البرجر وعبوة تيبارا', en: 'Shoestring fries served with a burger beside the Tebara pack' },
  { file: 'h05-wide', ar: 'طبق ودجز يدور على سفرة الفطار', en: 'A dish of wedges passed across the breakfast table' },
];

export function FieldHero({locale}: {locale: Locale}) {
  const ar = locale === 'ar';
  const copy = getDictionary(locale).home;
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const touch = useRef<{x:number; y:number} | null>(null);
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
  useEffect(() => {
    if (!playing || !visible) return;
    const id = window.setInterval(() => setCurrent(i => (i + 1) % slides.length), 6500);
    return () => window.clearInterval(id);
  }, [current, playing, visible]);
  function select(index: number) {
    setCurrent((index + slides.length) % slides.length);
  }
  const Prev = ar ? ChevronRight : ChevronLeft;
  const Next = ar ? ChevronLeft : ChevronRight;
  return <section className="field-hero" aria-label={ar ? 'من الحقل للسفرة' : 'From field to table'}
    data-playing={playing && visible}
    onFocusCapture={e => { if (e.target.matches(':focus-visible')) setPlaying(false); }}
    onTouchStart={e => {touch.current = {x:e.touches[0].clientX, y:e.touches[0].clientY};}}
    onTouchEnd={e => {
      const start = touch.current;
      touch.current = null;
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.x;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.y)) select(current + ((ar ? dx : -dx) > 0 ? 1 : -1));
    }}>
    <div className="field-visual">
      {slides.map((s,i) => <div key={s.file} className="field-frame" data-active={i === current} aria-hidden={i !== current}>
        <Image className="field-ambient" src={'/images/tebara/'+s.file+'.webp'} fill sizes="(max-width: 800px) 100vw, 62vw" alt="" aria-hidden="true"/>
        <Image className="field-shot" src={'/images/tebara/'+s.file+'.webp'} fill sizes="(max-width: 800px) 100vw, 62vw" priority={i===0} alt={s[locale]}/>
      </div>)}
    </div>
    <div className="field-content">
      <h1 className="font-editorial">{copy.heroHeadline}</h1>
      <p>{copy.heroSubtitle}</p>
      <div className="field-links"><a href="#cuts">{copy.exploreProducts}</a><Link href={'/'+locale+'/contact#rfq-form'}>{copy.startInquiry}</Link></div>
      <div className="field-controls">
        <button aria-label={ar?'المشهد السابق':'Previous scene'} onClick={()=>select(current-1)}><Prev/></button>
        <span dir="ltr">{String(current+1).padStart(2,'0')} / 05</span>
        <button aria-label={ar?'المشهد التالي':'Next scene'} onClick={()=>select(current+1)}><Next/></button>
        <button aria-label={playing ? (ar?'إيقاف العرض':'Pause slideshow') : (ar?'تشغيل العرض':'Play slideshow')} onClick={()=>setPlaying(!playing)}>{playing?<Pause/>:<Play/>}</button>
      </div>
    </div>
  </section>;
}
