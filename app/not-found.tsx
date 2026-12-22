import Link from 'next/link';
import { headers } from 'next/headers';

export default async function NotFound() {
  const headerList = await headers();
  const isArabic = headerList.get('x-tebara-locale') === 'ar';

  return (
    <div
      lang={isArabic ? 'ar' : 'en'}
      dir={isArabic ? 'rtl' : 'ltr'}
      className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#F3EFF5]"
    >
      <div className="max-w-md w-full bg-white border border-[#454955]/15 rounded-[10px] p-8 sm:p-10 text-center space-y-5">
        <p className="text-xs text-[#3F7D20]" dir="ltr">
          404 · Tebara Foods
        </p>
        <h1 className="font-editorial text-3xl text-[#454955]">
          {isArabic ? 'الصفحة غير موجودة' : 'Page not found'}
        </h1>
        <p className="text-sm text-[#454955]/85 leading-relaxed">
          {isArabic
            ? 'لم نعثر على هذه الصفحة. تصفّح المنتجات أو ارجع إلى الرئيسية.'
            : 'Page not found. Browse the range or return home.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href={isArabic ? '/ar/products' : '/en/products'}
            className="min-h-[44px] inline-flex items-center px-6 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm hover:bg-[#326619]"
          >
            {isArabic ? 'تصفّح المنتجات' : 'Browse the range'}
          </Link>
          <Link
            href={isArabic ? '/ar' : '/en'}
            className="min-h-[44px] inline-flex items-center px-6 py-2.5 rounded-full border border-[#3F7D20] text-[#3F7D20] text-sm hover:bg-[#3F7D20]/5"
          >
            {isArabic ? 'العودة إلى الرئيسية' : 'Return home'}
          </Link>
        </div>
      </div>
    </div>
  );
}
