'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';

import Lightbox from '@/components/ui/Lightbox';

import type { FigureType } from '@/lib/types/research';
import { sizeOf } from '@/lib/content/image-sizes';
import { cn } from '@/lib/utils/cn';

/**
 * A figure with its caption, expandable to a full screen view.
 *
 * The expanded view is delegated to `Lightbox`, which explains why it has to be
 * portalled rather than rendered in place.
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
  const dragged = useRef(false);
  const downAt = useRef<{ x: number; y: number } | null>(null);

  const { width, height } = sizeOf(figure.src);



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

      {open && (
        <Lightbox
          src={figure.src}
          alt={figure.alt}
          width={width}
          height={height}
          caption={figure.caption}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

export default FigureCard;
