import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/lib/types';

export interface CertificationItem {
  id: string;
  code: string;
  imagePath: string;
  label: { en: string; ar: string };
  status: { en: string; ar: string };
  inProgress: boolean;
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
    status: {
      en: 'In progress',
      ar: 'قيد استكمال الإجراءات',
    },
    inProgress: true,
  },
  {
    id: 'iso-22000',
    code: 'ISO 22000',
    imagePath: '/images/tebara/quality/iso-22000-pending.png',
    label: {
      en: 'Food safety management',
      ar: 'إدارة سلامة الغذاء',
    },
    status: {
      en: 'In progress',
      ar: 'قيد استكمال الإجراءات',
    },
    inProgress: true,
  },
  {
    id: 'haccp',
    code: 'HACCP',
    imagePath: '/images/tebara/quality/haccp-pending.png',
    label: {
      en: 'Hazard analysis and critical control points',
      ar: 'تحليل المخاطر ونقاط التحكم الحرجة',
    },
    status: {
      en: 'In progress',
      ar: 'قيد استكمال الإجراءات',
    },
    inProgress: true,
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
              <span className="inline-flex items-center px-2 py-0.5 rounded-[10px] bg-[#F3EFF5] border border-[#454955]/12 text-[11px] text-[#454955]/90">
                {cert.status[locale]}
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
          <div className="pt-3 border-t border-[#454955]/10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F3EFF5] border border-[#3F7D20]/20 text-xs text-[#3F7D20]">
              {cert.status[locale]}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
