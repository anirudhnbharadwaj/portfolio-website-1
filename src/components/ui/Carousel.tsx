'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

/**
 * A scroll snapping horizontal rail.
 *
 * Deliberately built on native overflow scrolling rather than a carousel
 * library: it keeps keyboard, trackpad and touch behaviour correct for free,
 * and degrades to a plain scrollable row if JavaScript is slow to arrive.
 */
export default function Carousel({
  children,
  ariaLabel,
  itemClassName,
  className,
}: {
  children: React.ReactNode[];
  ariaLabel: string;
  itemClassName?: string;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', sync);
      ro.disconnect();
    };
  }, [sync]);

  const nudge = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    // move by roughly one card, whatever the current breakpoint made it
    const first = el.querySelector<HTMLElement>('[data-carousel-item]');
    const step = first ? first.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const canScroll = !atStart || !atEnd;

  return (
    <div className={cn('relative', className)}>
      <div
        ref={railRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        className="snap-row no-scrollbar -mx-1 flex gap-5 overflow-x-auto px-1 pb-2"
      >
        {children.map((child, i) => (
          <div
            key={i}
            data-carousel-item
            className={cn('snap-item shrink-0', itemClassName ?? 'w-[86vw] sm:w-[420px]')}
          >
            {child}
          </div>
        ))}
      </div>

      {canScroll && (
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => nudge(-1)}
            disabled={atStart}
            className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors enabled:hover:border-accent/50 enabled:hover:text-accent disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => nudge(1)}
            disabled={atEnd}
            className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors enabled:hover:border-accent/50 enabled:hover:text-accent disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="ml-1 font-mono text-[11px] text-faint">
            drag, scroll or use the arrows
          </span>
        </div>
      )}
    </div>
  );
}
