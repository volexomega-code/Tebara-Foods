'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname() || '';
  const isArabic = pathname === '/ar' || pathname.startsWith('/ar/');

  return (
    <div
      lang={isArabic ? 'ar' : 'en'}
      dir={isArabic ? 'rtl' : 'ltr'}
      className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#F3EFF5]"
    >
      <div className="max-w-md w-full bg-white border border-[#454955]/15 rounded-[10px] p-8 sm:p-10 text-center space-y-5">
        <p className="text-xs text-[#3F7D20]" dir="ltr">
          Tebara Foods
        </p>
        <h1 className="font-editorial text-3xl text-[#454955]">
          {isArabic ? 'تعذّر تحميل الصفحة' : 'This page could not load'}
        </h1>
        <p className="text-sm text-[#454955]/85 leading-relaxed">
          {isArabic ? 'تعذّر تحميل الصفحة. حاول مجدداً.' : 'This page could not load. Please try again.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm hover:bg-[#326619]"
          >
            {isArabic ? 'حاول مجدداً' : 'Try again'}
          </button>
          <Link
            href={isArabic ? '/ar' : '/en'}
            className="min-h-[44px] inline-flex items-center px-6 py-2.5 rounded-full border border-[#454955]/20 text-sm text-[#454955]"
          >
            {isArabic ? 'العودة إلى الرئيسية' : 'Return home'}
          </Link>
        </div>
      </div>
    </div>
  );
}
