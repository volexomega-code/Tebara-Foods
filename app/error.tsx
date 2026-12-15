'use client';

import React from 'react';
import Link from 'next/link';

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#F3EFF5]">
      <div className="max-w-md w-full bg-white rounded-2xl border border-[#454955]/10 p-8 text-center space-y-5">
        <p className="text-xs font-semibold text-[#3F7D20]">Tebara Foods</p>
        <h1 className="font-editorial text-3xl text-[#454955]">Something went wrong</h1>
        <p className="text-sm text-[#454955]/80 leading-relaxed">
          An unexpected rendering error occurred. You can retry loading this page or return home.
        </p>
        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-lg bg-[#3F7D20] text-white text-sm font-semibold hover:bg-[#34691a]"
          >
            Try again
          </button>
          <Link
            href="/en"
            className="px-5 py-2.5 rounded-lg border border-[#454955]/20 text-sm font-semibold text-[#454955]"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
