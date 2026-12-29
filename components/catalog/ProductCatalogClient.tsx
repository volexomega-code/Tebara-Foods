'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, X } from 'lucide-react';
import { filterProducts } from '@/lib/domain';
import { getDictionary } from '@/lib/i18n';
import { recipeFor } from '@/lib/recipes';
import { useShortlist } from '@/components/providers/AppProviders';
import type { Locale, ProductItem, SiteMode } from '@/lib/types';
import { Rail } from '@/components/shop/Rail';

export function ProductCatalogClient({
  locale,
  initialProducts,
  siteMode,
  query,
  category,
}: {
  locale: Locale;
  initialProducts: ProductItem[];
  siteMode: SiteMode;
  query: string;
  category: string;
}) {
  const ar = locale === 'ar';
  const { catalog } = getDictionary(locale);
  const { addItem, setDrawerOpen } = useShortlist();
  const [active, setActive] = useState<ProductItem>();
  const dialog = useRef<HTMLDialogElement>(null);
  const products = filterProducts(initialProducts, { query, category, siteMode });
  const url = (cat: string, q: string) => {
    const sp = new URLSearchParams();
    if (cat !== 'all') sp.set('category', cat);
    if (q) sp.set('q', q);
    return sp.toString();
  };
  const current = url(category, query);
  const base = '/' + locale + '/products';
  const detail = (p: ProductItem) =>
    base + '/' + p.slug + (current ? '?from=' + encodeURIComponent(current) : '');
  const recipe = active && recipeFor(active.slug);
  const headline =
    category === 'Wedges'
      ? ar
        ? 'ويدجز كلاسيك ولا متبّلة؟'
        : 'Classic or seasoned wedges?'
      : category === 'Fries'
        ? ar
          ? 'أربع طرق لتقديم أصابع البطاطس.'
          : 'Four ways to serve fries.'
        : ar
          ? 'اختار التقطيعة على مقاس الطبق.'
          : 'Find the cut that fits the plate.';
  const intro =
    category === 'Wedges'
      ? ar
        ? 'جرّب الكلاسيك مع الطحينة، والمتبّلة مع الزبادي بالنعناع.'
        : 'Scoop tahini with a classic wedge or pair seasoned wedges with mint yoghurt.'
      : category === 'Fries'
        ? ar
          ? 'قارن الرفيعة والكلاسيكية والمموّجة والمغلّفة حسب الساندوتش أو الصوص.'
          : 'Compare shoestring, straight, crinkle and coated fries for sandwiches and dips.'
        : ar
          ? 'الرفيعة جوّه البرجر، ولا المموّجة للغموس؟ شوف الفرق وبعدين اتعرّف على الكيس.'
          : 'Inside a burger or dipped in sauce? Compare the shapes, then find the pack.';
  function add(p: ProductItem) {
    dialog.current?.close();
    addItem({ productId: p.id, productSlug: p.slug, variantId: p.variants[0]?.id, quantity: 1 });
    setDrawerOpen(true);
  }
  return (
    <>
      <div className="tb-intro" id="catalogue">
        <span className="tb-tag">{ar ? 'بطاطس مصرية مجمّدة' : 'Egyptian frozen potatoes'}</span>
        <h1 className="font-editorial">{headline}</h1>
        <p>{intro}</p>
        <div className="tb-actions">
          <nav className="tb-tabs" aria-label={ar ? 'تصفية المنتجات' : 'Product filters'}>
            {['all', 'Fries', 'Wedges'].map((cat, i) => {
              const qs = url(cat, query);
              return (
                <Link
                  key={cat}
                  scroll={false}
                  href={base + (qs ? '?' + qs : '')}
                  aria-current={cat === category ? 'page' : undefined}
                >
                  {(ar ? ['الكل', 'أصابع', 'ويدجز'] : ['All', 'Fries', 'Wedges'])[i]}
                </Link>
              );
            })}
          </nav>
          {!!products.length && (
            <a className="tb-link" href="#packs">
              {ar ? 'شوف العبوات ↓' : 'See packs ↓'}
            </a>
          )}
          <Link className="tb-link" href={'/' + locale + '/recipes'}>
            {ar ? 'الوصفات' : 'Recipes'}
          </Link>
        </div>
        <form action={base} className="tb-search">
          {category !== 'all' && <input type="hidden" name="category" value={category} />}
          <input
            key={query}
            name="q"
            type="search"
            defaultValue={query}
            maxLength={80}
            aria-label={ar ? 'ابحث عن صنف' : 'Search the range'}
            placeholder={ar ? 'ابحث عن صنف' : 'Search the range'}
          />
          <button>{ar ? 'بحث' : 'Search'}</button>
          <span data-testid="catalog-results-count" aria-live="polite">
            {products.length} / {initialProducts.length}
          </span>
          {query && (
            <Link href={base} className="tb-link">
              {ar ? 'مسح' : 'Reset'}
            </Link>
          )}
        </form>
      </div>
      {!products.length && (
        <div className="tb-intro">
          <h2>{catalog.emptyTitle}</h2>
          <Link className="tb-link" href={base}>
            {ar ? 'كل المنتجات' : 'All products'}
          </Link>
        </div>
      )}
      {!!products.length &&
        (['cuts', 'packs'] as const).map((id) => {
          const pack = id === 'packs';
          return (
            <Rail
              key={current + id}
              locale={locale}
              id={id}
              title={pack ? (ar ? 'دليلك للعبوات' : 'Find your pack') : ar ? 'شكل التقطيعة' : 'Compare cuts'}
            >
              {products.map((p) => {
                const r = recipeFor(p.slug);
                const src = pack ? p.imageUrl : r?.cut || p.imageUrl;
                return (
                  <article className="tb-card" key={p.slug}>
                    <Link href={detail(p)}>
                      {src && !p.imagePending && (
                        <Image
                          unoptimized
                          src={src}
                          width={512}
                          height={512}
                          alt={pack ? p.imageAlt[locale] : p.name[locale]}
                        />
                      )}
                      <h3 className="font-editorial">{p.name[locale]}</h3>
                    </Link>
                    <p>
                      {pack && r ? (
                        <Link href={'/' + locale + '/recipes/' + r.slug}>{r[locale].title}</Link>
                      ) : (
                        r?.[locale].reason || p.summary[locale]
                      )}
                    </p>
                    <div className="tb-actions">
                      {pack ? (
                        <>
                          <Link
                            className="tb-link"
                            href={'/' + locale + '/contact?product=' + p.slug + '#rfq-form'}
                          >
                            {ar ? 'استفسر عن الصنف' : 'Enquire about this cut'}
                          </Link>
                          <button
                            className="tb-add"
                            aria-label={catalog.addToShortlist + ' ' + p.name[locale]}
                            onClick={() => add(p)}
                          >
                            <Plus size={19} />
                          </button>
                        </>
                      ) : (
                        <button
                          className="tb-link"
                          onClick={() => {
                            setActive(p);
                            dialog.current?.showModal();
                          }}
                        >
                          {ar ? 'شوف الكيس' : 'Match the pack'}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </Rail>
          );
        })}
      <dialog className="tb-modal" ref={dialog} aria-labelledby="pack-name">
        <button
          className="tb-close"
          aria-label={ar ? 'إغلاق' : 'Close'}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {active && (
          <div className="tb-pair">
            {active.imageUrl && (
              <Image
                unoptimized
                src={active.imageUrl}
                width={512}
                height={512}
                alt={active.imageAlt[locale]}
              />
            )}
            <div>
              <span className="tb-tag">{ar ? 'العبوة المطابقة' : 'Matching pack'}</span>
              <h2 className="font-editorial" id="pack-name">
                {active.name[locale]}
              </h2>
              <p>{active.summary[locale]}</p>
              {recipe && (
                <Link className="tb-link" href={'/' + locale + '/recipes/' + recipe.slug}>
                  {recipe[locale].title}
                </Link>
              )}
              <div className="tb-actions">
                <button className="tb-button" onClick={() => add(active)}>
                  {catalog.addToShortlist}
                </button>
                <Link className="tb-link" href={detail(active)}>
                  {ar ? 'تفاصيل المنتج' : 'Product details'}
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
      <div className="tb-intro">
        <h2 className="font-editorial">
          {ar ? 'بتطلب للمطبخ ولا للرف؟' : 'Ordering for a kitchen or a shelf?'}
        </h2>
        <div className="tb-actions">
          <Link className="tb-link" href={'/' + locale + '/work-with-us#horeca'}>
            {ar ? 'احسب احتياج المطبخ' : 'Estimate kitchen volumes'}
          </Link>
          <Link className="tb-link" href={'/' + locale + '/work-with-us#retail'}>
            {ar ? 'خطط لتوريد الفروع' : 'Plan a retail listing'}
          </Link>
        </div>
      </div>
    </>
  );
}
