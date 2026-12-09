import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

export interface PixelNaturePhysicsProps {
  variant: 'hero' | 'footer';
  theme: 'light' | 'dark';
  className?: string;
}

/**
 * Plays a seamless looping nature animation video (VP9 WebM or MP4) synced to the active
 * theme over the matching static pixel-art fallback image. Automatically pauses when scrolled
 * offscreen or hidden, respects prefers-reduced-motion, and stays hidden cleanly until a
 * valid video loop is placed at /backgrounds/nature-{day,night}.{webm,mp4}.
 */
export function PixelNaturePhysics({
  variant,
  theme,
  className = '',
}: PixelNaturePhysicsProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loadedTheme, setLoadedTheme] = useState<'light' | 'dark' | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isVideoReady = !reducedMotion && loadedTheme === theme;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    // Enforce muted/inline flags directly on DOM node for mobile Safari/Chrome autoplay reliability
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    let isVisible = true;
    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        void video.play().catch(() => {
          // Ignore autoplay rejections when power-saving policies intervene
        });
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    io.observe(video);

    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [loadedTheme, reducedMotion, theme]);

  if (reducedMotion) return null;

  const base = theme === 'dark' ? '/backgrounds/nature-night' : '/backgrounds/nature-day';
  const objectPositionClass = variant === 'footer' ? 'object-bottom' : 'object-top';

  return (
    <video
      key={theme}
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      onLoadedData={() => setLoadedTheme(theme)}
      onCanPlay={() => setLoadedTheme(theme)}
      onPlaying={() => setLoadedTheme(theme)}
      onError={() => setLoadedTheme((prev) => (prev === theme ? null : prev))}
      className={`pointer-events-none select-none w-full h-full object-cover ${objectPositionClass} [image-rendering:pixelated] transition-opacity duration-500 ${
        isVideoReady ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      <source src={assetUrl(`${base}.webm`)} type="video/webm" />
      <source src={assetUrl(`${base}.mp4`)} type="video/mp4" />
    </video>
  );
}
