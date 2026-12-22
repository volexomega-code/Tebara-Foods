import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const title = locale === 'ar' ? 'شروط استخدام الموقع' : 'Website Terms';
  const description =
    locale === 'ar'
      ? 'راجع شروط استخدام الكتالوج وإرسال استفسارات التوريد.'
      : 'Review the terms for using the catalogue and submitting supply enquiries.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/terms`,
      languages: { en: '/en/terms', ar: '/ar/terms' },
    },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const isRtl = rawLocale === 'ar';

  return (
    <div className="bg-[#F3EFF5] py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-[10px] border border-[#454955]/12 p-8 sm:p-12 space-y-6">
          <div className="bg-[#F3EFF5] rounded-[10px] border-s-4 border-[#3F7D20] px-4 py-3 text-xs text-[#454955]">
            {isRtl
              ? 'مسودة للمراجعة قبل اعتماد النسخة النهائية.'
              : 'Draft for owner review before final publication.'}
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
            {isRtl ? 'شروط استخدام الموقع' : 'Website terms'}
          </h1>

          <p className="text-base text-[#454955]/85 leading-relaxed">
            {isRtl
              ? 'يعرض الكتالوج معلومات عن التقطيعات للاختيار والاستفسار. يراجع فريق المبيعات الطلب لتأكيد التوافر والمواصفات وشروط التوريد في عرض مستقل.'
              : 'The catalogue provides information to help you choose a cut and make an enquiry. Sales reviews each request and confirms availability, specifications and supply terms in a separate quotation.'}
          </p>
        </article>
      </div>
    </div>
  );
}
