'use client';

import { useRef, useState, useEffect, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale } from '@/lib/types';

export function Rail({
  title,
  id,
  locale,
  children,
}: {
  title: string;
  id: string;
  locale: Locale;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ index: 0, last: 0 });
  const ar = locale === 'ar';
  const Prev = ar ? ArrowRight : ArrowLeft;
  const Next = ar ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const node = ref.current!;
    function measure() {
      const n = node.children.length;
      const visible = Math.min(n, Number(getComputedStyle(node).getPropertyValue('--columns')));
      if (!visible) return;
      node.style.setProperty('--visible', String(visible));
      const last = n - visible;
      const max = node.scrollWidth - node.clientWidth;
      const index = max ? Math.min(last, Math.round((Math.abs(node.scrollLeft) * last) / max)) : 0;
      setPosition((old) => (old.index === index && old.last === last ? old : { index, last }));
    }
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      node.removeEventListener('scroll', measure);
    };
  }, [children]);

  function move(delta: number) {
    const node = ref.current!;
    const { index, last } = position;
    if (!last) return;
    const next = (index + delta + last + 1) % (last + 1);
    node.scrollTo({
      left: ((ar ? -1 : 1) * (node.scrollWidth - node.clientWidth) * next) / last,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <section className="tb-band" id={id} aria-labelledby={id + '-title'}>
      <div className="tb-heading">
        <h2 id={id + '-title'} className="font-editorial">
          {title}
        </h2>
        {position.last > 0 && (
          <div className="tb-actions">
            <small aria-live="polite" dir="ltr">
              {position.index + 1} / {position.last + 1}
            </small>
            <button
              aria-controls={id + '-list'}
              aria-label={ar ? 'السابق' : 'Previous'}
              onClick={() => move(-1)}
            >
              <Prev />
            </button>
            <button aria-controls={id + '-list'} aria-label={ar ? 'التالي' : 'Next'} onClick={() => move(1)}>
              <Next />
            </button>
          </div>
        )}
      </div>
      <div
        ref={ref}
        className="tb-rail"
        id={id + '-list'}
        tabIndex={0}
        role="group"
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          move((e.key === 'ArrowRight' ? 1 : -1) * (ar ? -1 : 1));
        }}
      >
        {children}
      </div>
    </section>
  );
}
