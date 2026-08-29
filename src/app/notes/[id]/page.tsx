import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { Reveal, Tag, Prose } from '@/components/ui/Primitives';
import { notes } from '@/lib/content/notes';

/** Only the pieces that actually live here get a page; the linked essay does not. */
const local = notes.filter((n) => !n.externalUrl);

export function generateStaticParams() {
  return local.map((n) => ({ id: n.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const note = local.find((n) => n.id === id);
  if (!note) return { title: 'Writing' };
  return { title: note.title, description: note.hook };
}

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = local.find((n) => n.id === id);
  if (!note) notFound();

  const i = local.findIndex((n) => n.id === id);
  const next = local[(i + 1) % local.length];

  return (
    <article className="container-page py-14 md:py-20">
      <Reveal className="mx-auto max-w-prose">
        <Link
          href="/notes"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All writing
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] text-faint">
          <span>{note.date}</span>
          <span aria-hidden>·</span>
          <span>{note.readingTime}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
          {note.title}
        </h1>

        <p className="mt-4 font-display text-lg italic leading-relaxed text-accent">{note.hook}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {note.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-8 border-t border-line pt-8">
          <Prose blocks={note.body} />
        </div>

        {next && next.id !== note.id && (
          <nav className="mt-14 border-t border-line pt-6">
            <p className="eyebrow">Next</p>
            <Link
              href={`/notes/${next.id}`}
              className="group mt-2 inline-flex items-baseline gap-2 font-display text-lg font-semibold leading-snug transition-colors hover:text-accent"
            >
              {next.title}
              <ArrowRight className="h-4 w-4 shrink-0 translate-y-0.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </nav>
        )}
      </Reveal>
    </article>
  );
}
