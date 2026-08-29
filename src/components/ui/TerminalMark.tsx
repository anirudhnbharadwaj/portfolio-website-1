'use client';

import { cn } from '@/lib/utils/cn';

/**
 * The wordmark, written as a shell prompt.
 *
 * Collapsed it reads `> $ cd /ANB`. Each initial holds the rest of its own word
 * behind a zero width box, so hovering grows A into Anirudh, N into N, and B
 * into Bharadwaj in one motion rather than swapping one string for another.
 * Widths are given in ch, which is exact in a monospaced face. The base
 * duration and delay are the ones that run when the pointer leaves, so the
 * name holds for a beat and then retracts slowly rather than snapping shut.
 *
 * Every visible piece is decorative, so whatever this sits inside has to carry
 * the accessible name. The header link does, through aria-label. Without that
 * the link would have no name at all, since there is no plain text here for a
 * screen reader to fall back on.
 */

/** the rest of a word, revealed when the mark is hovered or focused */
function Rest({ children, ch }: { children: string; ch: string }) {
  // the gaps are non breaking spaces: an ordinary space at the edge of an
  // inline-block is collapsed away, which ran the words together
  return (
    <span
      className={cn(
        'inline-block max-w-0 overflow-hidden align-bottom opacity-0',
        'transition-all duration-[900ms] delay-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        'group-hover/mark:delay-0 group-hover/mark:duration-[700ms]',
        'group-focus-visible/mark:delay-0 group-focus-visible/mark:duration-[700ms]',
        'group-hover/mark:opacity-100 group-focus-visible/mark:opacity-100',
        ch
      )}
    >
      {children}
    </span>
  );
}

export default function TerminalMark({ className }: { className?: string }) {
  return (
    <span
      title="Anirudh Narasimha Bharadwaj"
      className={cn(
        'group/mark inline-flex items-baseline whitespace-nowrap font-mono font-semibold tracking-tight',
        className
      )}
    >
      <span aria-hidden className="text-faint">
        &gt;
      </span>
      <span aria-hidden className="ml-1.5 text-accent">
        $
      </span>
      <span aria-hidden className="ml-1.5 text-muted">
        cd
      </span>
      <span aria-hidden className="ml-1.5 text-faint">
        /
      </span>

      <span aria-hidden className="text-ink">
        A
        <Rest ch="group-hover/mark:max-w-[7ch] group-focus-visible/mark:max-w-[7ch]">
          {'nirudh '}
        </Rest>
        N
        <Rest ch="group-hover/mark:max-w-[1ch] group-focus-visible/mark:max-w-[1ch]">
          {' '}
        </Rest>
        B
        <Rest ch="group-hover/mark:max-w-[8ch] group-focus-visible/mark:max-w-[8ch]">
          haradwaj
        </Rest>
      </span>

      {/* the cursor, which is the only thing on the page that moves on its own */}
      <span aria-hidden className="caret ml-[2px] inline-block w-[0.55em] self-center bg-accent" />
    </span>
  );
}
