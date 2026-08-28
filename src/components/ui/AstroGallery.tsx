'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { X, Play, Pause } from 'lucide-react';

const FRAMES = [1, 2, 3, 4, 5].map((i) => ({
  src: `/images/astro/frame${i}.webp`,
  alt: `Milky Way frame ${i}, shot and processed by Anirudh N Bharadwaj`,
}));

export default function AstroGallery() {
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((a) => (a === null ? a : (a + 1) % FRAMES.length));
      if (e.key === 'ArrowLeft')
        setActive((a) => (a === null ? a : (a - 1 + FRAMES.length) % FRAMES.length));
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* the timelapse, nothing loads until it is asked for */}
      <div className="card relative overflow-hidden">
        <video
          ref={videoRef}
          poster="/images/astro/poster.webp"
          preload="none"
          muted
          loop
          playsInline
          className="h-auto w-full"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/media/milkyway.webm" type="video/webm" />
        </video>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause the timelapse' : 'Play the timelapse'}
          className="absolute inset-0 grid place-items-center bg-black/10 transition-colors hover:bg-black/25"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur-sm">
            {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
          </span>
        </button>

        <p className="border-t border-line px-4 py-3 text-[13px] text-muted">
          A timelapse of the core rising, shot and processed by me. Nine seconds, and rather more
          hours than that in post.
        </p>
      </div>

      {/* stills pulled from the same sequence */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {FRAMES.map((f, i) => (
          <button
            key={f.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Expand ${f.alt}`}
            className="group relative aspect-[16/10] overflow-hidden rounded border border-line"
          >
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes="(max-width: 640px) 45vw, 180px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={FRAMES[active].alt}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[95] grid place-items-center bg-black/92 p-4 animate-fade-in"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded border border-white/25 text-white/80 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <Image
            src={FRAMES[active].src}
            alt={FRAMES[active].alt}
            width={1600}
            height={900}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-auto rounded object-contain"
          />
          <p className="absolute bottom-6 font-mono text-[11px] text-white/55">
            {active + 1} of {FRAMES.length}. Arrow keys to move, escape to close.
          </p>
        </div>
      )}
    </div>
  );
}
