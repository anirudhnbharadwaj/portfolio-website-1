'use client';

import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

import { Reveal, Tag, MetricGrid, ArrowLink, Prose, emphasise } from '@/components/ui/Primitives';
import Carousel from '@/components/ui/Carousel';
import FigureCard from '@/components/ui/FigureCard';
import { research } from '@/lib/content/research';
import { cn } from '@/lib/utils/cn';

/**
 * The papers, one open at a time.
 *
 * Everything a reader needs to decide whether to keep going is always on
 * screen: venue, title, the one line, and the headline numbers. The full
 * account sits behind a toggle, and opening one closes the other, so the page
 * is never longer than one paper's worth of detail.
 *
 * The body is one continuous two column flow rather than four blocks paired
 * off. Pairing left a hole under whichever side was shorter, and they are
 * never the same length: the question runs shorter than the approach, and
 * VISTA has no scope block at all, so half of that row was simply empty.
 * Flowing text cannot leave a hole, because the browser balances the columns.
 */
export default function WorkClient() {
  const [openId, setOpenId] = useState<string>(research[0]?.id ?? '');
  const reduce = useReducedMotion();
  const heads = useRef<Record<string, HTMLDivElement | null>>({});

  const toggle = useCallback(
    (id: string) => {
      const closing = openId === id;
      setOpenId(closing ? '' : id);

      // when a paper opens, bring its heading to the top rather than leaving the
      // reader wherever the collapse happened to put them
      if (!closing) {
        requestAnimationFrame(() => {
          const el = heads.current[id];
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
          }
        });
      }
    },
    [openId, reduce]
  );

  return (
    <>
      {research.map((r, idx) => {
        const open = openId === r.id;

        return (
          <article
            key={r.id}
            id={r.id}
            className={idx % 2 === 1 ? 'border-y border-line bg-sunken' : ''}
          >
            <div className="container-page scroll-mt-24 py-10 md:py-12">
              <div
                ref={(el) => {
                  heads.current[r.id] = el;
                }}
              >
                <Reveal>
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag tone="accent">{r.status}</Tag>
                    <span className="font-mono text-[11px] text-faint">{r.venue}</span>
                    <span className="font-mono text-[11px] text-faint">{r.year}</span>
                    {r.role && <span className="font-mono text-[11px] text-accent">{r.role}</span>}
                  </div>

                  <h2 className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-tight md:text-4xl">
                    {r.title}
                  </h2>
                  <p className="prose-body mt-4 max-w-prose text-[1.05rem]">{r.oneLiner}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {r.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </Reveal>

                <Reveal className="mt-8">
                  <MetricGrid metrics={r.metrics} />
                </Reveal>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => toggle(r.id)}
                  aria-expanded={open}
                  aria-controls={`${r.id}-detail`}
                  // coloured at rest and quiet on hover, rather than the
                  // other way round: it is the one thing on the card a reader
                  // is meant to press
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                    'border-accent/50 bg-accent-soft text-accent',
                    'hover:border-line hover:bg-transparent hover:text-muted'
                  )}
                >
                  {open ? 'Show less' : 'Read the full account'}
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-300',
                      open && 'rotate-180'
                    )}
                  />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    key="detail"
                    id={`${r.id}-detail`}
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.7, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-9">
                      {/* One continuous two column flow, the way a paper sets
                          its body, rather than four blocks paired off two at a
                          time. Pairing was the whole problem: the question runs
                          shorter than the approach and VISTA has no scope block
                          at all, so the shorter side of every pair left a hole
                          beneath it. Text that flows cannot leave one, because
                          the browser balances the columns itself. */}
                      <div
                        className={cn(
                          'lg:columns-2 lg:gap-x-12',
                          '[&_h3]:break-after-avoid [&_p]:break-inside-avoid'
                        )}
                      >
                        <h3 className="font-display text-xl font-semibold">The question</h3>
                        <Prose blocks={r.problem} className="mt-3" />

                        <h3 className="mt-9 font-display text-xl font-semibold">The approach</h3>
                        <Prose blocks={r.approach} className="mt-3" />

                        <h3 className="mt-9 font-display text-xl font-semibold">What I found</h3>
                        <Prose blocks={r.findings} className="mt-3" />

                        <h3 className="mt-9 font-display text-xl font-semibold">What I learned</h3>
                        <Prose blocks={r.learnings} className="mt-3" />
                      </div>

                      {r.honesty && (
                        <div className="card mt-10 p-6 md:p-7">
                          <p className="eyebrow">Scope, and what is still open</p>
                          {/* Two by two. Three columns stranded the fourth
                              caveat alone on a second row with two thirds of it
                              empty, which is what a grid does whenever the item
                              count is not a multiple of the column count. Four
                              items in two columns always fill. */}
                          <div className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-2">
                            {r.honesty.map((para) => (
                              <p key={para.slice(0, 28)} className="text-sm leading-relaxed text-muted">
                                {emphasise(para, 0)}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}

                      {r.figures.length > 0 && (
                        <div className="mt-12">
                          <h3 className="mb-5 font-display text-xl font-semibold">Figures</h3>
                          <Carousel
                            ariaLabel={`Figures from ${r.name}`}
                            itemClassName="w-[86vw] sm:w-[440px]"
                          >
                            {r.figures.map((f) => (
                              <FigureCard key={f.src} figure={f} />
                            ))}
                          </Carousel>
                        </div>
                      )}

                      {r.links.length > 0 && (
                        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
                          {r.links.map((l) => (
                            <ArrowLink key={l.url} href={l.url} external={l.url.startsWith('http')}>
                              {l.label}
                            </ArrowLink>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </article>
        );
      })}
    </>
  );
}
