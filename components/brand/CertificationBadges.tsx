import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/lib/types';

export interface CertificationItem {
  id: string;
  code: string;
  imagePath: string;
  label: { en: string; ar: string };
}

export const Q02_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'iso-9001',
    code: 'ISO 9001:2015',
    imagePath: '/images/tebara/quality/iso-9001-2015-pending.png',
    label: {
      en: 'Quality management',
      ar: 'إدارة الجودة',
    },
  },
  {
    id: 'iso-22000',
    code: 'ISO 22000',
    imagePath: '/images/tebara/quality/iso-22000-pending.png',
    label: {
      en: 'Food safety management',
      ar: 'إدارة سلامة الغذاء',
    },
  },
  {
    id: 'haccp',
    code: 'HACCP',
    imagePath: '/images/tebara/quality/haccp-pending.png',
    label: {
      en: 'Hazard analysis and critical control points',
      ar: 'تحليل المخاطر ونقاط التحكم الحرجة',
    },
  },
];

export function CertificationBadges({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="space-y-2.5">
        <ul className="space-y-2.5">
          {Q02_CERTIFICATIONS.map((cert) => (
            <li
              key={cert.id}
              className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#454955]"
            >
              <span className="inline-flex items-center gap-2">
                <Image
                  src={cert.imagePath}
                  alt={cert.code}
                  width={76}
                  height={28}
                  loading="lazy"
                  className="h-6 w-auto object-contain"
                />
              </span>
            </li>
          ))}
        </ul>
        <Link
          href={`/${locale}/quality#certifications`}
          className="inline-block text-xs text-[#3F7D20] hover:underline"
        >
          {locale === 'ar' ? 'اطّلع على حالة الشهادات' : 'View certification progress'}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {Q02_CERTIFICATIONS.map((cert) => (
        <div
          key={cert.id}
          className="bg-white border border-[#454955]/15 rounded-[10px] p-6 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center justify-center rounded-[10px] bg-[#F3EFF5] border border-[#454955]/10 px-4 py-2.5">
              <Image
                src={cert.imagePath}
                alt={cert.code}
                width={180}
                height={60}
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-base text-[#454955]" dir="ltr">
                {cert.code}
              </h3>
              <p className="text-sm text-[#454955]/85 leading-relaxed">{cert.label[locale]}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
