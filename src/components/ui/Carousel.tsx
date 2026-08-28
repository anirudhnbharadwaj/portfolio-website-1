'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

/**
 * A scroll snapping rail with pointer dragging and arrows on the sides.
 *
 * Built on native overflow scrolling so keyboard, trackpad and touch all keep
 * working for free. Dragging is layered on with pointer events rather than a
 * library: pointer capture means the gesture survives leaving the element, and
 * a small movement threshold keeps a click on a card from being swallowed.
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
  const [dragging, setDragging] = useState(false);

  // gesture bookkeeping, kept in a ref so it never triggers a render
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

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

  // move by roughly one card, whatever the current breakpoint made it
  const step = () => {
    const el = railRef.current;
    if (!el) return 0;
    const first = el.querySelector<HTMLElement>('[data-carousel-item]');
    return first ? first.offsetWidth + 20 : el.clientWidth * 0.8;
  };

  const nudge = (dir: 1 | -1) => {
    railRef.current?.scrollBy({ left: dir * step(), behavior: 'smooth' });
  };

  /* ------------------------------------------------------------ dragging */

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // let touch use the browser's own momentum scrolling, which is better
    if (e.pointerType === 'touch') return;
    const el = railRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: 0 };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el || !drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    el.scrollLeft = drag.current.startScroll - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el || !drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };

  // a real drag should not also open the card it finished on
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
    drag.current.moved = 0;
  };

  const arrow =
    'absolute top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-elev/95 text-muted shadow-md backdrop-blur transition enabled:hover:border-accent/60 enabled:hover:text-accent disabled:pointer-events-none disabled:opacity-0 md:grid';

  return (
    <div className={cn('relative', className)}>
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => nudge(-1)}
        disabled={atStart}
        className={cn(arrow, '-left-4 lg:-left-5')}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => nudge(1)}
        disabled={atEnd}
        className={cn(arrow, '-right-4 lg:-right-5')}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* the edges fade instead of chopping a card in half */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg to-transparent transition-opacity duration-300',
          atStart && 'opacity-0'
        )}
      />
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg to-transparent transition-opacity duration-300',
          atEnd && 'opacity-0'
        )}
      />

      <div
        ref={railRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className={cn(
          'snap-row no-scrollbar -mx-1 flex gap-5 overflow-x-auto px-1 pb-2',
          dragging ? 'cursor-grabbing select-none [scroll-snap-type:none]' : 'cursor-grab'
        )}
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

      <p className="mt-3 font-mono text-[11px] text-faint">
        {children.length} items. Drag, scroll, or use the arrows.
      </p>
    </div>
  );
}
