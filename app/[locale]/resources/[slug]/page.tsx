import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SceneSlot } from '@/components/brand/SceneSlot';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const article = await catalogRepository.getResourceBySlug(slug);
  if (!article) return { title: locale === 'ar' ? 'المقال غير موجود' : 'Guide not found' };

  return {
    title: article.title[locale],
    description: article.excerpt[locale],
    alternates: {
      canonical: `/${locale}/resources/${article.slug}`,
      languages: {
        en: `/en/resources/${article.slug}`,
        ar: `/ar/resources/${article.slug}`,
      },
    },
    openGraph: {
      title: article.title[locale],
      description: article.excerpt[locale],
      type: 'article',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [
        {
          url: `/images/tebara/${article.sceneCode.toLowerCase()}-wide.webp`,
          width: 1920,
          height: 1080,
          alt: article.title[locale],
        },
      ],
    },
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const [article, allResources, settings] = await Promise.all([
    catalogRepository.getResourceBySlug(slug),
    catalogRepository.listResources(),
    catalogRepository.getSiteSettings(),
  ]);
  if (!article) notFound();

  const otherArticle = allResources.find((r) => r.slug !== article.slug) ?? null;
  const baseUrl = process.env.APP_URL || 'https://tebarafoods.com';

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title[locale],
    description: article.excerpt[locale],
    datePublished: article.publishedDate,
    publisher: { '@type': 'Organization', name: 'Tebara Foods' },
    mainEntityOfPage: `${baseUrl}/${locale}/resources/${article.slug}`,
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: dict.nav.home, item: `${baseUrl}/${locale}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: dict.nav.resources,
        item: `${baseUrl}/${locale}/resources`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title[locale],
        item: `${baseUrl}/${locale}/resources/${article.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#F3EFF5] min-h-[70vh] py-14 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href={`/${locale}/resources`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
        >
          <BackArrow className="w-4 h-4 stroke-[1.75]" />
          <span>{isRtl ? 'العودة إلى الأدلة' : 'Back to guides'}</span>
        </Link>

        <article className="bg-white border border-[#454955]/12 rounded-[10px] p-6 sm:p-10 space-y-8">
          <div className="space-y-4">
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] text-[#454955] leading-tight">
              {article.title[locale]}
            </h1>
            <p className="text-base sm:text-lg text-[#454955]/85 leading-relaxed border-s-4 border-[#3F7D20] ps-4">
              {article.excerpt[locale]}
            </p>
          </div>

          <SceneSlot code={article.sceneCode} locale={locale} siteMode={settings.siteMode} priority />

          <ol className="space-y-6">
            {article.steps.map((step, idx) => (
              <li
                key={step.title.en}
                className="border-t border-[#454955]/12 pt-5 grid grid-cols-1 sm:grid-cols-12 gap-3"
              >
                <span className="sm:col-span-1 text-sm font-bold text-[#3F7D20] tabular-nums">
                  {idx + 1}.
                </span>
                <div className="sm:col-span-11 space-y-1.5">
                  <h2 className="font-editorial text-xl sm:text-2xl text-[#454955]">
                    {step.title[locale]}
                  </h2>
                  <p className="text-sm sm:text-base text-[#454955]/85 leading-relaxed">
                    {step.body[locale]}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="pt-6 border-t border-[#454955]/12 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${locale}${article.ctaHref}`}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
            >
              <span>{article.ctaLabel[locale]}</span>
              <ForwardArrow className="w-4 h-4 stroke-[2]" />
            </Link>

            {otherArticle && (
              <Link
                href={`/${locale}/resources/${otherArticle.slug}`}
                className="text-sm font-semibold text-[#3F7D20] hover:underline"
              >
                {otherArticle.title[locale]}
              </Link>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
