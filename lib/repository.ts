import { DEFAULT_SITE_SETTINGS, SEED_PRODUCTS, SEED_RESOURCES } from './seed-data';
import { filterProducts, getPublicVisibleProducts } from './domain';
import type { ProductItem, ResourceArticle, SiteMode, SiteSettings } from './types';

export interface CatalogRepository {
  getSiteSettings(): Promise<SiteSettings>;
  listPublicProducts(options?: {
    query?: string;
    cut?: string;
    channel?: string;
  }): Promise<ProductItem[]>;
  getProductBySlug(slug: string): Promise<ProductItem | null>;
  listResources(): Promise<ResourceArticle[]>;
  getResourceBySlug(slug: string): Promise<ResourceArticle | null>;
}

export function getActiveSiteMode(): SiteMode {
  return process.env.NEXT_PUBLIC_SITE_MODE === 'production' ? 'production' : 'staging';
}

export const catalogRepository: CatalogRepository = {
  async getSiteSettings(): Promise<SiteSettings> {
    return {
      ...DEFAULT_SITE_SETTINGS,
      siteMode: getActiveSiteMode(),
    };
  },

  async listPublicProducts(options = {}): Promise<ProductItem[]> {
    return filterProducts(SEED_PRODUCTS, {
      query: options.query,
      cut: options.cut,
      channel: options.channel,
      siteMode: getActiveSiteMode(),
    });
  },

  async getProductBySlug(slug: string): Promise<ProductItem | null> {
    const visible = getPublicVisibleProducts(SEED_PRODUCTS, getActiveSiteMode());
    return visible.find((p) => p.slug === slug) ?? null;
  },

  async listResources(): Promise<ResourceArticle[]> {
    return SEED_RESOURCES;
  },

  async getResourceBySlug(slug: string): Promise<ResourceArticle | null> {
    return SEED_RESOURCES.find((r) => r.slug === slug) ?? null;
  },
};
