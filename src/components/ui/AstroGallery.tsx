'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Play } from 'lucide-react';

import Lightbox from '@/components/ui/Lightbox';

/**
 * The timelapse, with a still cover and the capture details.
 *
 * At rest it is one image, so scrolling past costs a single fetch and no
 * decoding. Hovering starts playback and crossfades to it; leaving pauses,
 * rewinds and returns to the cover. On touch, where there is no hover, the
 * control stays visible and the first tap plays.
 *
 * Expanding gets its own corner control rather than a click on the frame. The
 * frame is already the play toggle, and one surface cannot mean two things.
 */

const COVER =
  'The Milky Way core over the treeline at Kissimmee Prairie Preserve State Park, Florida.';

const CAPTURE = [
  { label: 'Camera', value: 'Nikon D5600' },
  { label: 'Focal length', value: '17 mm' },
  { label: 'Aperture', value: 'f/2.8' },
  { label: 'Exposure', value: '30 sec' },
  { label: 'ISO', value: '1000' },
  { label: 'Mode', value: 'Manual' },
  { label: 'Metering', value: 'Center weighted average' },
  { label: 'Exposure bias', value: '0 step' },
];

export default function AstroGallery() {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [wantPlay, setWantPlay] = useState(false);
  const [zoom, setZoom] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Intent is recorded rather than acted on immediately: the source element is
  // only added on the first request, so calling play() in the same tick would
  // run against a video that still has none.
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
          <Image
            src="/images/astro/cover.webp"
            alt="The Milky Way core over the treeline at Kissimmee Prairie Preserve State Park"
            fill
            priority={false}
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
            {loaded && (
              <>
                <source src="/media/milkyway-hq.webm" type="video/webm" />
                <source src="/media/milkyway-hq.mp4" type="video/mp4" />
              </>
            )}
          </video>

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

          <button
            type="button"
            onClick={() => setZoom(true)}
            aria-label="View the photograph full size"
            className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded bg-black/55 text-white opacity-0 backdrop-blur transition-opacity hover:bg-black/75 focus-visible:opacity-100 group-hover:opacity-100 max-md:opacity-80"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>

        <div className="border-t border-line px-4 py-3">
          <p className="text-[13px] leading-relaxed text-muted">
            The core rising over{' '}
            <span className="text-ink">Kissimmee Prairie Preserve State Park</span>, Florida, the
            only International Dark Sky Park in the state and about the darkest sky within driving
            distance. Hover to play.
          </p>
        </div>
      </div>

      {/* The settings, because they are the interesting part: a wide fast lens
          held open for thirty seconds is the whole reason there is any signal
          to work with. */}
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-4">
        {CAPTURE.map((c) => (
          <div key={c.label} className="bg-elev px-4 py-3">
            <dt className="text-[10px] uppercase tracking-wide text-faint">{c.label}</dt>
            <dd className="mt-1 font-mono text-[13px] text-ink">{c.value}</dd>
          </div>
        ))}
      </dl>

      {zoom && (
        <Lightbox
          src="/images/astro/cover.webp"
          alt={COVER}
          width={1600}
          height={1066}
          caption={COVER}
          onClose={() => setZoom(false)}
        />
      )}
    </div>
  );
}
