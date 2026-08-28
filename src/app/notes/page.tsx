import type { Metadata } from 'next';

import { Section, Reveal, Tag, Prose } from '@/components/ui/Primitives';
import { notes } from '@/lib/content/notes';

export const metadata: Metadata = {
  title: 'Notes',
  description:
    'Short written pieces on how the work actually gets done: testing your own claim, measuring what everyone else asserts, and reading a result honestly.',
};

export default function NotesPage() {
  return (
    <>
      <Section
        eyebrow="Notes"
        title="Writing"
        lead="Mostly about how the work actually gets done, and about the habits that make a result worth trusting."
        className="pb-2"
      >
        <nav aria-label="All notes" className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="card card-hover p-4"
            >
              <div className="flex items-center gap-3 font-mono text-[11px] text-faint">
                <span>{n.date}</span>
                <span>{n.readingTime}</span>
              </div>
              <p className="mt-2 font-display text-[15px] font-semibold leading-snug">{n.title}</p>
            </a>
          ))}
        </nav>
      </Section>

      {notes.map((n, idx) => (
        <article
          key={n.id}
          id={n.id}
          className={idx % 2 === 1 ? 'border-y border-line bg-sunken' : ''}
        >
          <div className="container-page scroll-mt-24 py-14 md:py-20">
            <Reveal className="mx-auto max-w-prose">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-faint">
                <span>{n.date}</span>
                <span>{n.readingTime}</span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
                {n.title}
              </h2>
              <p className="mt-4 font-display text-lg italic leading-relaxed text-accent">
                {n.hook}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {n.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>

              <div className="mt-8 border-t border-line pt-8">
                <Prose blocks={n.body} />
              </div>
            </Reveal>
          </div>
        </article>
      ))}
    </>
  );
}
