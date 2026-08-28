'use client';

import { useReducedMotion } from 'framer-motion';

import { cn } from '@/lib/utils/cn';

/**
 * A slow, continuous ticker of short labels.
 *
 * The track is duplicated so the loop is seamless. It pauses on hover, and it
 * renders as a static wrapped list when the reader has asked for reduced
 * motion, since an endlessly moving strip is exactly what that setting is for.
 */
export default function Marquee({
  items,
  speed = 46,
  reverse = false,
  className,
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={cn('flex flex-wrap gap-2', className)}>
        {items.map((it) => (
          <span
            key={it}
            className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
          >
            {it}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn('group relative overflow-hidden', className)}
      style={{
        maskImage:
          'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <div
        className="flex w-max gap-2 group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee-${reverse ? 'rev' : 'fwd'} ${speed}s linear infinite`,
        }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-2">
            {items.map((it) => (
              <span
                key={it}
                className="whitespace-nowrap rounded-full border border-line bg-elev px-3 py-1 font-mono text-[11px] text-muted"
              >
                {it}
              </span>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee-fwd {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-rev {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
