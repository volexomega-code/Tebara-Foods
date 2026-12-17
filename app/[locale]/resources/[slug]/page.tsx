import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
  if (!article) return { title: locale === 'ar' ? 'المقال غير موجود' : 'Resource Not Found' };
  return {
    title: article.title[locale],
    description: article.excerpt[locale],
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
  const article = await catalogRepository.getResourceBySlug(slug);
  if (!article) notFound();

  return (
    <div className="bg-[#F3EFF5] min-h-[70vh] py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href={`/${locale}/resources`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F7D20] hover:underline"
        >
          <BackArrow className="w-4 h-4 stroke-[1.75]" />
          <span>{isRtl ? 'العودة إلى المصادر' : 'Back to resources'}</span>
        </Link>

        <article className="bg-white p-8 sm:p-12 border-t border-b border-[#454955]/15 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#454955]/65">
            <span className="font-semibold text-[#3F7D20] uppercase">{article.category}</span>
            <span>{article.publishedDate}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#454955] leading-tight">
            {article.title[locale]}
          </h1>
          <p className="text-base text-[#454955]/85 font-medium leading-relaxed border-s-2 border-[#72B01D] ps-4">
            {article.excerpt[locale]}
          </p>
          <div className="space-y-4 text-sm sm:text-base text-[#454955]/85 leading-relaxed">
            {article.body[locale].map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-[#454955]/12 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#454955]/70">
              {isRtl
                ? 'هل تحتاج إلى بطاقة مواصفات معتمدة لمنتج محدد؟'
                : 'Need an official specification sheet for a specific SKU?'}
            </span>
            <Link
              href={`/${locale}/contact#rfq-form`}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
            >
              <span>{dict.nav.startInquiry}</span>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
