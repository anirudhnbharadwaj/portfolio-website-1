import type { Metadata } from 'next';

import { Section, Reveal, Tag, MetricGrid, ArrowLink, Prose } from '@/components/ui/Primitives';
import FigureCard from '@/components/ui/FigureCard';
import { research, researchSectionMeta } from '@/lib/content/research';
import type { FigureType } from '@/lib/types/research';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Continuous diffeomorphic registration, anisotropy and topology, and the VISTA benchmark. Full accounts including the results that went against the hypothesis.',
};

/**
 * The papers, laid out the way a paper is laid out.
 *
 * Figures used to be collected into one strip at the end, which meant a reader
 * met every claim with no evidence and then a wall of evidence attached to no
 * claim. Each finding now carries the figure that supports it, alternating
 * sides so the page has a rhythm rather than a single ragged column.
 *
 * The old two by two grid also paired a long findings list against a short
 * learnings list, so the right hand column ran out early and left a tall blank.
 * The two are separated now and the short ones share a row.
 */
export default function WorkPage() {
  return (
    <>
      <Section
        eyebrow="Work"
        title={researchSectionMeta.title}
        lead={researchSectionMeta.subtitle}
        className="pb-4"
      />

      {research.map((r, idx) => {
        const byId = new Map(r.figures.map((f) => [f.src, f]));
        const approachFig = r.approachFigure ? byId.get(r.approachFigure) : undefined;

        const findingFig = (i: number): FigureType | undefined => {
          const src = r.findingFigures?.[i];
          return src ? byId.get(src) : undefined;
        };

        // whatever is left after the claims have taken theirs
        const used = new Set(
          [r.approachFigure, ...(r.findingFigures ?? [])].filter(Boolean) as string[]
        );
        const remaining = r.figures.filter((f) => !used.has(f.src));

        return (
          <article
            key={r.id}
            id={r.id}
            className={idx % 2 === 1 ? 'border-y border-line bg-sunken' : ''}
          >
            <div className="container-page scroll-mt-24 py-12 md:py-16">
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

              {/* the question, then the approach beside the architecture */}
              <Reveal className="mt-14">
                <h3 className="font-display text-xl font-semibold">The question</h3>
                <Prose blocks={r.problem} className="mt-3 max-w-prose" />
              </Reveal>

              <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
                <Reveal>
                  <h3 className="font-display text-xl font-semibold">The approach</h3>
                  <Prose blocks={r.approach} className="mt-3" />
                </Reveal>
                {approachFig && (
                  <Reveal variant="right" delay={0.06} className="lg:sticky lg:top-24">
                    <FigureCard
                      figure={approachFig}
                      priority
                      sizes="(max-width: 1024px) 94vw, 520px"
                    />
                  </Reveal>
                )}
              </div>

              {/* every claim next to the picture that evidences it */}
              <Reveal className="mt-16">
                <h3 className="font-display text-xl font-semibold">What I found</h3>
              </Reveal>

              <div className="mt-6 space-y-10">
                {r.findings.map((claim, i) => {
                  const fig = findingFig(i);
                  const flip = i % 2 === 1;

                  if (!fig) {
                    return (
                      <Reveal key={claim.slice(0, 32)}>
                        <p className="prose-body max-w-prose">{claim}</p>
                      </Reveal>
                    );
                  }

                  return (
                    <div
                      key={claim.slice(0, 32)}
                      className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12"
                    >
                      <Reveal
                        variant={flip ? 'right' : 'left'}
                        className={flip ? 'lg:order-2' : undefined}
                      >
                        <p className="prose-body">{claim}</p>
                      </Reveal>
                      <Reveal
                        variant={flip ? 'left' : 'right'}
                        delay={0.06}
                        className={flip ? 'lg:order-1' : undefined}
                      >
                        <FigureCard figure={fig} sizes="(max-width: 1024px) 94vw, 520px" />
                      </Reveal>
                    </div>
                  );
                })}
              </div>

              {/* the two short blocks share a row, so neither leaves a tall gap */}
              <div className="mt-16 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
                <Reveal>
                  <h3 className="font-display text-xl font-semibold">What I learned</h3>
                  <Prose blocks={r.learnings} className="mt-3" />
                </Reveal>

                {r.honesty && (
                  <Reveal delay={0.06}>
                    <div className="card h-full p-6 md:p-7">
                      <p className="eyebrow">Scope, and what is still open</p>
                      <Prose blocks={r.honesty} className="mt-4" />
                    </div>
                  </Reveal>
                )}
              </div>

              {remaining.length > 0 && (
                <Reveal className="mt-16">
                  <h3 className="mb-5 font-display text-xl font-semibold">Further figures</h3>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {remaining.map((f) => (
                      <FigureCard
                        key={f.src}
                        figure={f}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
                      />
                    ))}
                  </div>
                </Reveal>
              )}

              {r.links.length > 0 && (
                <Reveal className="mt-12">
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
        );
      })}
    </>
  );
}
