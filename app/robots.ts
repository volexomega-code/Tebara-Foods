import type { MetadataRoute } from 'next';
import { catalogRepository } from '@/lib/repository';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const baseUrl = process.env.APP_URL || 'https://tebarafoods.example';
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
