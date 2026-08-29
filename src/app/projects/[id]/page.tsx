import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { Reveal, Tag, ArrowLink, Metric } from '@/components/ui/Primitives';
import FigureCard from '@/components/ui/FigureCard';
import { projectDetails } from '@/lib/content/project-details';

export function generateStaticParams() {
  return projectDetails.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = projectDetails.find((x) => x.id === id);
  if (!p) return { title: 'Projects' };
  return { title: p.name, description: p.blurb };
}

/**
 * One project in full.
 *
 * The figures sit beside the claim they belong to rather than being collected
 * into a strip at the end, which is how a paper does it and the only way a
 * picture actually supports a sentence.
 */
export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = projectDetails.find((x) => x.id === id);
  if (!p) notFound();

  const i = projectDetails.findIndex((x) => x.id === id);
  const next = projectDetails[(i + 1) % projectDetails.length];

  const [first, second, ...rest] = p.gallery ?? [];

  return (
    <article className="container-page py-14 md:py-20">
      <Reveal>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All projects
        </Link>

        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3">
          <span className="font-mono text-[12px] text-accent">{p.context}</span>
          <span className="font-mono text-[12px] text-faint">{p.year}</span>
        </div>

        <h1 className="mt-2 max-w-3xl font-display text-3xl font-semibold leading-tight md:text-4xl">
          {p.name}
        </h1>

        <p className="prose-body mt-4 max-w-prose text-[17px]">{p.blurb}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Reveal>

      {p.metrics && p.metrics.length > 0 && (
        <Reveal className="mt-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {p.metrics.map((m) => (
              <Metric key={m.label} metric={m} />
            ))}
          </div>
        </Reveal>
      )}

      {/* question and approach share a row with the first figure, so the picture
          arrives while the claim it illustrates is still on screen */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <Reveal className="space-y-8">
          <section>
            <h2 className="eyebrow">The question</h2>
            <p className="prose-body mt-2.5">{p.problem}</p>
          </section>
          <section>
            <h2 className="eyebrow">Approach</h2>
            <p className="prose-body mt-2.5">{p.approach}</p>
          </section>
        </Reveal>

        {first && (
          <Reveal variant="right" delay={0.06}>
            <FigureCard figure={first} sizes="(max-width: 1024px) 94vw, 520px" priority />
          </Reveal>
        )}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        {second && (
          <Reveal variant="left">
            <FigureCard figure={second} sizes="(max-width: 1024px) 94vw, 520px" />
          </Reveal>
        )}

        <Reveal className="space-y-8" delay={0.06}>
          <section>
            <h2 className="eyebrow">Outcome</h2>
            <p className="prose-body mt-2.5">{p.outcome}</p>
          </section>
          <section>
            <h2 className="eyebrow">What it taught me</h2>
            <p className="prose-body mt-2.5">{p.learning}</p>
          </section>
        </Reveal>
      </div>

      {rest.length > 0 && (
        <Reveal className="mt-12">
          <h2 className="eyebrow">More output</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((f) => (
              <FigureCard
                key={f.src}
                figure={f}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
              />
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
        <div className="flex flex-wrap gap-5">
          {p.links.map((l) => (
            <ArrowLink key={l.url} href={l.url} external={l.url.startsWith('http')}>
              {l.label}
            </ArrowLink>
          ))}
        </div>

        {next && next.id !== p.id && (
          <Link
            href={`/projects/${next.id}`}
            className="group inline-flex items-baseline gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            Next: {next.name}
            <ArrowRight className="h-3.5 w-3.5 shrink-0 translate-y-0.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </Reveal>
    </article>
  );
}
