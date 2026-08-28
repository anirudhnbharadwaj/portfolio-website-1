import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import type { ResearchType } from '@/lib/types/research';
import { Tag } from '@/components/ui/Primitives';

export default function ResearchCard({ item }: { item: ResearchType }) {
  return (
    <Link
      href={`/research#${item.id}`}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
        <Image
          src={item.cover}
          alt={`${item.name} results figure`}
          fill
          sizes="(max-width: 640px) 86vw, 420px"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="accent">{item.status}</Tag>
          <span className="font-mono text-[11px] text-faint">{item.venue}</span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold leading-snug">{item.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.oneLiner}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.slice(0, 4).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent">
          Read the full account
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
