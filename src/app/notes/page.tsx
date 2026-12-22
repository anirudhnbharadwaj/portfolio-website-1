import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

import { Section, RevealGroup, Tag } from '@/components/ui/Primitives';
import { notesByDate } from '@/lib/content/notes';

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Short pieces on medical imaging research: what drives accuracy in registration, certifying generated MRI, efficient vision transformers, and experiments that explain a result.',
};

/**
 * An index, not a stack.
 *
 * Every piece used to be printed in full on this page, one after another, so
 * arriving meant a very long scroll past six essays to find the one you wanted.
 * Each now has its own page and this lists them, which makes reading a choice
 * rather than the default.
 */
export default function NotesPage() {
  return (
    <Section
      eyebrow="Notes"
        as="h1"
      title="Writing"
      lead="Mostly about how the work actually gets done, and about the habits that make a result worth trusting."
    >
      <RevealGroup className="grid gap-5 md:grid-cols-2" variant="up" stagger={0.05}>
        {notesByDate.map((n) => {
          const external = Boolean(n.externalUrl);
          const inner = (
            <>
              <div className="flex items-center gap-3 font-mono text-[11px] text-faint">
                <span>{n.date}</span>
                <span aria-hidden>·</span>
                <span>{n.readingTime}</span>
              </div>

              <h2 className="mt-2.5 font-display text-xl font-semibold leading-snug transition-colors group-hover/note:text-accent">
                {n.title}
              </h2>

              <p className="prose-body mt-2.5 text-[15px]">{n.hook}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {n.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                {external ? (n.externalLabel ?? 'Read it') : 'Read it'}
                {external ? (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/note:translate-x-0.5" />
                )}
              </span>
            </>
          );

          const cls =
            'card card-hover group/note flex h-full flex-col p-6 md:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60';

          return external ? (
            <a
              key={n.id}
              href={n.externalUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={cls}
            >
              {inner}
            </a>
          ) : (
            <Link key={n.id} href={`/notes/${n.id}`} className={cls}>
              {inner}
            </Link>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
