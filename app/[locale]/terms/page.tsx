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
    title: locale === 'ar' ? 'شروط الاستخدام (مسودة)' : 'Terms of Use (Draft)',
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
    <div className="bg-[#F3EFF5]/45 py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-2xl p-7 sm:p-10 border border-[#454955]/10 space-y-6">
          <div className="rounded-lg bg-[#F3EFF5] border border-[#454955]/15 px-4 py-3 text-xs text-[#454955]">
            {isRtl
              ? 'مسودة ما قبل الإطلاق: تخضع شروط الاستخدام للمراجعة القانونية الرسمية قبل الإطلاق الإنتاجي.'
              : 'Pre-Production Legal Draft: Terms of Use are subject to formal legal review prior to production release.'}
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl text-[#454955]">
            {isRtl ? 'شروط الاستخدام (مسودة)' : 'Terms of Use (Draft)'}
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-[#454955]/85 leading-relaxed">
            {isRtl ? (
              <>
                <p>
                  المحتوى المنشور على موقع Tebara Foods في وضع المعاينة مخصص لأغراض التعريف التجاري
                  وطلب عروض الأسعار، ولا يُعد عرضاً ملزماً للبيع أو تأكيداً لتوفر المخزون أو الأسعار.
                </p>
                <p>
                  تخضع جميع المبيعات التجارية والتصدير والتوريد لاتفاقيات مكتوبة وبطاقات مواصفات فنية
                  معتمدة تصدرها Tebara Foods لكل صفقة.
                </p>
                <p>
                  جميع الحقوق المتعلقة بشعار Tebara Foods وهويتها البصرية وموادها محفوظة للشركة ولا
                  يجوز إعادة استخدامها دون إذن كتابي مسبق.
                </p>
              </>
            ) : (
              <>
                <p>
                  Information published on the Tebara Foods website in staging mode is provided for
                  commercial discovery and B2B inquiry purposes only and does not constitute a binding
                  offer, confirmed inventory list, or retail price quotation.
                </p>
                <p>
                  All commercial supply, distribution, and export transactions are governed exclusively
                  by written commercial contracts and officially issued technical specification sheets.
                </p>
                <p>
                  The Tebara Foods name, official emblem logo, and brand materials remain the
                  intellectual property of Tebara Foods and may not be reproduced without written
                  authorization.
                </p>
              </>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
