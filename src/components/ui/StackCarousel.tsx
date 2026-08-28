'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

/**
 * One card at a time, with the next two stacked behind it.
 *
 * Used where the items deserve to be read rather than skimmed. Keyboard
 * accessible, and it degrades to a plain sequence when the reader has asked
 * for reduced motion.
 */
export default function StackCarousel({
  items,
  ariaLabel,
  className,
}: {
  items: React.ReactNode[];
  ariaLabel: string;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      setDir(delta);
      setIndex((i) => (i + delta + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (!el || !el.closest?.('[data-stack-carousel]')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  return (
    <div data-stack-carousel tabIndex={-1} className={cn('relative', className)}>
      <div
        role="group"
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        className="relative"
      >
        {/* the ghosts behind the active card, purely decorative */}
        {!reduce && (
          <>
            <div
              aria-hidden
              className="absolute inset-x-6 top-3 h-full rounded border border-line bg-elev/60"
              style={{ transform: 'scale(0.97)' }}
            />
            <div
              aria-hidden
              className="absolute inset-x-3 top-1.5 h-full rounded border border-line bg-elev/80"
              style={{ transform: 'scale(0.985)' }}
            />
          </>
        )}

        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            initial={reduce ? false : { opacity: 0, x: dir * 40, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, x: dir * -40, scale: 0.985 }}
            transition={{ duration: 0.38, ease: [0.2, 0.7, 0.3, 1] }}
            className="relative"
          >
            {items[index]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* arrows sit beside the card rather than under it, so the eye stays on
          the content and nothing looks clipped */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous"
        className="absolute top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-elev/95 text-muted shadow-md backdrop-blur transition hover:border-accent/60 hover:text-accent md:grid lg:-left-5 -left-4"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next"
        className="absolute top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-elev/95 text-muted shadow-md backdrop-blur transition hover:border-accent/60 hover:text-accent md:grid lg:-right-5 -right-4"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous"
          className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent md:hidden"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next"
          className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent md:hidden"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="ml-1 flex flex-1 items-center gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to item ${i + 1} of ${count}`}
              aria-current={i === index}
              onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
              className={cn(
                'h-1 rounded-full transition-all duration-300',
                i === index ? 'w-7 bg-accent' : 'w-3 bg-line hover:bg-line-strong'
              )}
            />
          ))}
        </div>

        <span className="font-mono text-[11px] tabular-nums text-faint">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
