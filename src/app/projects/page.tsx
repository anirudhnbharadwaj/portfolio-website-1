import type { Metadata } from 'next';

import { Section, Reveal, Tag, ArrowLink, Metric } from '@/components/ui/Primitives';
import { projectDetails } from '@/lib/content/project-details';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Segmentation, histopathology, foundation model adaptation and classical image processing. Each project with the problem, the approach, the outcome and the lesson.',
};

export default function ProjectsPage() {
  return (
    <Section
      eyebrow="Projects"
      title="Things I built to learn something"
      lead="Course work, challenge entries and side investigations, listed with what each one actually taught me rather than only what it scored."
    >
      <div className="space-y-6">
        {projectDetails.map((p, i) => (
          <Reveal key={p.id} delay={Math.min(i * 0.05, 0.25)}>
            <article id={p.id} className="card scroll-mt-24 p-6 md:p-8">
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

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div>
                  <p className="eyebrow">Problem</p>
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

              <p className="mt-6 border-l-2 border-accent/60 bg-accent-soft/30 py-3 pl-4 pr-3 text-sm leading-relaxed text-ink">
                <span className="font-semibold">What it taught me. </span>
                {p.learning}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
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
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
