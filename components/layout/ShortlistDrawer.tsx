'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { useShortlist } from '@/components/providers/AppProviders';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import { getDictionary } from '@/lib/i18n';
import type { Locale, ProductItem } from '@/lib/types';

export function ShortlistDrawer({
  locale,
  products = SEED_PRODUCTS,
}: {
  locale: Locale;
  products?: ProductItem[];
}) {
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const { items, drawerOpen, setDrawerOpen, updateQuantity, removeItem, clearShortlist } =
    useShortlist();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#454955]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={dict.shortlist.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) setDrawerOpen(false);
      }}
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-[#454955]/10 flex items-center justify-between">
          <h2 className="font-editorial text-2xl text-[#454955]">{dict.shortlist.title}</h2>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label={dict.nav.closeMenu}
            className="w-9 h-9 rounded-full hover:bg-[#F3EFF5] flex items-center justify-center text-[#454955]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="font-editorial text-2xl text-[#454955]">{dict.shortlist.emptyTitle}</p>
              <p className="text-sm text-[#454955]/75 leading-relaxed">
                {dict.shortlist.emptyBody}
              </p>
              <Link
                href={`/${locale}/products`}
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm font-medium"
              >
                <span>{dict.shortlist.browseProducts}</span>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#454955]/10 border-t border-b border-[#454955]/10">
              {items.map((item) => {
                const product =
                  products.find((p) => p.id === item.productId) ??
                  SEED_PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant = product.variants.find((v) => v.id === item.variantId);
                return (
                  <li
                    key={`${item.productId}-${item.variantId ?? 'base'}`}
                    className="py-4 flex gap-3.5 items-center"
                  >
                    <div className="relative w-16 h-16 overflow-hidden shrink-0 rounded-[10px] border border-[#454955]/10 bg-white p-1 flex items-center justify-center">
                      {!product.imagePending && product.imageUrl ? (
                        <Image
                          src={product.imageUrl}
                          alt={product.imageAlt[locale]}
                          fill
                          sizes="64px"
                          className="object-contain"
                        />
                      ) : (
                        <span className="text-[11px] font-bold text-[#3F7D20] font-mono">
                          {product.packCode ?? 'PACK'}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#454955] truncate">
                        {product.name[locale]}
                      </p>
                      {variant && (
                        <p className="text-xs text-[#3F7D20] truncate">{variant.label[locale]}</p>
                      )}
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(item.productId, item.variantId, item.quantity - 1)
                          }
                          className="w-7 h-7 rounded-full border border-[#454955]/20 flex items-center justify-center hover:bg-[#F3EFF5]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-semibold tabular-nums min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(item.productId, item.variantId, item.quantity + 1)
                          }
                          className="w-7 h-7 rounded-full border border-[#454955]/20 flex items-center justify-center hover:bg-[#F3EFF5]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.variantId)}
                      aria-label={dict.shortlist.remove}
                      className="p-2 text-[#454955]/60 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="p-6 border-t border-[#454955]/10 bg-[#F3EFF5]/60 space-y-3">
          <p className="text-[11px] text-[#454955]/70 leading-relaxed">
            {dict.shortlist.nonPiiNote}
          </p>
          {items.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearShortlist}
                className="px-4 min-h-[44px] rounded-full border border-[#454955]/20 text-xs font-semibold text-[#454955] hover:bg-white"
              >
                {dict.shortlist.clearAll}
              </button>
              <Link
                href={`/${locale}/contact#rfq-form`}
                onClick={() => setDrawerOpen(false)}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
              >
                <span>{dict.shortlist.proceedToRfq}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
