import type { Metadata } from 'next';
import Image from 'next/image';
import { Sparkles, Gamepad2, Telescope } from 'lucide-react';

import { Section, Reveal, Tag, Prose } from '@/components/ui/Primitives';
import { about, education, skillGroups, experience } from '@/lib/content/site';
import { originStory, phdMotivation, astro, gaming } from '@/lib/content/personal';

export const metadata: Metadata = {
  title: 'About',
  description:
    'How I got from consciousness studies to deformable registration, why I want a PhD, what I still need to learn, and what I do when I am not looking at a loss curve.',
};

export default function AboutPage() {
  return (
    <>
      {/* portrait and the short version */}
      <Section className="pb-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <div className="portrait card overflow-hidden">
              <Image
                src="/images/headshot-duotone.webp"
                alt="Anirudh N Bharadwaj"
                width={1000}
                height={1250}
                sizes="(max-width: 1024px) 90vw, 400px"
                priority
                className="h-auto w-full object-cover"
              />
              <Image
                src="/images/headshot-color.webp"
                alt=""
                aria-hidden
                width={1000}
                height={1250}
                sizes="(max-width: 1024px) 90vw, 400px"
                className="portrait-color h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] text-faint">Hover for colour.</p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow">{originStory.eyebrow}</p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
              {originStory.title}
            </h1>
            <Prose blocks={originStory.paragraphs} className="mt-6 max-w-prose" />
          </Reveal>
        </div>
      </Section>

      {/* why a PhD */}
      <div className="border-y border-line bg-sunken">
        <Section eyebrow={phdMotivation.eyebrow} title={phdMotivation.title}>
          <Reveal>
            <Prose blocks={phdMotivation.paragraphs} className="max-w-prose" />
          </Reveal>

          <Reveal className="mt-12">
            <h3 className="font-display text-xl font-semibold">What I still need to learn</h3>
            <p className="prose-body mt-2 max-w-prose">
              Listed honestly. I would rather name the gaps than imply I have already closed them.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {phdMotivation.wantToLearn.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.05}>
                  <div className="card h-full p-5">
                    <div className="flex items-start gap-3">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <div>
                        <h4 className="font-display text-base font-semibold leading-snug">
                          {w.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Section>
      </div>

      {/* the professional narrative already written in site.ts */}
      <Section eyebrow="The work" title={about.title}>
        <Reveal>
          <Prose blocks={about.paragraphs} className="max-w-prose" />
        </Reveal>
      </Section>

      {/* astrophotography */}
      <div className="relative overflow-hidden border-y border-line bg-sunken">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-25" />
        <Section eyebrow={astro.eyebrow} title={astro.title} lead={astro.lead} className="relative">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <Prose blocks={astro.paragraphs} className="max-w-prose" />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card p-6">
                <Telescope className="h-5 w-5 text-accent" />
                <p className="mt-4 font-display text-lg font-semibold leading-snug">
                  Stacking is just averaging with better manners
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Signal adds coherently across frames. Noise adds in quadrature. That single fact
                  is why a hundred short exposures beat one long one, and it is the same reason a
                  registration result needs 115 paired cases rather than one striking example.
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  <Tag>Milky Way</Tag>
                  <Tag>Stacking</Tag>
                  <Tag>Calibration frames</Tag>
                  <Tag>Post processing</Tag>
                </div>
                <p className="mt-5 font-mono text-[11px] leading-relaxed text-faint">
                  {astro.note}
                </p>
              </div>
            </Reveal>
          </div>
        </Section>
      </div>

      {/* gaming */}
      <Section eyebrow={gaming.eyebrow} title={gaming.title}>
        <Reveal>
          <div className="card flex max-w-3xl items-start gap-4 p-6">
            <Gamepad2 className="mt-1 h-5 w-5 shrink-0 text-accent" />
            <div className="space-y-3">
              {gaming.body.map((b) => (
                <p key={b.slice(0, 20)} className="prose-body">
                  {b}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* education */}
      <div className="border-y border-line bg-sunken">
        <Section eyebrow="Education" title="Where I studied">
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.06}>
                <div className="card h-full p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold leading-snug">{e.degree}</h3>
                    <span className="font-mono text-[11px] text-faint">{e.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-accent">{e.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{e.detail}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.courses.map((c) => (
                      <Tag key={c}>{c}</Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>

      {/* experience, in full */}
      <Section eyebrow="Experience" title="In detail">
        <div className="space-y-8">
          {experience.map((e, i) => (
            <Reveal key={e.org + e.period} delay={Math.min(i * 0.05, 0.2)}>
              <article className="card p-6 md:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                  <span className="font-mono text-[11px] text-faint">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-accent">
                  {e.org}
                  {e.location ? `, ${e.location}` : ''}
                </p>
                <p className="prose-body mt-3 max-w-prose">{e.summary}</p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((p) => (
                    <li key={p.slice(0, 30)} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* skills */}
      <div className="border-t border-line bg-sunken">
        <Section eyebrow="Toolkit" title="What I work with">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={Math.min(i * 0.05, 0.25)}>
                <div className="card h-full p-5">
                  <h3 className="font-display text-base font-semibold">{g.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {g.items.map((it) => (
                      <li key={it} className="text-[13px] leading-relaxed text-muted">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
