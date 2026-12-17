import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#F3EFF5]">
      <div className="max-w-md w-full bg-white border border-[#454955]/15 p-8 sm:p-10 text-center space-y-5">
        <p className="text-xs font-semibold text-[#3F7D20]">404 · Tebara Foods</p>
        <h1 className="font-editorial text-3xl text-[#454955]">Page not found</h1>
        <p className="text-sm text-[#454955]/80 leading-relaxed">
          The page you requested could not be located. Return to our English or Arabic homepage to
          explore frozen potato products or start an inquiry.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/en"
            className="px-6 py-2.5 rounded-full bg-[#3F7D20] text-white text-sm font-semibold hover:bg-[#34691a]"
          >
            English Home
          </Link>
          <Link
            href="/ar"
            className="px-6 py-2.5 rounded-full border border-[#3F7D20] text-[#3F7D20] text-sm font-semibold hover:bg-[#3F7D20]/5"
          >
            الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
