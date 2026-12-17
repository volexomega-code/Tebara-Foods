import { unstable_cache } from 'next/cache';
import { DEFAULT_SITE_SETTINGS, SEED_PRODUCTS, SEED_RESOURCES } from './seed-data';
import { filterProducts, getPublicVisibleProducts, type ProductFilterOptions } from './domain';
import { getDocument, queryPublishedProducts } from './firestore-rest';
import type { ProductItem, ResourceArticle, SiteMode, SiteSettings } from './types';

export interface CatalogRepository {
  getSiteSettings(): Promise<SiteSettings>;
  listPublicProducts(options?: Omit<ProductFilterOptions, 'siteMode'>): Promise<ProductItem[]>;
  getProductBySlug(slug: string): Promise<ProductItem | null>;
  listResources(): Promise<ResourceArticle[]>;
  getResourceBySlug(slug: string): Promise<ResourceArticle | null>;
}

export function getActiveSiteMode(): SiteMode {
  return process.env.NEXT_PUBLIC_SITE_MODE === 'production' ? 'production' : 'staging';
}

function normalizeRemoteProduct(
  raw: Record<string, unknown> & { id: string }
): ProductItem | null {
  const seedMatch = SEED_PRODUCTS.find((p) => p.id === raw.id || p.slug === raw.slug);
  if (!seedMatch && (!raw.slug || !raw.name)) return null;

  const merged = {
    ...(seedMatch ?? {}),
    ...(raw as unknown as Partial<ProductItem>),
    id: raw.id,
    primaryCategory: 'Frozen Potatoes' as const,
    updatedAt:
      typeof raw.updatedAt === 'string'
        ? raw.updatedAt
        : seedMatch?.updatedAt ?? '2026-01-01T00:00:00.000Z',
  };

  return merged as ProductItem;
}

const getCachedSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    try {
      const remote = await getDocument<Partial<SiteSettings>>('siteSettings/main');
      if (remote) {
        return {
          ...DEFAULT_SITE_SETTINGS,
          ...remote,
          siteMode: remote.siteMode === 'production' ? 'production' : 'staging',
          updatedAt:
            typeof remote.updatedAt === 'string'
              ? remote.updatedAt
              : DEFAULT_SITE_SETTINGS.updatedAt,
        };
      }
    } catch {
      // Fallback safely to default settings when Firestore document is absent or offline
    }
    return {
      ...DEFAULT_SITE_SETTINGS,
      siteMode: getActiveSiteMode(),
    };
  },
  ['tebara-site-settings'],
  { tags: ['settings'], revalidate: 120 }
);

const getCachedProducts = unstable_cache(
  async (): Promise<ProductItem[]> => {
    try {
      const rows = await queryPublishedProducts();
      if (rows.length > 0) {
        const mergedById = new Map<string, ProductItem>(
          SEED_PRODUCTS.map((item) => [item.id, item])
        );
        for (const row of rows) {
          const normalized = normalizeRemoteProduct(row);
          if (normalized) {
            mergedById.set(normalized.id, normalized);
          }
        }
        return Array.from(mergedById.values());
      }
    } catch {
      // Fallback cleanly to deterministic 24-product seed catalog when Firestore is absent or offline
    }
    return SEED_PRODUCTS;
  },
  ['tebara-published-products'],
  { tags: ['catalog'], revalidate: 120 }
);

export const catalogRepository: CatalogRepository = {
  async getSiteSettings(): Promise<SiteSettings> {
    return getCachedSettings();
  },

  async listPublicProducts(
    options: Omit<ProductFilterOptions, 'siteMode'> = {}
  ): Promise<ProductItem[]> {
    const [products, settings] = await Promise.all([getCachedProducts(), getCachedSettings()]);
    return filterProducts(products, {
      ...options,
      siteMode: settings.siteMode,
    });
  },

  async getProductBySlug(slug: string): Promise<ProductItem | null> {
    const [products, settings] = await Promise.all([getCachedProducts(), getCachedSettings()]);
    const visible = getPublicVisibleProducts(products, settings.siteMode);
    return visible.find((p) => p.slug === slug) ?? null;
  },

  async listResources(): Promise<ResourceArticle[]> {
    return SEED_RESOURCES;
  },

  async getResourceBySlug(slug: string): Promise<ResourceArticle | null> {
    return SEED_RESOURCES.find((r) => r.slug === slug) ?? null;
  },
};
