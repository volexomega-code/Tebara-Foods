import Link from 'next/link';
import type { Locale } from '@/lib/types';

const standards = [
  { code: 'ISO 9001:2015', en: 'Quality management', ar: 'إدارة الجودة' },
  { code: 'ISO 22000', en: 'Food safety management', ar: 'إدارة سلامة الغذاء' },
  { code: 'HACCP', en: 'Hazard analysis and critical control points', ar: 'تحليل المخاطر ونقاط التحكم الحرجة' },
] as const;

export function CertificationBadges({locale, compact = false}: {locale: Locale; compact?: boolean}) {
  if (compact) {
    return (
      <Link href={`/${locale}/quality#certifications`} className="inline-flex min-h-11 items-center underline underline-offset-4">
        {locale === 'ar' ? 'اطّلع على حالة الشهادات' : 'View certification status'}
      </Link>
    );
  }
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {standards.map((standard) => (
        <li key={standard.code} className="rounded-[10px] border border-[#454955]/15 bg-white p-6">
          <h3 className="font-editorial text-2xl text-[#315e27]"><bdi>{standard.code}</bdi></h3>
          <p className="mt-2 text-base text-[#454955]">{standard[locale]}</p>
        </li>
      ))}
    </ul>
  );
}
