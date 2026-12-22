import React from 'react';
import Image from 'next/image';
import { getScene, showPreviewPlaceholders, type SceneCode } from '@/lib/scenes';
import type { Locale, SiteMode } from '@/lib/types';

export function SceneSlot({
  code,
  locale,
  siteMode = 'staging',
  priority = false,
  decorativeAlt = false,
  className = '',
  sizes = '(max-width: 1024px) 100vw, 50vw',
  compact = false,
}: {
  code: SceneCode;
  locale: Locale;
  siteMode?: SiteMode;
  priority?: boolean;
  /** Pass true when an adjacent heading inside the same link already conveys the image meaning. */
  decorativeAlt?: boolean;
  className?: string;
  sizes?: string;
  compact?: boolean;
}) {
  const scene = getScene(code);
  const isReady = scene.received && scene.approved;
  const isRtl = locale === 'ar';

  if (isReady) {
    return (
      <div
        data-scene-code={scene.code}
        className={`relative aspect-video w-full overflow-hidden rounded-[10px] bg-[#F3EFF5] ${className}`}
      >
        <Image
          src={scene.webPath}
          alt={decorativeAlt ? '' : scene.alt[locale]}
          fill
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  // On public production site, hide unapproved frames cleanly without broken network requests.
  if (!showPreviewPlaceholders(siteMode)) {
    return null;
  }

  const orderLabel = String(scene.order).padStart(2, '0');

  return (
    <div
      data-scene-code={scene.code}
      data-preview-placeholder="true"
      role="img"
      aria-label={scene.alt[locale]}
      className={`relative aspect-video w-full overflow-hidden rounded-[10px] border-2 border-dashed border-[#3F7D20]/45 bg-[#F3EFF5] text-[#454955] flex flex-col items-center justify-center text-center select-none ${
        compact ? 'p-4 gap-1.5' : 'p-6 sm:p-8 gap-2.5'
      } ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #3F7D20 0px, #3F7D20 1px, transparent 1px, transparent 14px)',
        }}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#3F7D20] text-white text-xs sm:text-sm font-bold tabular-nums">
          {scene.code}
        </span>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#454955]/15 text-[11px] font-semibold text-[#454955]/80 tabular-nums">
          16:9 · #{orderLabel}
        </span>
      </div>

      <div className="relative z-10 space-y-1 max-w-md" dir="ltr">
        <p className="font-mono text-xs sm:text-sm font-semibold text-[#454955] break-all">
          {scene.webFile}
        </p>
        {!compact && (
          <p className="font-mono text-[11px] text-[#454955]/70 break-all">
            {scene.masterFile}
          </p>
        )}
      </div>

      {!compact && (
        <p className="relative z-10 text-[11px] text-[#454955]/75 max-w-sm leading-relaxed">
          {isRtl ? 'معاينة فقط — بانتظار تسليم واعتماد الصورة' : 'Preview only — awaiting delivered & approved asset'}
        </p>
      )}
    </div>
  );
}
