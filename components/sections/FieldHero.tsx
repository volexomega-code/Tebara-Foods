'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { getDictionary } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

const slides = [
  {
    file: 'tebara-factory-sign', focus: '72% 51%',
    ar: 'شعار Tebara Foods على واجهة المصنع بجوار بوابات التحميل',
    en: 'Tebara Foods sign above the factory loading bays',
  },
  {
    file: 'kitchen', focus: '50% 50%',
    ar: 'شيف يقدّم البطاطس المموّجة مع الدجاج المقرمش',
    en: 'A chef plates crinkle cut fries with crispy chicken',
  },
  {
    file: 'farm-aerial-4k', focus: '45% 40%',
    ar: 'مشهد جوي لحقول البطاطس المصرية وقناة الري وقت الشروق',
    en: 'An aerial view of Egyptian potato fields and an irrigation canal at sunrise',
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
];

export function FieldHero({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const copy = getDictionary(locale).home;
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loaded, setLoaded] = useState<number[]>([]);
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [portrait, setPortrait] = useState<boolean | null>(null);
  const [fallback, setFallback] = useState(false);
  const [paused, setPaused] = useState(false);
  const active = visible && inView && playing && !paused;
  const source = '/media/tebara-kitchen-' + (portrait ? 'mobile' : 'desktop');
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => setPlaying(!media.matches);
    const visibility = () => setVisible(!document.hidden);
    const narrow = window.matchMedia('(orientation: portrait)');
    const resize = () => setPortrait(narrow.matches);
    resize();
    narrow.addEventListener('change', resize);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    const section = hero.current!;
    observer.observe(section);
    // Include the optional staging notice without changing the production header.
    const topSpace = () => section.style.setProperty('--top-space',
      (section.getBoundingClientRect().top + window.scrollY) + 'px');
    const resizeObserver = new ResizeObserver(topSpace);
    resizeObserver.observe(document.body);
    topSpace();
    preference();
    visibility();
    media.addEventListener('change', preference);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      narrow.removeEventListener('change', resize);
      media.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  const selectSlide = useCallback((index: number) => {
    if (index === current || !loaded.includes(index)) return;
    setFallback(false);
    setPrevious(current);
    setCurrent(index);
  }, [current, loaded]);

  const moveBy = useCallback((direction: number) => {
    // Keep the current photograph visible until the next one has decoded.
    for (let step = 1; step < slides.length; step++) {
      const target = (current + direction * step + slides.length) % slides.length;
      if (loaded.includes(target)) {
        selectSlide(target);
        return;
      }
    }
  }, [current, loaded, selectSlide]);

  useEffect(() => {
    const film = video.current;
    if (!film || current !== 1 || !active || fallback) return;
    let stopped = false;
    const recover = () => { if (!stopped) setFallback(true); };
    const watchdog = window.setTimeout(recover, 23000);
    film.play().catch(recover);
    return () => {
      stopped = true;
      window.clearTimeout(watchdog);
      film.pause();
    };
  }, [active, current, fallback, source]);

  useEffect(() => {
    if (!active || !loaded.includes(current) || loaded.length < 2 || (current === 1 && !fallback)) return;
    const timer = window.setTimeout(() => moveBy(1), current === 0 ? 4000 : 5000);
    return () => window.clearTimeout(timer);
  }, [active, current, fallback, loaded, moveBy]);

  return (
    <section
      ref={hero}
      className="field-hero"
      aria-label={ar ? 'من الحقل للسفرة' : 'From field to table'}
      data-playing={active}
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
            {index === 1 ? portrait !== null && (
              <>
                <Image src={source + '.webp'} alt={slide[locale]} fill unoptimized
                  className="object-cover" onLoad={() => setLoaded(items => items.includes(1) ? items : [...items, 1])} />
                {playing && !fallback && (current === 1 || previous === 1) && (
                  <video key={source} ref={video} className="kitchen-film" aria-hidden="true"
                    src={source + '.mp4'} muted playsInline preload="metadata" poster={source + '.webp'}
                    onError={() => { if (current === 1) setFallback(true); }}
                    onEnded={() => { if (current === 1) moveBy(1); }} />
                )}
              </>
            ) : slide.file === 'farm-aerial-4k' ? (
              <picture>
                <source media="(max-width: 767px)" srcSet="/images/tebara/farm-aerial-mobile.webp" />
                <source srcSet="/images/tebara/farm-aerial-hd.webp 1920w, /images/tebara/farm-aerial-4k.webp 3840w" sizes="100vw" />
                <Image src="/images/tebara/farm-aerial-4k.webp" alt={slide[locale]} fill unoptimized
                  className="field-shot" loading="eager" fetchPriority="low"
                  onLoad={() => setLoaded(items => items.includes(index) ? items : [...items, index])} />
              </picture>
            ) : <Image
              className="field-shot"
              src={'/images/tebara/' + slide.file + '.webp'}
              alt={slide[locale]}
              fill
              unoptimized
              priority={index === 0}
              loading="eager"
              fetchPriority={index === 0 ? 'high' : 'low'}
              onLoad={() => setLoaded(items => items.includes(index) ? items : [...items, index])}
            />}
          </div>
        ))}
      </div>
      {playing && <button type="button" className="motion-toggle" onClick={() => setPaused(v => !v)}>
        {paused ? (ar ? 'استئناف الحركة' : 'Resume motion') : (ar ? 'إيقاف الحركة' : 'Pause motion')}
      </button>}
      <div className="field-content">
        <h1 className="font-editorial">{ar ? 'من الحقل للسفرة.' : 'From Egyptian fields to your table.'}</h1>
        <p>{ar ? 'بطاطس مصرية مجمّدة، بست تقطيعات لكل طبق بتحبّه.' : 'Six frozen potato cuts for the dishes you love.'}</p>
        <div className="field-links">
          <a href="#on-the-table">{ar ? 'اكتشف الأطباق' : 'Explore the dishes'}</a>
          <Link href={'/' + locale + '/contact#rfq-form'}>{copy.startInquiry}</Link>
        </div>
      </div>
      <div className="field-dots" role="group" aria-label={ar ? 'اختيار المشهد' : 'Choose a scene'}>
        {slides.map((slide, index) => (
          <button
            key={slide.file}
            type="button"
            aria-label={slide[locale]}
            aria-current={index === current ? 'true' : undefined}
            disabled={!loaded.includes(index)}
            onClick={() => selectSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}
