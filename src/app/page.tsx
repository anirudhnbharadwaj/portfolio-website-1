import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import Hero from '@/components/hero/Hero';
import { Section, Reveal, Tag, MetricGrid, ArrowLink, Prose } from '@/components/ui/Primitives';
import Carousel from '@/components/ui/Carousel';
import FigureCard from '@/components/ui/FigureCard';
import ResearchCard from '@/components/research/ResearchCard';
import { research } from '@/lib/content/research';
import { projectDetails } from '@/lib/content/project-details';
import { notes } from '@/lib/content/notes';
import { experience } from '@/lib/content/site';
import { originStory, currentlyDoing } from '@/lib/content/personal';

export default function HomePage() {
  const lead = research[0];

  return (
    <>
      <Hero />

      {/* the origin story, because a publication list cannot carry it */}
      <Section eyebrow={originStory.eyebrow} title={originStory.title}>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <Prose blocks={originStory.paragraphs.slice(0, 4)} className="max-w-prose" />
            <ArrowLink href="/about" className="mt-6">
              The longer version
            </ArrowLink>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="portrait card overflow-hidden">
              <Image
                src="/images/headshot-duotone.webp"
                alt="Anirudh N Bharadwaj"
                width={1000}
                height={1250}
                sizes="(max-width: 1024px) 60vw, 360px"
                className="h-auto w-full object-cover"
                priority
              />
              <Image
                src="/images/headshot-color.webp"
                alt=""
                aria-hidden
                width={1000}
                height={1250}
                sizes="(max-width: 1024px) 60vw, 360px"
                className="portrait-color h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-faint">
              Hover for colour. Currently in Orlando, Florida.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* the lead paper, given the space it deserves */}
      <div className="border-y border-line bg-sunken">
        <Section
          eyebrow={`${lead.venue}, ${lead.status.toLowerCase()}`}
          title={lead.title}
          lead={lead.oneLiner}
        >
          <Reveal>
            <MetricGrid metrics={lead.metrics} />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="font-display text-xl font-semibold">The problem</h3>
              <Prose blocks={lead.problem.slice(0, 2)} className="mt-3" />
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="font-display text-xl font-semibold">What I built</h3>
              <Prose blocks={lead.approach.slice(0, 2)} className="mt-3" />
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <h3 className="mb-5 font-display text-xl font-semibold">Results, in figures</h3>
            <Carousel ariaLabel="Figures from the QueryPhi paper" itemClassName="w-[86vw] sm:w-[440px]">
              {lead.figures.map((f) => (
                <FigureCard key={f.src} figure={f} />
              ))}
            </Carousel>
          </Reveal>

          <Reveal className="mt-10">
            <ArrowLink href="/research">Read the full research account</ArrowLink>
          </Reveal>
        </Section>
      </div>

      {/* the differentiator */}
      {lead.honesty && (
        <Section eyebrow="The part most people leave out" title="What went wrong, and why I published it anyway">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <Prose blocks={lead.honesty} className="max-w-prose" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card border-accent/30 bg-accent-soft/30 p-6">
                <p className="eyebrow">Why this matters</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">
                  A benchmark number tells you what a model scored. A control that shares
                  everything except the one thing you are claiming credit for tells you whether
                  the claim is true. Those are different questions, and only the second one is
                  research.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Tag tone="warn">6 of 9 metrics lost</Tag>
                  <Tag tone="warn">8 components cut</Tag>
                  <Tag tone="accent">claim rescoped</Tag>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>
      )}

      {/* every research thread */}
      <div className="border-y border-line bg-sunken">
        <Section eyebrow="Research" title="Three threads" lead="Two first author papers and a benchmark contribution.">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {research.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.06}>
                <ResearchCard item={r} />
              </Reveal>
            ))}
          </div>
        </Section>
      </div>

      {/* projects */}
      <Section
        eyebrow="Projects"
        title="Things I built to learn something"
        lead="Course work, challenges and side investigations. Each one taught me a specific lesson that shows up in the research."
      >
        <Carousel ariaLabel="Selected projects" itemClassName="w-[86vw] sm:w-[400px]">
          {projectDetails.map((p) => (
            <article key={p.id} className="card card-hover flex h-full flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-accent">{p.context}</span>
                <span className="font-mono text-[11px] text-faint">{p.year}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.blurb}</p>
              <p className="mt-3 border-l-2 border-line pl-3 text-[13px] leading-relaxed text-faint">
                <span className="font-medium text-muted">What it taught me. </span>
                {p.learning}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.slice(0, 3).map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              {p.links.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-3 pt-5">
                  {p.links.map((l) => (
                    <ArrowLink key={l.url} href={l.url} external className="text-[13px]">
                      {l.label}
                    </ArrowLink>
                  ))}
                </div>
              )}
            </article>
          ))}
        </Carousel>

        <Reveal className="mt-8">
          <ArrowLink href="/projects">All projects</ArrowLink>
        </Reveal>
      </Section>

      {/* writing */}
      <div className="border-y border-line bg-sunken">
        <Section eyebrow="Notes" title="Writing" lead="Short pieces about research practice, mostly about being wrong usefully.">
          <div className="grid gap-6 md:grid-cols-3">
            {notes.slice(0, 3).map((n, i) => (
              <Reveal key={n.id} delay={i * 0.06}>
                <Link href={`/notes#${n.id}`} className="card card-hover flex h-full flex-col p-5">
                  <div className="flex items-center gap-3 font-mono text-[11px] text-faint">
                    <span>{n.date}</span>
                    <span>{n.readingTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{n.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{n.hook}</p>
                  <span className="mt-auto pt-5 text-sm font-medium text-accent">Read</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>

      {/* experience */}
      <Section eyebrow="Experience" title="Where I have worked">
        <ol className="relative space-y-8 border-l border-line pl-6">
          {experience.map((e, i) => (
            <Reveal key={e.org + e.period} delay={i * 0.05}>
              <li className="relative">
                <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{e.role}</h3>
                  <span className="font-mono text-[11px] text-faint">{e.period}</span>
                </div>
                <p className="text-sm text-accent">{e.org}</p>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{e.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* now */}
      <div className="border-t border-line bg-sunken">
        <Section eyebrow="Currently" title="What I am doing right now">
          <ul className="grid gap-4 md:grid-cols-3">
            {currentlyDoing.map((c, i) => (
              <Reveal key={c.slice(0, 20)} delay={i * 0.06}>
                <li className="card h-full p-5 text-sm leading-relaxed text-muted">{c}</li>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12">
            <div className="card flex flex-col items-start justify-between gap-5 border-accent/30 p-7 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Applying for PhD positions starting 2027
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  Medical image analysis, continuous representations, physics informed modelling
                  and uncertainty. Happy to share the full manuscript on request.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Get in touch
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </Section>
      </div>
    </>
  );
}
