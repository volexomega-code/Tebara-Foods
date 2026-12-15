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
  return {
    title: locale === 'ar' ? 'سياسة الخصوصية (مسودة)' : 'Privacy Policy (Draft)',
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
    <div className="bg-[#F3EFF5]/45 py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-2xl p-7 sm:p-10 border border-[#454955]/10 space-y-6">
          <div className="rounded-lg bg-[#F3EFF5] border border-[#454955]/15 px-4 py-3 text-xs text-[#454955]">
            {isRtl
              ? 'مسودة ما قبل الإطلاق: تخضع هذه الوثيقة للمراجعة والاعتماد القانوني الرسمي من إدارة Tebara Foods قبل النشر الإنتاجي.'
              : 'Pre-Production Legal Draft: Subject to formal legal review and sign-off by Tebara Foods management prior to production launch.'}
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
            {isRtl ? 'سياسة الخصوصية (مسودة)' : 'Privacy Policy (Draft)'}
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-[#454955]/85 leading-relaxed">
            {isRtl ? (
              <>
                <p>
                  تجمع Tebara Foods بيانات الاستفسارات التجارية (الاسم، الشركة، البريد الإلكتروني للعمل،
                  الهاتف اختيارياً، الدولة، وتفاصيل الطلب) فقط عند إرسالها طوعياً عبر نموذج طلب عرض السعر.
                </p>
                <p>
                  يستخدم المتصفح التخزين المحلي فقط لحفظ معرّفات المنتجات في قائمة الاستفسار التجارية
                  دون حفظ أي بيانات شخصية في المتصفح.
                </p>
                <p>
                  تُحفظ سجلات الطلبات في قاعدة البيانات المحمية بصلاحيات وصول مقيدة للموظفين المصرح
                  لهم فقط لغرض الرد على طلبات الأعمال ومتابعتها.
                </p>
              </>
            ) : (
              <>
                <p>
                  Tebara Foods collects commercial inquiry details (name, company, business email,
                  optional phone, destination country, and commercial requirements) solely when you
                  voluntarily submit a B2B Request for Quotation.
                </p>
                <p>
                  Browser local storage is used strictly for non-PII product identifiers in your
                  inquiry shortlist; no personal contact details are stored in browser localStorage.
                </p>
                <p>
                  Submitted RFQ records are stored in access-controlled Firestore collections readable
                  only by authorized Tebara Foods staff for commercial response and fulfillment
                  coordination.
                </p>
              </>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
