'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { X, Maximize2 } from 'lucide-react';

import type { FigureType } from '@/lib/types/research';

/**
 * A paper figure with a caption, expandable to a full screen lightbox.
 *
 * The figures are plots on white, so they sit on a permanently light plate.
 * Inverting them in dark mode would misrepresent the published colours.
 */
export function FigureCard({ figure, priority }: { figure: FigureType; priority?: boolean }) {
  const [open, setOpen] = useState(false);

  const onKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onKey]);

  return (
    <>
      <figure className="card card-hover group flex h-full flex-col overflow-hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Expand figure: ${figure.caption}`}
          className="relative block w-full bg-white"
        >
          <Image
            src={figure.src}
            alt={figure.alt}
            width={1400}
            height={900}
            priority={priority}
            sizes="(max-width: 640px) 86vw, 460px"
            className="h-auto w-full object-contain"
          />
          <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded bg-black/55 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>
        <figcaption className="border-t border-line px-4 py-3 text-[13px] leading-relaxed text-muted">
          {figure.caption}
        </figcaption>
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={figure.caption}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-sm animate-fade-in"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded border border-white/25 text-white/80 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] w-full max-w-5xl overflow-auto rounded bg-white p-2"
          >
            <Image
              src={figure.src}
              alt={figure.alt}
              width={1700}
              height={1100}
              className="h-auto w-full object-contain"
            />
          </div>
          <p className="max-w-3xl text-center text-sm leading-relaxed text-white/80">
            {figure.caption}
          </p>
        </div>
      )}
    </>
  );
}

export default FigureCard;
