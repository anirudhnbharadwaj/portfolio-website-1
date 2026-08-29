'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { Reveal, Tag } from '@/components/ui/Primitives';
import { projectDetails } from '@/lib/content/project-details';
import { sizeOf } from '@/lib/content/image-sizes';
import { cn } from '@/lib/utils/cn';

const FAMILIES = [
  { id: 'all', label: 'Everything' },
  { id: 'medical', label: 'Medical imaging' },
  { id: 'signals', label: 'Signals and classical vision' },
] as const;

type Family = (typeof FAMILIES)[number]['id'];

/**
 * An index of the projects rather than all eleven of them printed in full.
 *
 * Each card carries the cover, the one line and the single number worth
 * leading with, and the rest lives on the project's own page. The page used to
 * run to about 3,400 words of body copy before a reader could reach the last
 * card, which made finding a specific project an act of endurance.
 */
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
      <Reveal className="mb-8 flex flex-wrap gap-2">
        {FAMILIES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFamily(f.id)}
            aria-pressed={family === f.id}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-[13px] transition-colors',
              family === f.id
                ? 'border-accent/60 bg-accent-soft text-accent'
                : 'border-line text-muted hover:border-accent/40 hover:text-ink'
            )}
          >
            {f.label}
            <span className="ml-1.5 font-mono text-[10px] text-faint">{counts[f.id] ?? 0}</span>
          </button>
        ))}
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => {
            const lead = p.metrics?.find((m) => m.highlight) ?? p.metrics?.[0];
            const cover = p.cover ? sizeOf(p.cover) : null;

            return (
              <motion.article
                key={p.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(i * 0.03, 0.18),
                  ease: [0.2, 0.7, 0.3, 1],
                }}
              >
                <Link
                  href={`/projects/${p.id}`}
                  className="card card-hover group/proj flex h-full flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  {p.cover && cover && (
                    <div className="flex items-center justify-center border-b border-line bg-white p-3">
                      <Image
                        src={p.cover}
                        alt={`${p.name} output`}
                        width={cover.width}
                        height={cover.height}
                        sizes="(max-width: 1024px) 94vw, 540px"
                        className="max-h-[220px] w-auto max-w-full object-contain"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <span className="font-mono text-[11px] text-accent">{p.context}</span>
                      <span className="font-mono text-[11px] text-faint">{p.year}</span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-semibold leading-snug transition-colors group-hover/proj:text-accent">
                      {p.name}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.blurb}</p>

                    {lead && (
                      <p className="mt-4 font-mono text-sm text-ink">
                        <span className="text-accent">{lead.value}</span>{' '}
                        <span className="text-faint">{lead.label.toLowerCase()}</span>
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 4).map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                      {p.tags.length > 4 && (
                        <span className="self-center font-mono text-[10px] text-faint">
                          +{p.tags.length - 4}
                        </span>
                      )}
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                      Read the full account
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/proj:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </>
  );
}
