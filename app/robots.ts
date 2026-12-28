import { siteOrigin as baseUrl } from '@/lib/seo';
import type { MetadataRoute } from 'next';
import { catalogRepository } from '@/lib/repository';

// Avoid baking a temporary staging restriction into a production build.
export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await catalogRepository.getSiteSettings();
  const isProduction = settings.siteMode === 'production';

  if (!isProduction) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
