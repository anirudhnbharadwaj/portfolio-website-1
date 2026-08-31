'use client';

import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';

/**
 * The full screen view, shared by every expandable image on the site.
 *
 * It renders into a portal on `document.body` rather than in place. The overlay
 * is `position: fixed`, and most things that can open it sit inside an ancestor
 * that framer-motion animates with a transform; a transformed ancestor becomes
 * the containing block for its fixed descendants, so laid out in place the
 * overlay covers its own card instead of the viewport, and then gets clipped by
 * that card's `overflow: hidden`.
 *
 * `mounted` exists because the portal target does not exist during the server
 * render. Escape closes, and the body is locked while it is open so the page
 * behind does not scroll under the overlay.
 */
export function Lightbox({
  src,
  alt,
  width,
  height,
  caption,
  onClose,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onKey]);

  if (!mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption ?? alt}
      onClick={onClose}
      className="animate-fade-in fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-black/90 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded border border-white/25 text-white/80 transition-colors hover:border-white/60 hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[80vh] w-auto max-w-[min(1400px,94vw)] items-center justify-center rounded bg-white p-2"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="94vw"
          className="max-h-[76vh] w-auto max-w-full object-contain"
        />
      </div>

      {caption && (
        <p className="max-w-3xl text-center text-sm leading-relaxed text-white/85">{caption}</p>
      )}
    </div>,
    document.body
  );
}

export default Lightbox;
