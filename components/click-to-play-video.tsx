"use client";

import { useRef, useState } from "react";

type Props = { src: string; poster: string; alt: string; width: number; height: number };

// Poster with a play button. Nothing loads until the visitor clicks; then it plays with sound
// and shows the native controls. The button returns when the video ends.
export default function ClickToPlayVideo({ src, poster, alt, width, height }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const video = ref.current;
    if (!video) return;
    setStarted(true);
    video.currentTime = video.ended ? 0 : video.currentTime;
    video.play().catch(() => setStarted(false));
  };

  return (
    <div className="jp-player">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        playsInline
        preload="none"
        controls={started}
        aria-label={alt}
        onEnded={() => setStarted(false)}
      />
      {!started && (
        <button type="button" className="jp-play" onClick={play} aria-label="Play the P5X demo with sound">
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
          </svg>
          <span>Play with sound</span>
        </button>
      )}
    </div>
  );
}
