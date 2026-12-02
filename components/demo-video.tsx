"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; poster: string; alt: string; width: number; height: number };

// Muted looping demo. Plays only while on screen, and not at all when the
// visitor prefers reduced motion (they see the poster and can use the controls).
export default function DemoVideo({ src, poster, alt, width, height }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
    />
  );
}
