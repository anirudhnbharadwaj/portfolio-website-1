'use client';

import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Maximize2 } from 'lucide-react';

import type { FigureType } from '@/lib/types/research';
import { sizeOf } from '@/lib/content/image-sizes';
import { cn } from '@/lib/utils/cn';

/**
 * A figure with its caption, expandable to a full screen view.
 *
 * Two things here are less obvious than they look.
 *
 * The expanded view is rendered into a portal on `document.body`. It is
 * `position: fixed`, and several ancestors of this card are animated with
 * transforms; a transformed ancestor becomes the containing block for fixed
 * descendants, so without the portal the overlay was being laid out inside the
 * card and clipped by its `overflow: hidden` instead of covering the viewport.
 *
 * The card takes the aspect ratio of the picture rather than a fixed box. The
 * figures here run from square to five to one, so a single reserved shape left
 * a slab of empty plate around anything short of it.
 */
export function FigureCard({
  figure,
  priority,
  className,
  sizes = '(max-width: 640px) 86vw, (max-width: 1024px) 45vw, 460px',
}: {
  figure: FigureType;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dragged = useRef(false);
  const downAt = useRef<{ x: number; y: number } | null>(null);

  const { width, height } = sizeOf(figure.src);

  useEffect(() => setMounted(true), []);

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

  // These cards sit inside a draggable carousel, so a press that travels is a
  // drag and must not also count as a click on the figure.
  const onPointerDown = (e: React.PointerEvent) => {
    dragged.current = false;
    downAt.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = downAt.current;
    if (!d) return;
    if (Math.abs(e.clientX - d.x) > 6 || Math.abs(e.clientY - d.y) > 6) dragged.current = true;
  };

  return (
    <>
      <figure className={cn('card card-hover group flex flex-col overflow-hidden', className)}>
        <button
          type="button"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onClick={() => {
            if (!dragged.current) setOpen(true);
          }}
          aria-label={`Expand figure: ${figure.caption}`}
          className="relative block w-full bg-white"
        >
          <Image
            src={figure.src}
            alt={figure.alt}
            width={width}
            height={height}
            priority={priority}
            sizes={sizes}
            className="h-auto w-full object-contain"
          />
          <span className="pointer-events-none absolute right-2 top-2 grid h-7 w-7 place-items-center rounded bg-black/55 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 max-md:opacity-70">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>
        <figcaption className="border-t border-line px-4 py-3 text-[13px] leading-relaxed text-muted">
          {figure.caption}
        </figcaption>
      </figure>

      {open &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={figure.caption}
            onClick={() => setOpen(false)}
            className="animate-fade-in fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded border border-white/25 text-white/80 transition-colors hover:border-white/60 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[80vh] w-auto max-w-[min(1400px,94vw)] items-center justify-center rounded bg-white p-2"
            >
              <Image
                src={figure.src}
                alt={figure.alt}
                width={width}
                height={height}
                sizes="94vw"
                className="max-h-[76vh] w-auto max-w-full object-contain"
              />
            </div>

            <p className="max-w-3xl text-center text-sm leading-relaxed text-white/85">
              {figure.caption}
            </p>
          </div>,
          document.body
        )}
    </>
  );
}

export default FigureCard;
