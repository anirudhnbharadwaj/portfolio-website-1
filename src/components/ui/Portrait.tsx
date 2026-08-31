'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Maximize2 } from 'lucide-react';

import Lightbox from '@/components/ui/Lightbox';
import { cn } from '@/lib/utils/cn';

/**
 * The portrait: grayscale at rest, true colour on hover, full size on click.
 *
 * It appears on both the home page and the about page, and was duplicated
 * markup in each until the two drifted apart on the image name. It is one
 * component now so they cannot.
 *
 * Expanding shows the colour version rather than the grayscale one. The
 * grayscale is a presentation choice that keeps the page quiet; once someone
 * has deliberately asked to see the photograph there is no reason to keep
 * withholding it.
 */
export default function Portrait({
  alt,
  priority,
  sizes = '(max-width: 1024px) 90vw, 400px',
  className,
}: {
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="View the portrait full size"
        className={cn('portrait card group block w-full overflow-hidden text-left', className)}
      >
        <Image
          src="/images/headshot-grayscale.webp"
          alt={alt}
          width={1800}
          height={2250}
          quality={92}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full object-cover"
        />
        <Image
          src="/images/headshot-color.webp"
          alt=""
          aria-hidden
          width={1800}
          height={2250}
          quality={92}
          sizes={sizes}
          className="portrait-color h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded bg-black/55 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-70">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>

      {open && (
        <Lightbox
          src="/images/headshot-color.webp"
          alt={alt}
          width={1800}
          height={2250}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
