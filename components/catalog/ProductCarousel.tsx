'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import type { Locale } from '@/lib/types';

export function ProductCarousel({ children, locale, count }: {
  children: ReactNode;
  locale: Locale;
  count: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  const primary = useRef<HTMLDivElement>(null);
  const navigate = useRef<(direction: number) => void>(() => {});
  const paused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [loops, setLoops] = useState(false);
  const trackId = useId();
  const rtl = locale === 'ar';
  const Prev = rtl ? ArrowRight : ArrowLeft;
  const Next = rtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => { paused.current = !playing; }, [playing]);

  useLayoutEffect(() => {
    const el = track.current;
    const group = primary.current;
    if (!el || !group) return;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(group).columnGap);
      setLoops(count > 1 && group.getBoundingClientRect().width - gap > el.clientWidth + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(group);
    return () => observer.disconnect();
  }, [count]);

  useLayoutEffect(() => {
    const el = track.current;
    const group = primary.current;
    if (!el || !group || !loops) return;
    el.querySelectorAll<HTMLElement>('[aria-hidden="true"].cut-lap :is(a,button)').forEach(node => { node.tabIndex = -1; });
    let period = group.getBoundingClientRect().width;
    let position = period;
    const sign = rtl ? -1 : 1;
    const write = () => { el.scrollLeft = sign * position; };
    write();
    let lastWritten = Math.abs(el.scrollLeft);
    let previous = 0;
    let frame = 0;
    let visible = true;
    let touching = false;
    let resumeAt = 0;
    let transition: { from: number; delta: number; start: number } | null = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    viewport.observe(el);
    const resize = new ResizeObserver(() => {
      const next = group.getBoundingClientRect().width;
      if (next > 0 && next !== period) {
        position = position / period * next;
        period = next;
        transition = null;
        write();
        lastWritten = Math.abs(el.scrollLeft);
      }
    });
    resize.observe(group);
    const hold = () => { touching = true; transition = null; };
    const release = () => { if (touching) resumeAt = performance.now() + 900; touching = false; };
    const wheel = () => { transition = null; resumeAt = performance.now() + 900; };
    el.addEventListener('pointerdown', hold);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    el.addEventListener('wheel', wheel, { passive: true });
    navigate.current = direction => {
      transition = { from: position, delta: direction * period / count, start: performance.now() };
    };
    const tick = (now: number) => {
      const elapsed = previous ? Math.min(now - previous, 48) : 0;
      previous = now;
      if (visible && !document.hidden) {
        const actual = Math.abs(el.scrollLeft);
        if (Math.abs(actual - lastWritten) > .55) {
          position = actual;
          resumeAt = now + 650;
        }
        const keyboardFocus = el.matches(':has(:focus-visible)');
        if (transition) {
          const t = reduced.matches ? 1 : Math.min(1, (now - transition.start) / 420);
          position = transition.from + transition.delta * (1 - (1 - t) ** 3);
          if (t === 1) transition = null;
        } else if (!paused.current && !touching && now >= resumeAt &&
                   !keyboardFocus && !document.querySelector('[aria-modal="true"]')) {
          position += elapsed * .034;
        }
        // All three laps have identical geometry. Recenter between frames, including RTL.
        if (!touching && !transition && !keyboardFocus && (position < period * .5 || position >= period * 1.5)) {
          position = period * .5 + ((position - period * .5) % period + period) % period;
        }
        if (Math.abs(position - actual) >= .5) write();
        lastWritten = Math.abs(el.scrollLeft);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      viewport.disconnect();
      el.removeEventListener('pointerdown', hold);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      el.removeEventListener('wheel', wheel);
      navigate.current = () => {};
    };
  }, [count, rtl, loops]);

  return <section aria-label={rtl ? 'تصفّح تقطيعات البطاطس' : 'Browse potato cuts'} className="cut-carousel">
    <div id={trackId} ref={track} className="cut-track" dir={rtl ? 'rtl' : 'ltr'}>
      {loops && <div className="cut-lap" aria-hidden="true">{children}</div>}
      <div ref={primary} className="cut-lap">{children}</div>
      {loops && <div className="cut-lap" aria-hidden="true">{children}</div>}
    </div>
    {loops && <div className="cut-controls">
      <button type="button" aria-controls={trackId} aria-label={rtl ? 'المنتج السابق' : 'Previous product'} onClick={() => navigate.current(-1)}><Prev size={18}/></button>
      <button type="button" aria-controls={trackId} aria-label={playing ? (rtl ? 'إيقاف الحركة' : 'Pause carousel') : (rtl ? 'تشغيل الحركة' : 'Play carousel')} onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
      <button type="button" aria-controls={trackId} aria-label={rtl ? 'المنتج التالي' : 'Next product'} onClick={() => navigate.current(1)}><Next size={18}/></button>
    </div>}
  </section>;
}
