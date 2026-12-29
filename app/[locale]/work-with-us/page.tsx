import { pageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n';
import { catalogRepository } from '@/lib/repository';
import { Supply } from '@/components/shop/Supply';

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const ar = locale === 'ar';
  return pageMetadata(
    locale,
    '/work-with-us',
    ar ? 'توريد بطاطس مجمّدة للمطاعم والمتاجر والموزّعين' : 'Frozen Potato Supply & Import Enquiries',
    ar
      ? 'احسب احتياج مطبخك، جهّز قائمة فروعك أو حدّد وجهة الاستيراد. شارك الصنف والكمية مع فريق المبيعات لمراجعة التوريد.'
      : 'Estimate kitchen volumes, plan retail listings or describe your distribution route and import destination for a supply enquiry.',
    '/images/tebara/w01-wide.webp',
  );
}

export default async function WorkWithUsPage({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const ar = locale === 'ar';
  const products = await catalogRepository.listPublicProducts();
  return (
    <div className="tb-shop">
      <div className="tb-intro">
        <span className="tb-tag">
          {ar ? 'توريد البطاطس المجمّدة للشركات' : 'Frozen potato supply for business'}
        </span>
        <h1 className="font-editorial">{ar ? 'بتشتري البطاطس لمين؟' : 'Who are you buying for?'}</h1>
        <p>
          {ar ? 'اختار نشاطك علشان تجهّز طلب التوريد.' : 'Select your business to build a supply enquiry.'}
        </p>
      </div>
      <Supply locale={locale} products={products} />
    </div>
  );
}
