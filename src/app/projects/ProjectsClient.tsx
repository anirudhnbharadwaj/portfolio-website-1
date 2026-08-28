'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

import { Reveal, Tag, ArrowLink, Metric } from '@/components/ui/Primitives';
import Carousel from '@/components/ui/Carousel';
import FigureCard from '@/components/ui/FigureCard';
import { projectDetails } from '@/lib/content/project-details';
import { cn } from '@/lib/utils/cn';

const FAMILIES = [
  { id: 'all', label: 'Everything' },
  { id: 'medical', label: 'Medical imaging' },
  { id: 'signals', label: 'Signals and classical vision' },
] as const;

type Family = (typeof FAMILIES)[number]['id'];

export default function ProjectsClient() {
  const [family, setFamily] = useState<Family>('all');
  const reduce = useReducedMotion();

  const shown = useMemo(
    () => (family === 'all' ? projectDetails : projectDetails.filter((p) => p.family === family)),
    [family]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projectDetails.length };
    for (const p of projectDetails) c[p.family] = (c[p.family] ?? 0) + 1;
    return c;
  }, []);

  return (
    <>
      <Reveal className="mb-10 flex flex-wrap gap-2">
        {FAMILIES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFamily(f.id)}
            aria-pressed={family === f.id}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm transition-colors',
              family === f.id
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-line text-muted hover:border-accent/40 hover:text-ink'
            )}
          >
            {f.label}
            <span className="ml-2 font-mono text-[11px] text-faint">{counts[f.id] ?? 0}</span>
          </button>
        ))}
      </Reveal>

      <div className="space-y-8">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.article
              key={p.id}
              id={p.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.2), ease: [0.2, 0.7, 0.3, 1] }}
              className="card scroll-mt-24 overflow-hidden"
            >
              {p.cover && (
                <div className="border-b border-line bg-white">
                  <Image
                    src={p.cover}
                    alt={`${p.name} output`}
                    width={1500}
                    height={800}
                    sizes="(max-width: 1024px) 94vw, 1100px"
                    className="mx-auto h-auto max-h-[340px] w-auto max-w-full object-contain p-3"
                  />
                </div>
              )}

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] text-accent">{p.context}</span>
                    <h2 className="mt-1.5 font-display text-2xl font-semibold leading-snug">
                      {p.name}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] text-faint">{p.year}</span>
                </div>

                <p className="prose-body mt-3 max-w-prose">{p.blurb}</p>

                {p.metrics && p.metrics.length > 0 && (
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {p.metrics.map((m) => (
                      <Metric key={m.label} metric={m} />
                    ))}
                  </div>
                )}

                <div className="mt-7 grid gap-6 md:grid-cols-3">
                  <div>
                    <p className="eyebrow">The question</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.problem}</p>
                  </div>
                  <div>
                    <p className="eyebrow">Approach</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.approach}</p>
                  </div>
                  <div>
                    <p className="eyebrow">Outcome</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.outcome}</p>
                  </div>
                </div>

                <p className="mt-6 max-w-prose border-l-2 border-accent/60 bg-accent-soft/25 py-3 pl-4 pr-3 text-sm leading-relaxed text-ink">
                  <span className="font-semibold">What it taught me. </span>
                  {p.learning}
                </p>

                {p.gallery && p.gallery.length > 0 && (
                  <div className="mt-8">
                    <Carousel
                      ariaLabel={`Output from ${p.name}`}
                      itemClassName="w-[80vw] sm:w-[380px]"
                    >
                      {p.gallery.map((f) => (
                        <FigureCard key={f.src} figure={f} />
                      ))}
                    </Carousel>
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-5">
                    {p.links.map((l) => (
                      <ArrowLink key={l.url} href={l.url} external={l.url.startsWith('http')}>
                        {l.label}
                      </ArrowLink>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
