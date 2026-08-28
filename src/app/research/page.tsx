import type { Metadata } from 'next';

import { Section, Reveal, Tag, MetricGrid, ArrowLink, Prose } from '@/components/ui/Primitives';
import Carousel from '@/components/ui/Carousel';
import FigureCard from '@/components/ui/FigureCard';
import { research, researchSectionMeta } from '@/lib/content/research';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'Continuous diffeomorphic registration, anisotropy and topology, and the VISTA benchmark. Full accounts including the results that went against the hypothesis.',
};

export default function ResearchPage() {
  return (
    <>
      <Section
        eyebrow="Research"
        title={researchSectionMeta.title}
        lead={researchSectionMeta.subtitle}
        className="pb-4"
      />

      {research.map((r, idx) => (
        <article
          key={r.id}
          id={r.id}
          className={idx % 2 === 1 ? 'border-y border-line bg-sunken' : ''}
        >
          <div className="container-page scroll-mt-24 py-16 md:py-20">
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

            <Reveal className="mt-9">
              <MetricGrid metrics={r.metrics} />
            </Reveal>

            <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
              <Reveal>
                <h3 className="font-display text-xl font-semibold">The problem</h3>
                <Prose blocks={r.problem} className="mt-3" />
              </Reveal>
              <Reveal delay={0.06}>
                <h3 className="font-display text-xl font-semibold">The approach</h3>
                <Prose blocks={r.approach} className="mt-3" />
              </Reveal>
              <Reveal>
                <h3 className="font-display text-xl font-semibold">What I found</h3>
                <Prose blocks={r.findings} className="mt-3" />
              </Reveal>
              <Reveal delay={0.06}>
                <h3 className="font-display text-xl font-semibold">What I learned</h3>
                <Prose blocks={r.learnings} className="mt-3" />
              </Reveal>
            </div>

            {r.honesty && (
              <Reveal className="mt-12">
                <div className="card border-correspond/35 bg-correspond/[0.05] p-6 md:p-8">
                  <p className="eyebrow text-correspond">What went against me</p>
                  <Prose blocks={r.honesty} className="mt-4 max-w-prose" />
                </div>
              </Reveal>
            )}

            {r.figures.length > 0 && (
              <Reveal className="mt-14">
                <h3 className="mb-5 font-display text-xl font-semibold">Figures</h3>
                <Carousel
                  ariaLabel={`Figures from ${r.name}`}
                  itemClassName="w-[86vw] sm:w-[440px]"
                >
                  {r.figures.map((f) => (
                    <FigureCard key={f.src} figure={f} />
                  ))}
                </Carousel>
              </Reveal>
            )}

            {r.links.length > 0 && (
              <Reveal className="mt-10">
                <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
                  {r.links.map((l) => (
                    <ArrowLink key={l.url} href={l.url} external={l.url.startsWith('http')}>
                      {l.label}
                    </ArrowLink>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </article>
      ))}
    </>
  );
}
