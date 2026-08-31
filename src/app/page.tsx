import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import Hero from '@/components/hero/Hero';
import { Section, Reveal, Tag, MetricGrid, ArrowLink, Prose } from '@/components/ui/Primitives';
import Carousel from '@/components/ui/Carousel';
import StackCarousel from '@/components/ui/StackCarousel';
import Marquee from '@/components/ui/Marquee';
import FigureCard from '@/components/ui/FigureCard';
import { research, nextDirection } from '@/lib/content/research';
import { projectDetails } from '@/lib/content/project-details';
import { notesByDate } from '@/lib/content/notes';
import { about, experience, skillGroups } from '@/lib/content/site';
import { originTeaser, currentlyDoing } from '@/lib/content/personal';

export default function HomePage() {
  const [queryphi, vista] = research;

  // one flat list of everything I actually use, for the ticker
  const toolbelt = skillGroups.flatMap((g) => g.items).filter((s) => s.length < 42);

  return (
    <>
      <Hero />

      {/* ---------------------------------------------- the problem, first */}
      {/* ---------------------------------------------------------- toolbelt
          Directly under the landing section rather than three quarters of the
          way down the page. It is the fastest answer to what this person
          actually works with, and it belongs before the argument, not after. */}
      <div className="border-y border-line bg-sunken py-14">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-5">What I work with</p>
          </Reveal>
        </div>
        <div className="space-y-3">
          <Marquee items={toolbelt.slice(0, Math.ceil(toolbelt.length / 2))} speed={62} />
          <Marquee items={toolbelt.slice(Math.ceil(toolbelt.length / 2))} speed={70} reverse />
        </div>
        <div className="container-page mt-6">
          <Reveal>
            <ArrowLink href="/about#skills">The full toolkit</ArrowLink>
          </Reveal>
        </div>
      </div>

      <Section id="overview" eyebrow="The question" title={about.title}>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <Prose blocks={about.paragraphs} className="max-w-prose" />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card overflow-hidden bg-white">
              <Image
                src="/images/figures/qualitative.webp"
                alt="Moving image, fixed image and the warped result"
                width={1210}
                height={392}
                sizes="(max-width: 1024px) 90vw, 420px"
                className="h-auto w-full object-contain"
              />
              <p className="border-t border-line bg-elev px-4 py-3 text-[13px] leading-relaxed text-muted">
                Two different people, and the smooth invertible map that carries one onto the other.
                What the map has to do in order to succeed is the difference between them.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ------------------------------------------------ QueryPhi, the answer */}
      <div className="border-y border-line bg-sunken">
        <Section
          id="queryphi"
          eyebrow={`${queryphi.venue} · ${queryphi.status.toLowerCase()} · first author`}
          title={queryphi.title}
          lead={queryphi.oneLiner}
        >
          <Reveal>
            <MetricGrid metrics={queryphi.metrics} />
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <Prose blocks={[about.method]} className="max-w-prose" />
              <div className="mt-6 flex flex-wrap gap-1.5">
                {queryphi.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <ArrowLink href="/work#queryphi" className="mt-7">
                The full account
              </ArrowLink>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card overflow-hidden bg-white">
                <Image
                  src="/images/figures/architecture.webp"
                  alt="QueryPhi architecture: encoder, correlation pyramid, modulated SIREN, scaling and squaring"
                  width={1700}
                  height={730}
                  sizes="(max-width: 1024px) 90vw, 560px"
                  className="h-auto w-full object-contain"
                />
                <p className="border-t border-line bg-elev px-4 py-3 text-[13px] leading-relaxed text-muted">
                  Encode, correspond, query, integrate, warp. The SIREN in the middle is the part
                  that makes the field a function rather than an array.
                </p>
              </div>
            </Reveal>
          </div>

          {/* four figures here, the full set on the work page, so the two
              pages do not restate each other */}
          <Reveal className="mt-14" variant="fade">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-semibold">Results at a glance</h3>
              <ArrowLink href="/work#queryphi" className="text-[13px]">
                All {queryphi.figures.length} figures
              </ArrowLink>
            </div>
            <Carousel
              ariaLabel="Selected figures from the QueryPhi paper"
              itemClassName="w-[86vw] sm:w-[440px]"
            >
              {queryphi.figures.slice(1, 5).map((f) => (
                <FigureCard key={f.src} figure={f} />
              ))}
            </Carousel>
          </Reveal>
        </Section>
      </div>

      {/* ------------------------------------------------- the open direction */}
      <Section id="next" eyebrow={nextDirection.eyebrow} title={nextDirection.title}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Prose blocks={nextDirection.paragraphs} className="max-w-prose" />
            <ArrowLink href="/work#queryphi" className="mt-7">
              The caveats in full
            </ArrowLink>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card overflow-hidden bg-white">
              <Image
                src="/images/figures/resolution-agnostic.webp"
                alt="Re-querying the trained field across output resolutions"
                width={1400}
                height={914}
                sizes="(max-width: 1024px) 90vw, 460px"
                className="h-auto w-full object-contain"
              />
              <p className="border-t border-line bg-elev px-4 py-3 text-[13px] leading-relaxed text-muted">
                The field can be re-queried at any output resolution once trained. Whether that
                also holds for anisotropic input sampling is the open question, and the paper
                says so rather than implying otherwise.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ------------------------------------------------------------- VISTA */}
      <div className="border-y border-line bg-sunken">
        <Section
          id="vista"
          eyebrow={`${vista.venue} · co-author`}
          title={vista.title}
          lead={vista.oneLiner}
        >
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
            <Reveal>
              <div className="card overflow-hidden bg-white">
                <Image
                  src="/images/projects/vista-teaser.webp"
                  alt="VISTA compared against existing spatio-temporal benchmarks"
                  width={1500}
                  height={752}
                  sizes="(max-width: 1024px) 90vw, 560px"
                  className="h-auto w-full object-contain"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <Prose blocks={vista.findings.slice(0, 2)} className="max-w-prose" />
              <div className="mt-5 flex flex-wrap gap-4">
                <ArrowLink href="https://arxiv.org/abs/2605.01391" external>
                  arXiv 2605.01391
                </ArrowLink>
                <ArrowLink href="https://aaparcedo.github.io/VISTA/" external>
                  Project page
                </ArrowLink>
                <ArrowLink href="/work#vista">My contribution</ArrowLink>
              </div>
            </Reveal>
          </div>
        </Section>
      </div>

      {/* ---------------------------------------------------------- projects */}
      <Section
        id="projects"
        eyebrow="Projects"
        title="Things I built along the way"
        lead="Course work, challenge entries and implementations written from scratch. Each one is here because it taught me something that shows up in the work above."
      >
        <Reveal>
          <StackCarousel
            ariaLabel="Selected projects"
            items={projectDetails.slice(0, 6).map((p) => (
              <article key={p.id} className="card overflow-hidden">
                <div className="grid gap-0 md:grid-cols-[1.05fr_1fr]">
                  {p.cover ? (
                    <div className="bg-white">
                      <Image
                        src={p.cover}
                        alt={`${p.name} output`}
                        width={1500}
                        height={800}
                        sizes="(max-width: 768px) 92vw, 480px"
                        className="h-full max-h-[300px] w-full object-contain p-2"
                      />
                    </div>
                  ) : (
                    <div className="grid-bg hidden place-items-center bg-sunken md:grid">
                      <span className="font-mono text-[11px] text-faint">{p.context}</span>
                    </div>
                  )}

                  <div className="flex flex-col p-6 md:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] text-accent">{p.context}</span>
                      <span className="font-mono text-[11px] text-faint">{p.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 4).map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-4 pt-5">
                      <ArrowLink href={`/projects/${p.id}`} className="text-[13px]">
                        Read the full account
                      </ArrowLink>
                      {p.links.slice(0, 1).map((l) => (
                        <ArrowLink key={l.url} href={l.url} external className="text-[13px]">
                          {l.label}
                        </ArrowLink>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          />
        </Reveal>

        <Reveal className="mt-8">
          <ArrowLink href="/projects">All {projectDetails.length} projects</ArrowLink>
        </Reveal>
      </Section>

      {/* ------------------------------------------------------------ writing */}
      <Section
        id="writing"
        eyebrow="Writing"
        title="Notes on the work"
        lead="Longer pieces on how the method came together, what the measurements said, and the experimental habits I picked up on the way."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {notesByDate.slice(0, 3).map((n, i) => (
            <Reveal key={n.id} delay={i * 0.07}>
              <Link href={n.externalUrl ?? `/notes/${n.id}`} className="card card-hover flex h-full flex-col p-6">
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
        <Reveal className="mt-8">
          <ArrowLink href="/notes">All {notesByDate.length} pieces</ArrowLink>
        </Reveal>
      </Section>

      {/* ------------------------------------------------------------- person */}
      <div className="border-y border-line bg-sunken">
        <Section id="about" eyebrow={originTeaser.eyebrow} title={originTeaser.title}>
          <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr]">
            <Reveal>
              <Prose blocks={originTeaser.paragraphs} className="max-w-prose" />
              <ArrowLink href="/about#origin" className="mt-7">
                More about me
              </ArrowLink>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="portrait card overflow-hidden">
                <Image
                  src="/images/headshot-grayscale.webp"
                  alt="Anirudh N Bharadwaj"
                  width={1800}
                  height={2250}
                  quality={92}
                  sizes="(max-width: 1024px) 70vw, 420px"
                  className="h-auto w-full object-cover"
                />
                <Image
                  src="/images/headshot-color.webp"
                  alt=""
                  aria-hidden
                  width={1800}
                  height={2250}
                  quality={92}
                  sizes="(max-width: 1024px) 70vw, 420px"
                  className="portrait-color h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] text-faint">Hover for colour.</p>
            </Reveal>
          </div>
        </Section>
      </div>

      {/* ---------------------------------------------------------- currently */}
      <Section id="currently" eyebrow="Currently" title="Where things stand">
        <ul className="grid gap-4 md:grid-cols-3">
          {currentlyDoing.map((c, i) => (
            <Reveal key={c.slice(0, 24)} delay={i * 0.07}>
              <li className="card h-full p-6 text-sm leading-relaxed text-muted">{c}</li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-6">
          <ol className="relative space-y-6 border-l border-line pl-6">
            {experience.slice(0, 3).map((e) => (
              <li key={e.org + e.period} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">{e.role}</h3>
                  <span className="font-mono text-[11px] text-faint">{e.period}</span>
                </div>
                <p className="text-sm text-accent">{e.org}</p>
              </li>
            ))}
          </ol>
          <ArrowLink href="/about#experience" className="mt-6">
            Full history
          </ArrowLink>
        </Reveal>

        <Reveal className="mt-14">
          <div className="card flex flex-col items-start justify-between gap-5 border-accent/30 p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold">
                Applying for PhD positions starting 2027
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Medical imaging, continuous and physically constrained representations, uncertainty,
                and reconstruction from incomplete measurements. Happy to share the manuscript.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded bg-accent-solid px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-solid-hover"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
