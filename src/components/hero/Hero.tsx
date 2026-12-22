'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, Terminal as TerminalIcon } from 'lucide-react';

import { hero, siteMeta } from '@/lib/content/site';
import FullName from '@/components/ui/FullName';
import { nowStatus } from '@/lib/content/personal';

// three.js has no business running during server rendering
const DeformationPlanes = dynamic(() => import('./DeformationPlanes'), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const { resolvedTheme } = useTheme();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  // Three.js is roughly 470 KB of chunk. Holding it back until the browser is
  // idle means it never competes with text, images or fonts for the first
  // paint; the hero simply gains its backdrop a moment later.
  useEffect(() => {
    const idle =
      (window as Window & { requestIdleCallback?: (cb: () => void) => number })
        .requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 900));
    const id = idle(() => setMounted(true));
    return () => {
      if (typeof id === 'number') window.clearTimeout(id);
    };
  }, []);

  // and never on a small screen, where it is hidden anyway
  const showField = mounted && !reduce;

  return (
    // overflow-x only: the expanded wordmark is allowed to run wide, but the
    // page must never gain a horizontal scrollbar because of it
    <section className="relative overflow-x-clip border-b border-line">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-[0.35]" />

      {/* The field sits behind the copy and bleeds off the right edge. It is
          masked so it dissolves before it reaches the text column: the render
          is atmosphere, and the words have to stay first. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] opacity-70 lg:block"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 22%, rgba(0,0,0,0.9) 55%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 22%, rgba(0,0,0,0.9) 55%, black 100%)',
        }}
      >
        {showField && <DeformationPlanes dark={resolvedTheme === 'dark'} />}
      </div>

      {/* Fills the viewport minus the header, with the content centered, so the
          first screen is one composition rather than a block of copy followed
          by an empty band before the next section. */}
      <div className="container-page relative z-10 flex min-h-[calc(100svh-4rem)] flex-col justify-center py-14 md:py-16">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up">{hero.eyebrow}</p>

          {/* Held on one line and allowed to run past the text column when it
              expands, so the reveal never reflows the paragraph below it. The
              field behind is decoration, so overlapping it costs nothing. */}
          <div className="animate-fade-up" style={{ animationDelay: '60ms' }}>
            <FullName
              as="h1"
              // Wraps below lg, where the expanded name cannot fit on one line.
              // "Anirudh N" is a single text node so the break lands after
              // Anirudh, and the expanding part is inline-block so Narasimha
              // never splits: the result is Anirudh, then Narasimha Bharadwaj.
              className="mt-5 block cursor-default whitespace-normal font-display text-[2rem] font-semibold leading-[1.06] tracking-tight sm:text-[2.6rem] lg:whitespace-nowrap lg:text-[3.15rem]"
            />
          </div>

          <p
            className="mt-6 max-w-xl font-display text-xl italic leading-snug text-accent animate-fade-up"
            style={{ animationDelay: '120ms' }}
          >
            {hero.tagline}
          </p>

          <div className="mt-6 max-w-xl space-y-4 animate-fade-up" style={{ animationDelay: '180ms' }}>
            {hero.description.map((p) => (
              <p key={p.slice(0, 24)} className="prose-body">
                {p}
              </p>
            ))}
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up"
            style={{ animationDelay: '240ms' }}
          >
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded bg-accent-solid px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-solid-hover"
            >
              Read the work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={siteMeta.cv}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/50 hover:text-accent"
            >
              <FileText className="h-4 w-4" />
              Curriculum Vitae
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-terminal'))}
              className="inline-flex items-center gap-2 rounded border border-line px-5 py-2.5 font-mono text-[13px] text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <TerminalIcon className="h-4 w-4" />
              ask me anything
            </button>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm animate-fade-up"
            style={{ animationDelay: '300ms' }}
          >
            <span className="flex items-center gap-2 text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {nowStatus.seeking}
            </span>
            <span className="text-faint">{siteMeta.location}</span>
          </div>
        </div>

        {/* quick facts read as a small results table, which is the point */}
        <dl
          className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded border border-line bg-line animate-fade-up sm:grid-cols-4"
          style={{ animationDelay: '360ms' }}
        >
          {hero.quickFacts.map((f) => (
            <div key={f.label} className="bg-elev p-4">
              <dt className="text-[11px] uppercase tracking-wide text-faint">{f.label}</dt>
              <dd className="mt-1.5 font-display text-2xl font-semibold text-ink">{f.value}</dd>
              <dd className="mt-1 text-xs leading-snug text-muted">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
