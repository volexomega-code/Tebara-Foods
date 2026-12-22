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
  const title = locale === 'ar' ? 'خصوصية الاستفسارات' : 'Enquiry Privacy';
  const description =
    locale === 'ar'
      ? 'اطّلع على كيفية التعامل مع بيانات التواصل وطلبات التوريد على الموقع.'
      : 'Read how the website handles contact details and supply enquiries.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: { en: '/en/privacy', ar: '/ar/privacy' },
    },
  };
}

export default async function PrivacyPage({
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
            {isRtl ? 'خصوصية استفساراتك' : 'Enquiry privacy'}
          </h1>

          <p className="text-base text-[#454955]/85 leading-relaxed">
            {isRtl
              ? 'عند إرسال استفسار، تصل إلى Tebara Foods بيانات التواصل وتفاصيل الطلب التي تكتبها في النموذج لمراجعة الاستفسار ومتابعته. يستخدم الموقع قائمة لحفظ الأصناف التي تختارها. للاستفسار عن بيانات طلب سابق، تواصل مع المبيعات وأرفق رقمه المرجعي.'
              : 'When you submit an enquiry, Tebara Foods receives the contact and order details you enter to review and follow up on the request. The site keeps a shortlist of the products you select. To ask about a previous enquiry, contact sales and include its reference.'}
          </p>
        </article>
      </div>
    </div>
  );
}
