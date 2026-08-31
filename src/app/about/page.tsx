import type { Metadata } from 'next';
import Image from 'next/image';
import { Gamepad2, Telescope, Check, Clapperboard, Mountain } from 'lucide-react';

import { Section, Reveal, RevealGroup, Tag, Prose } from '@/components/ui/Primitives';
import AstroGallery from '@/components/ui/AstroGallery';
import { education, skillGroups, experience } from '@/lib/content/site';
import { originStory, phdMotivation, astro, gaming, anime, travel } from '@/lib/content/personal';

export const metadata: Metadata = {
  title: 'About',
  description:
    'How I got from consciousness to deformable registration, why I want a doctorate, what I am learning next, and what I do away from a loss curve.',
};

export default function AboutPage() {
  return (
    <>
      {/* ------------------------------------------------------------ origin */}
      <Section id="origin" className="pb-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <Reveal variant="left">
            <div className="portrait card overflow-hidden">
              <Image
                src="/images/headshot-grayscale.webp"
                alt="Anirudh Narasimha Bharadwaj"
                width={1800}
                height={2250}
                quality={92}
                sizes="(max-width: 1024px) 90vw, 400px"
                priority
                className="h-auto w-full object-cover"
              />
              <Image
                src="/images/headshot-color.webp"
                alt=""
                aria-hidden
                width={1800}
                height={2250}
                quality={92}
                sizes="(max-width: 1024px) 90vw, 400px"
                className="portrait-color h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] text-faint">Hover for colour.</p>
          </Reveal>

          <Reveal variant="right" delay={0.08}>
            <p className="eyebrow">{originStory.eyebrow}</p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
              {originStory.title}
            </h1>
            <Prose blocks={originStory.paragraphs} className="mt-6 max-w-prose" />
          </Reveal>
        </div>
      </Section>

      {/* ------------------------------------------------------- why a PhD */}
      <div className="border-y border-line bg-sunken">
        <Section id="doctorate" eyebrow={phdMotivation.eyebrow} title={phdMotivation.title}>
          {/* Two balanced columns rather than one prose measure. max-w-prose
              in a full width section left the right half of the page empty,
              which is the same fault the work page had. */}
          <Reveal>
            <Prose
              blocks={phdMotivation.paragraphs}
              className="lg:columns-2 lg:gap-x-12"
            />
          </Reveal>

          <div id="learning" className="mt-14 scroll-mt-24">
            <Reveal>
              <h3 className="font-display text-xl font-semibold">What I am learning next</h3>
              <p className="prose-body mt-2 max-w-prose">
                Named plainly, so it is clear where I am heading rather than only where I have been.
              </p>
            </Reveal>

            <RevealGroup className="mt-6 grid gap-4 md:grid-cols-2" variant="tilt">
              {phdMotivation.wantToLearn.map((w) => (
                <div key={w.title} className="card card-hover h-full p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                      <Check className="h-3 w-3" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold leading-snug">
                        {w.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </RevealGroup>
          </div>
        </Section>
      </div>

      {/* -------------------------------------------------------- education */}
      <Section id="education" eyebrow="Education" title="Where I studied">
        <RevealGroup className="grid gap-6 md:grid-cols-2" variant="scale">
          {education.map((e) => (
            <div key={e.degree} className="card h-full p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold leading-snug">{e.degree}</h3>
                <span className="font-mono text-[11px] text-faint">{e.period}</span>
              </div>
              {e.url ? (
                <a
                  href={e.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 inline-block text-sm text-accent underline-offset-4 transition-colors hover:underline"
                >
                  {e.org}
                </a>
              ) : (
                <p className="mt-1 text-sm text-accent">{e.org}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-muted">{e.detail}</p>
              <p className="eyebrow mt-5">Coursework</p>
              <ul className="mt-2 space-y-1.5">
                {e.courses.map((c) => (
                  <li key={c} className="flex gap-2.5 text-[13px] leading-relaxed text-muted">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </RevealGroup>
      </Section>

      {/* ------------------------------------------------------- experience */}
      <div className="border-y border-line bg-sunken">
        <Section id="experience" eyebrow="Experience" title="Where I have worked">
          <div className="space-y-8">
            {experience.map((e, i) => (
              <Reveal key={e.org + e.period} variant="up" delay={Math.min(i * 0.05, 0.2)}>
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
                      <li
                        key={p.slice(0, 30)}
                        className="flex gap-3 text-sm leading-relaxed text-muted"
                      >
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
      </div>

      {/* ----------------------------------------------------------- skills */}
      <Section
        id="skills"
        eyebrow="Toolkit"
        title="What I work with"
        lead="Grouped by what it is for rather than by how often it appears on a job posting."
      >
        <RevealGroup
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          variant="scale"
          stagger={0.05}
        >
          {skillGroups.map((g) => (
            <div key={g.title} className="card card-hover h-full p-5">
              <h3 className="font-display text-base font-semibold">{g.title}</h3>
              <ul className="mt-3 space-y-2">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[13px] leading-relaxed text-muted">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </RevealGroup>
      </Section>

      {/* ------------------------------------------------------------ astro */}
      <div className="relative overflow-hidden border-y border-line bg-sunken">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-25" />
        <Section
          id="astrophotography"
          eyebrow={astro.eyebrow}
          title={astro.title}
          lead={astro.lead}
          className="relative"
        >
          <Reveal variant="scale">
            <AstroGallery />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal variant="left">
              <Prose blocks={astro.paragraphs} className="max-w-prose" />
            </Reveal>
            <Reveal variant="right" delay={0.08}>
              <div className="card p-6">
                <Telescope className="h-5 w-5 text-accent" />
                <p className="mt-4 font-display text-lg font-semibold leading-snug">
                  Stacking is averaging with better manners
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Signal adds coherently across frames while noise adds in quadrature. That single
                  fact is why a hundred short exposures beat one long one, and it is the same reason
                  a claim about registration accuracy rests on 115 paired cases rather than one
                  striking example.
                </p>
                <p className="eyebrow mt-6">Processed in</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Tag tone="accent">Adobe Lightroom</Tag>
                  <Tag tone="accent">Photoshop</Tag>
                  <Tag tone="accent">Premiere Pro</Tag>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Tag>Milky Way</Tag>
                  <Tag>Stacking</Tag>
                  <Tag>Calibration frames</Tag>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>
      </div>

      {/* ------------------------------------------------------ off the clock
          Three things rather than one, side by side rather than stacked, so
          this reads as a person with a life instead of a single apologetic
          paragraph about video games. */}
      <Section
        id="gaming"
        eyebrow="Also true"
        title="Away from the desk"
        lead="Where the thinking happens when nothing is being graded."
      >
        <RevealGroup className="grid gap-5 lg:grid-cols-3" variant="up" stagger={0.06}>
          {[
            { icon: Gamepad2, ...gaming },
            { icon: Clapperboard, ...anime },
            { icon: Mountain, ...travel },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="card card-hover flex h-full flex-col p-6">
              <Icon className="h-5 w-5 shrink-0 text-accent" />
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{title}</h3>
              <div className="mt-3 space-y-3">
                {body.map((b) => (
                  <p key={b.slice(0, 24)} className="text-sm leading-relaxed text-muted">
                    {b}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </RevealGroup>
      </Section>
    </>
  );
}
