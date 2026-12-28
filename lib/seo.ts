import type { Metadata } from 'next';
import type { Locale } from './types';

export const siteOrigin = new URL(process.env.APP_URL || 'https://tebarafoods.com').origin;

export function pageLanguages(path: string) {
  const en = siteOrigin + '/en' + path;
  return { en, ar: siteOrigin + '/ar' + path, 'x-default': en };
}

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  image = '/images/tebara/tebara-factory-sign.webp',
  alt = title,
): Metadata {
  const languages = pageLanguages(path);
  const canonical = languages[locale];
  const fullTitle = path ? title + ' | Tebara Foods' : title;
  const images = [{ url: image, alt }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: path.startsWith('/resources/') ? 'article' : 'website',
      title: fullTitle,
      description,
      url: canonical,
      siteName: 'Tebara Foods',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}

export function jsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
