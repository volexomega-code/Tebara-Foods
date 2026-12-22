'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { HERO_MEDIA, showPreviewPlaceholders } from '@/lib/scenes';
import type { Locale, SiteMode } from '@/lib/types';

export function HeroVideoSlot({
  locale,
  siteMode = 'staging',
}: {
  locale: Locale;
  siteMode?: SiteMode;
}) {
  const isRtl = locale === 'ar';
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const hasApprovedVideo = HERO_MEDIA.received && HERO_MEDIA.approved && Boolean(HERO_MEDIA.videoSrc);
  const hasPoster = Boolean(HERO_MEDIA.posterSrc);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setPrefersReducedMotion(mq.matches);
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasApprovedVideo || prefersReducedMotion || videoFailed) return;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [hasApprovedVideo, prefersReducedMotion, videoFailed]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  if (hasApprovedVideo) {
    return (
      <div
        data-scene-code={HERO_MEDIA.code}
        className="relative aspect-video w-full overflow-hidden rounded-[10px] bg-[#454955]"
      >
        {!prefersReducedMotion && !videoFailed ? (
          <>
            <video
              ref={videoRef}
              src={HERO_MEDIA.videoSrc}
              poster={HERO_MEDIA.posterSrc || undefined}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={HERO_MEDIA.alt[locale]}
              onError={() => setVideoFailed(true)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={
                isPlaying
                  ? isRtl
                    ? 'إيقاف الفيديو مؤقتاً'
                    : 'Pause video'
                  : isRtl
                    ? 'تشغيل الفيديو'
                    : 'Play video'
              }
              className="absolute bottom-4 end-4 z-10 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/95 border border-[#454955]/15 text-[#454955] hover:text-[#3F7D20] transition-colors shadow-sm"
            >
              {isPlaying ? <Pause className="w-4 h-4 stroke-[2]" /> : <Play className="w-4 h-4 stroke-[2]" />}
            </button>
          </>
        ) : hasPoster ? (
          <Image
            src={HERO_MEDIA.posterSrc}
            alt={HERO_MEDIA.alt[locale]}
            fill
            priority
            sizes="(max-width: 1360px) 100vw, 1360px"
            className="object-cover"
          />
        ) : null}
      </div>
    );
  }

  // Hero pasta video is pending owner delivery — display approved preview poster without broken requests.
  if (hasPoster) {
    return (
      <div
        data-scene-code={HERO_MEDIA.code}
        className="relative aspect-video w-full overflow-hidden rounded-[10px] bg-[#F3EFF5]"
      >
        <Image
          src={HERO_MEDIA.posterSrc}
          alt={HERO_MEDIA.alt[locale]}
          fill
          priority
          sizes="(max-width: 1360px) 100vw, 1360px"
          className="object-cover"
        />
        {showPreviewPlaceholders(siteMode) && (
          <div className="absolute bottom-3 start-3 z-10 rounded-[10px] bg-white/92 backdrop-blur-sm border border-[#454955]/15 px-3 py-1.5 text-[11px] text-[#454955] shadow-sm">
            {isRtl
              ? 'صورة البوستر المؤقتة — بانتظار تسليم فيديو الهيرو من أسامة'
              : 'Temporary poster — awaiting hero video delivery from Osama'}
          </div>
        )}
      </div>
    );
  }

  return null;
}
