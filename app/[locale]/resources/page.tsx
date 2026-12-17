import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.resources,
    description: dict.home.resourcesTitle,
  };
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const resources = await catalogRepository.listResources();

  return (
    <div className="bg-[#F3EFF5] min-h-[70vh] py-14 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F7D20]">
            <BookOpen className="w-4 h-4 stroke-[1.75] text-[#72B01D]" />
            <span>{dict.home.resourcesEyebrow}</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#454955]">
            {dict.home.resourcesTitle}
          </h1>
          <p className="text-base text-[#454955]/80 leading-relaxed">
            {isRtl
              ? 'إرشادات عملية لطلبات المواصفات التجارية، وتداول سلسلة التبريد، وتحضير منتجات البطاطس المجمدة.'
              : 'Practical commercial guidance covering RFQ specifications, cold-chain handling, and frozen potato kitchen preparation.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#454955]/15 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#454955]/15 bg-white">
          {resources.map((article) => (
            <article
              key={article.slug}
              className="p-8 lg:p-10 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#454955]/65">
                  <span className="font-semibold text-[#3F7D20] uppercase">{article.category}</span>
                  <span>{article.publishedDate}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#454955]">
                  {article.title[locale]}
                </h2>
                <p className="text-sm text-[#454955]/80 leading-relaxed">
                  {article.excerpt[locale]}
                </p>
              </div>
              <Link
                href={`/${locale}/resources/${article.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
              >
                <span>{dict.home.readArticle}</span>
                <ArrowIcon className="w-4 h-4 stroke-[2]" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
