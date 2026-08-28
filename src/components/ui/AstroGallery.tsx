'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Play } from 'lucide-react';

/**
 * The timelapse, with a still cover.
 *
 * At rest it is a single frame, so scrolling past it costs one image and no
 * decoding. Hovering starts playback and reveals the control; leaving pauses
 * and returns to the cover. On touch, where there is no hover, the first tap
 * plays and the second pauses.
 *
 * Three stills sit below rather than five. They are frames of one fixed
 * framing, so they were chosen by scoring every candidate against every other
 * and keeping the most mutually distinct, instead of sampling evenly and
 * getting near duplicates.
 */

const FRAMES = [
  { src: '/images/astro/frame1.webp', alt: 'Milky Way with cloud crossing the core' },
  { src: '/images/astro/frame2.webp', alt: 'Milky Way core clearing the cloud' },
  { src: '/images/astro/frame3.webp', alt: 'Milky Way core high in a clean sky' },
];

export default function AstroGallery() {
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [wantPlay, setWantPlay] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  /* ------------------------------------------------------------- lightbox */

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

  /* -------------------------------------------------------------- playback */

  // Two pieces of state, because the source element is only added to the DOM
  // on the first request. Calling play() in the same tick would run against a
  // video that still has no source and be rejected, so the intent is recorded
  // and acted on once React has rendered the source and the media is ready.
  const start = useCallback(() => {
    setWantPlay(true);
    setLoaded(true);
  }, []);

  const stop = useCallback(() => {
    setWantPlay(false);
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !wantPlay || !loaded) return;

    const attempt = () => {
      if (!wantPlay) return;
      void v
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          /* autoplay refused, the cover simply stays */
        });
    };

    // With preload="none", attaching a source after mount does not by itself
    // start a fetch: the element has to be told to reconsider its sources.
    // Without this the video sits at readyState 0 and never plays.
    if (v.readyState === 0) v.load();

    if (v.readyState >= 2) attempt();
    v.addEventListener('canplay', attempt);
    v.addEventListener('loadeddata', attempt);
    return () => {
      v.removeEventListener('canplay', attempt);
      v.removeEventListener('loadeddata', attempt);
    };
  }, [wantPlay, loaded]);

  return (
    <div className="space-y-4">
      <div
        className="card group relative overflow-hidden"
        onMouseEnter={start}
        onMouseLeave={stop}
        onFocus={start}
        onBlur={stop}
      >
        <div className="relative aspect-[16/9] w-full bg-black">
          {/* the cover: a real image, so it is sharp and cached like any other */}
          <Image
            src="/images/astro/cover.webp"
            alt="The Milky Way core over a treeline, shot and processed by Anirudh Narasimha Bharadwaj"
            fill
            sizes="(max-width: 1024px) 94vw, 1100px"
            className={`object-cover transition-opacity duration-500 ${
              playing ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            aria-label="Milky Way timelapse"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              playing ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {loaded && <source src="/media/milkyway.webm" type="video/webm" />}
          </video>

          {/* the control only appears on hover, and stays available to keyboards */}
          <button
            type="button"
            onClick={() => (playing ? stop() : start())}
            aria-label={playing ? 'Pause the timelapse' : 'Play the timelapse'}
            className="absolute inset-0 grid place-items-center outline-none"
          >
            <span
              className={`grid h-14 w-14 place-items-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur-sm transition-all duration-300 ${
                playing
                  ? 'scale-90 opacity-0'
                  : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 max-md:opacity-100'
              }`}
            >
              <Play className="ml-0.5 h-5 w-5" />
            </span>
          </button>
        </div>

        <p className="border-t border-line px-4 py-3 text-[13px] text-muted">
          A timelapse of the core rising, shot and processed by me. Nine seconds, and rather more
          hours than that in post. Hover to play.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {FRAMES.map((f, i) => (
          <button
            key={f.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Expand: ${f.alt}`}
            className="group/thumb relative aspect-[16/10] overflow-hidden rounded border border-line"
          >
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes="(max-width: 640px) 31vw, 240px"
              className="object-cover transition-transform duration-500 group-hover/thumb:scale-105"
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
