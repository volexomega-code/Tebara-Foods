'use client';

import React, { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from 'react';
import { sanitizeShortlist } from '@/lib/domain';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import type { ShortlistItem } from '@/lib/types';

const STORAGE_KEY = 'tebara_shortlist_v1';
const SHORTLIST_EVENT = 'tebara-shortlist-change';
const VALID_PRODUCT_IDS = new Set(SEED_PRODUCTS.map((p) => p.id));
const EMPTY_SHORTLIST: ShortlistItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: ShortlistItem[] = EMPTY_SHORTLIST;

interface ShortlistContextValue {
  items: ShortlistItem[];
  totalCount: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: ShortlistItem, mode?: 'increment' | 'ensure') => void;
  updateQuantity: (productId: string, variantId: string | undefined, quantity: number) => void;
  removeItem: (productId: string, variantId: string | undefined) => void;
  clearShortlist: () => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

function readStoredShortlist(): ShortlistItem[] {
  if (typeof window === 'undefined') return EMPTY_SHORTLIST;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_SHORTLIST;
      return cachedParsed;
    }
    cachedParsed = sanitizeShortlist(JSON.parse(raw), VALID_PRODUCT_IDS);
    return cachedParsed;
  } catch {
    return EMPTY_SHORTLIST;
  }
}

function subscribeShortlist(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY) callback();
  };
  const onCustom = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener(SHORTLIST_EVENT, onCustom);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(SHORTLIST_EVENT, onCustom);
  };
}

function getServerShortlistSnapshot(): ShortlistItem[] {
  return EMPTY_SHORTLIST;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeShortlist,
    readStoredShortlist,
    getServerShortlistSnapshot
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const persist = useCallback((next: ShortlistItem[]) => {
    try {
      const serialized = JSON.stringify(next);
      cachedRaw = serialized;
      cachedParsed = next;
      window.localStorage.setItem(STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(SHORTLIST_EVENT));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, []);

  const addItem = useCallback(
    (incoming: ShortlistItem, mode: 'increment' | 'ensure' = 'increment') => {
      const current = readStoredShortlist();
      // The first hydrated render can still have an empty server snapshot.
      // Opening a product link must never increment an existing saved line.
      if (mode === 'ensure' && current.some(item => item.productId === incoming.productId)) return;
      const next = [...current];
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
    [persist]
  );

  const updateQuantity = useCallback(
    (productId: string, variantId: string | undefined, quantity: number) => {
      const safeQty = Math.max(1, Math.min(9999, Math.floor(quantity)));
      const current = readStoredShortlist();
      const next = current.map((i) =>
        i.productId === productId && (i.variantId ?? '') === (variantId ?? '')
          ? { ...i, quantity: safeQty }
          : i
      );
      persist(next);
    },
    [persist]
  );

  const removeItem = useCallback(
    (productId: string, variantId: string | undefined) => {
      const current = readStoredShortlist();
      const next = current.filter(
        (i) => !(i.productId === productId && (i.variantId ?? '') === (variantId ?? ''))
      );
      persist(next);
    },
    [persist]
  );

  const clearShortlist = useCallback(() => {
    persist(EMPTY_SHORTLIST);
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
