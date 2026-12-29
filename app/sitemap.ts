import { pageLanguages, siteOrigin as baseUrl } from '@/lib/seo';
import { recipes } from '@/lib/recipes';
import type { MetadataRoute } from 'next';
import { catalogRepository } from '@/lib/repository';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    '',
    '/about',
    '/products',
    '/recipes',
    ...recipes.map(r=>'/recipes/'+r.slug),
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

  for (const path of staticPaths) {
    for (const locale of ['en', 'ar'] as const) {
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        alternates: { languages: pageLanguages(path) },
      });
    }
  }

  for (const prod of products) {
    for (const locale of ['en', 'ar'] as const) {
      entries.push({
        url: `${baseUrl}/${locale}/products/${prod.slug}`,
        lastModified: prod.updatedAt,
        alternates: { languages: pageLanguages(`/products/${prod.slug}`) },
      });
    }
  }

  for (const article of resources) {
    for (const locale of ['en', 'ar'] as const) {
      entries.push({
        url: `${baseUrl}/${locale}/resources/${article.slug}`,
        lastModified: article.publishedDate,
        alternates: { languages: pageLanguages(`/resources/${article.slug}`) },
      });
    }
  }

  return entries;
}
