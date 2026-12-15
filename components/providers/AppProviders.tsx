'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { sanitizeShortlist } from '@/lib/domain';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import type { ShortlistItem } from '@/lib/types';

const STORAGE_KEY = 'tebara_shortlist_v1';
const VALID_PRODUCT_IDS = new Set(SEED_PRODUCTS.map((p) => p.id));

interface ShortlistContextValue {
  items: ShortlistItem[];
  totalCount: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: ShortlistItem) => void;
  updateQuantity: (productId: string, variantId: string | undefined, quantity: number) => void;
  removeItem: (productId: string, variantId: string | undefined) => void;
  clearShortlist: () => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

function readStoredShortlist(): ShortlistItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return sanitizeShortlist(JSON.parse(raw), VALID_PRODUCT_IDS);
  } catch {
    return [];
  }
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ShortlistItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setItems(readStoredShortlist());
    }, 0);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setItems(readStoredShortlist());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const persist = useCallback((next: ShortlistItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, []);

  const addItem = useCallback(
    (incoming: ShortlistItem) => {
      const next = [...items];
      const idx = next.findIndex(
        (i) => i.productId === incoming.productId && (i.variantId ?? '') === (incoming.variantId ?? '')
      );
      if (idx >= 0) {
        next[idx] = {
          ...next[idx],
          quantity: Math.min(9999, next[idx].quantity + Math.max(1, incoming.quantity)),
        };
      } else {
        next.push({ ...incoming, quantity: Math.max(1, incoming.quantity) });
      }
      persist(next);
    },
    [items, persist]
  );

  const updateQuantity = useCallback(
    (productId: string, variantId: string | undefined, quantity: number) => {
      const safeQty = Math.max(1, Math.min(9999, Math.floor(quantity)));
      const next = items.map((i) =>
        i.productId === productId && (i.variantId ?? '') === (variantId ?? '')
          ? { ...i, quantity: safeQty }
          : i
      );
      persist(next);
    },
    [items, persist]
  );

  const removeItem = useCallback(
    (productId: string, variantId: string | undefined) => {
      const next = items.filter(
        (i) => !(i.productId === productId && (i.variantId ?? '') === (variantId ?? ''))
      );
      persist(next);
    },
    [items, persist]
  );

  const clearShortlist = useCallback(() => {
    persist([]);
  }, [persist]);

  const totalCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const value = useMemo<ShortlistContextValue>(
    () => ({
      items,
      totalCount,
      drawerOpen,
      setDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearShortlist,
    }),
    [items, totalCount, drawerOpen, addItem, updateQuantity, removeItem, clearShortlist]
  );

  return <ShortlistContext.Provider value={value}>{children}</ShortlistContext.Provider>;
}

export function useShortlist(): ShortlistContextValue {
  const ctx = useContext(ShortlistContext);
  if (!ctx) throw new Error('useShortlist must be used inside AppProviders');
  return ctx;
}
