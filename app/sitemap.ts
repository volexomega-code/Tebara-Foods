import type { MetadataRoute } from 'next';
import { catalogRepository } from '@/lib/repository';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.APP_URL || 'https://tebarafoods.example';
  const staticPaths = [
    '',
    '/about',
    '/products',
    '/work-with-us',
    '/quality',
    '/resources',
    '/contact',
    '/privacy',
    '/terms',
  ];

  const [products, resources] = await Promise.all([
    catalogRepository.listPublicProducts(),
    catalogRepository.listResources(),
  ]);

  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const path of staticPaths) {
    for (const locale of ['en', 'ar'] as const) {
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: now,
        alternates: {
          languages: {
            en: `${baseUrl}/en${path}`,
            ar: `${baseUrl}/ar${path}`,
          },
        },
      });
    }
  }

  for (const prod of products) {
    for (const locale of ['en', 'ar'] as const) {
      entries.push({
        url: `${baseUrl}/${locale}/products/${prod.slug}`,
        lastModified: now,
        alternates: {
          languages: {
            en: `${baseUrl}/en/products/${prod.slug}`,
            ar: `${baseUrl}/ar/products/${prod.slug}`,
          },
        },
      });
    }
  }

  for (const article of resources) {
    for (const locale of ['en', 'ar'] as const) {
      entries.push({
        url: `${baseUrl}/${locale}/resources/${article.slug}`,
        lastModified: now,
        alternates: {
          languages: {
            en: `${baseUrl}/en/resources/${article.slug}`,
            ar: `${baseUrl}/ar/resources/${article.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
