'use client';

import { recipeFor } from '@/lib/recipes';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Locale, ProductItem } from '@/lib/types';

const meals: Record<string, [number, string, string]> = {
  'shoestring-fries': [1, 'برجر بالجبنة', 'Cheeseburger'],
  'straight-cut-french-fries': [2, 'ساندوتش بانيه', 'Chicken pané sandwich'],
  'classic-potato-wedges': [3, 'فول وطعمية', 'Ful and taameya'],
  'seasoned-potato-wedges': [4, 'بيتزا للمشاركة', 'Pizza to share'],
  'crinkle-cut-fries': [5, 'فرايد تشيكن', 'Fried chicken'],
  'coated-fries-7mm': [6, 'كريب حادق', 'Savoury crêpe'],
};
const rows = [
  { id: 'on-the-table', ar: ['هتقدّم إيه النهارده؟', 'اختار طبقك وشوف أنهي تقطيعة تليق عليه.', 'شوف التقطيعة'],
    en: ['What’s on the menu?', 'Pick a dish to find the fries or wedges that go with it.', 'Find the cut'] },
  { id: 'cuts', ar: ['الفرق في التقطيعة', 'رفيعة للساندوتش، مموّجة للتغميس، ولا ودجز للمشاركة؟', 'شوف العبوة'],
    en: ['Find your cut', 'Thin fries for sandwiches, ridges for dipping or thick wedges to share?', 'See the pack'] },
  { id: 'packs', ar: ['اختار عبوتك', 'راجع تفاصيل الصنف أو اطلب عرض سعر بالكميات اللي محتاجها.', 'اطلب عرض سعر'],
    en: ['Choose your pack', 'Check the product details or request a quote for the quantity you need.', 'Request a quote'] },
];

export function HomeCatalogGrid({ locale, products }: { locale: Locale; products: ProductItem[] }) {
  const ar = locale === 'ar';
  const Forward = ar ? ArrowLeft : ArrowRight;
  const Back = ar ? ArrowRight : ArrowLeft;
  const [starts, setStarts] = useState(['', '', '']);
  const [auto, setAuto] = useState(-1);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{x: number; y: number} | null>(null);
  const pairings = products.filter(p => Object.hasOwn(meals, p.slug));
  const sets = [pairings, pairings, products];

  useEffect(() => {
    const sections = rows.map(row => root.current!.querySelector<HTMLElement>('#' + row.id));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ratios = sections.map(() => 0);
    function choose() {
      const best = Math.max(...ratios);
      setAuto(document.hidden || reduced.matches || best < .4 ? -1 : ratios.indexOf(best));
    }
    const observer = new IntersectionObserver(entries => {
      for (const e of entries) ratios[sections.indexOf(e.target as HTMLElement)] = e.intersectionRatio;
      choose();
    }, { threshold: [0, .2, .4, .5, .6, .7, .8, .9, 1] });
    sections.forEach(el => { if (el) observer.observe(el); });
    reduced.addEventListener('change', choose);
    document.addEventListener('visibilitychange', choose);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', choose);
      reduced.removeEventListener('change', choose);
    };
  }, []);

  function go(row: number, slug: string) {
    setStarts(prev => prev.map((value, i) => i === row ? slug : value));
  }

  function step(row: number, direction: number) {
    const items = sets[row];
    const start = Math.max(0, items.findIndex(p => p.slug === starts[row]));
    go(row, items[(start + direction + items.length) % items.length].slug);
  }

  useEffect(() => {
    if (paused || auto < 0) return;
    const section = document.getElementById(rows[auto].id);
    if (!section) return;
    const timer = window.setInterval(() => {
      const hovering = matchMedia('(hover: hover)').matches && section.matches(':hover');
      if (hovering || section.matches(':focus-within') || document.hidden || touch.current) return;
      if (section.querySelector<HTMLElement>('article:last-child')?.offsetWidth) return;
      const next = section.querySelector<HTMLElement>('article:nth-child(2)')?.dataset.slug;
      if (next) go(auto, next);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [auto, paused]);

  function follow(row: number, slug: string) {
    go(row, slug);
    requestAnimationFrame(() => {
      const section = document.getElementById(rows[row].id);
      section?.querySelector<HTMLElement>('article a')?.focus({ preventScroll: true });
      section?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
  }

  return (
    <div ref={root}>
      {rows.map((row, i) => {
        const items = sets[i];
        if (!items.length) return null;
        const start = Math.max(0, items.findIndex(p => p.slug === starts[i]));
        const [title, intro, action] = row[locale];
        const ordered = [...items.slice(start), ...items.slice(0, start)];
        return (
          <section className="journey selection" key={row.id} id={row.id} aria-labelledby={row.id + '-heading'}>
            <h2 id={row.id + '-heading'} className="font-editorial">{title}</h2>
            <p>{intro}</p>
            <div className="selection-grid" onTouchStart={e => {
              touch.current = {x: e.touches[0].clientX, y: e.touches[0].clientY};
            }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={e => {
              const from = touch.current;
              touch.current = null;
              if (!from) return;
              const dx = e.changedTouches[0].clientX - from.x;
              const dy = e.changedTouches[0].clientY - from.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(i, (ar ? dx : -dx) > 0 ? 1 : -1);
            }}>
              {ordered.map(product => {
                const {slug, name} = product;
                const meal = meals[slug];
                const dish = meal?.[ar ? 1 : 2];
                const label = i === 0 ? dish : name[locale];
                const src = i === 2 ? product.imagePending ? '' : product.imageUrl :
                  `/images/tebara/home/${i === 0 ? 'dish' : 'cut'}-${meal[0]}.webp`;
                const recipe = recipeFor(slug);
                const details = i===0 && recipe ? `/${locale}/recipes/${recipe.slug}` : `/${locale}/products/${slug}`;
                const quote = `/${locale}/contact?product=${slug}#rfq-form`;
                return (
                  <article key={ordered[0].slug + ':' + slug} data-slug={slug}>
                    <a className="selection-media" href={details} aria-label={label} onClick={e => {
                      if (i !== 1 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      follow(i + 1, slug);
                    }}>
                      {src && <Image draggable={false} src={src} alt={i === 2 ? product.imageAlt[locale] : label} width={512} height={512} unoptimized />}
                      <h3 className="font-editorial">{label}</h3>
                    </a>
                    <p>{i === 0 ? name[locale] : i === 1 ? dish : product.summary[locale]}</p>
                    {i === 2 ? <Link prefetch={false} className="quote-link" href={quote}>{action} <Forward /></Link>
                      : <button className="journey-link" onClick={() => follow(i + 1, slug)}>{action} <Forward /></button>}
                  </article>
                );
              })}
            </div>
            <div className="selection-tools">
              <div>
                <button aria-label={ar ? 'السابق' : 'Previous'} onClick={() => step(i, -1)}><Back /></button>
                <button aria-label={ar ? 'التالي' : 'Next'} onClick={() => step(i, 1)}><Forward /></button>
                <output aria-live="off" dir="ltr">{start + 1} / {items.length}</output>
                <button className="motion-toggle" onClick={() => setPaused(v => !v)}>
                  {paused ? (ar ? 'استئناف الحركة' : 'Resume motion') : (ar ? 'إيقاف الحركة' : 'Pause motion')}
                </button>
              </div>
              <Link href={i===0 ? '/'+locale+'/recipes' : '/'+locale+'/products#'+row.id}>{i===0 ? (ar?'كل الوصفات':'All recipes') : ar ? 'كل المنتجات' : 'All products'} <Forward /></Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}
