'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils/cn';

/**
 * A progress rail down the right edge.
 *
 * Every top level section on the page becomes a mark. The one you are reading
 * grows into a dash and names itself; the rest stay dots. It replaces guessing
 * from a scrollbar with knowing which of six or seven parts you are in, and it
 * doubles as navigation.
 *
 * Sections are read from the DOM rather than declared per page, so any page
 * that uses the Section primitive gets this for free and nothing goes stale.
 */

type Mark = { id: string; label: string };

/** Turn an id into something readable: 'why-a-doctorate' becomes 'Why a doctorate'. */
function labelFor(el: HTMLElement): string {
  const heading = el.querySelector('h1, h2, h3');
  const text = heading?.textContent?.trim();
  if (text && text.length <= 42) return text;
  if (text) return text.slice(0, 40).replace(/\s+\S*$/, '') + '…';
  const id = el.id.replace(/-/g, ' ');
  return id.charAt(0).toUpperCase() + id.slice(1);
}

export default function SectionRail() {
  const pathname = usePathname();
  const [marks, setMarks] = useState<Mark[]>([]);
  const [active, setActive] = useState<string>('');
  const io = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // let the route paint before measuring
    const t = setTimeout(() => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>('section[id], article[id]')
      ).filter((el) => el.offsetHeight > 180);

      setMarks(nodes.map((el) => ({ id: el.id, label: labelFor(el) })));
      setActive(nodes[0]?.id ?? '');

      io.current?.disconnect();
      // a band across the middle of the viewport decides what counts as current
      io.current = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]) setActive((visible[0].target as HTMLElement).id);
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.01, 0.5] }
      );
      nodes.forEach((n) => io.current?.observe(n));
    }, 120);

    return () => {
      clearTimeout(t);
      io.current?.disconnect();
    };
  }, [pathname]);

  const index = useMemo(() => marks.findIndex((m) => m.id === active), [marks, active]);

  if (marks.length < 3) return null;

  return (
    <nav
      aria-label="Sections on this page"
      className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ol className="pointer-events-auto flex flex-col items-end gap-2.5">
        {marks.map((m, i) => {
          const isActive = m.id === active;
          const isPast = index > -1 && i < index;
          return (
            <li key={m.id}>
              <a
                href={`#${m.id}`}
                aria-current={isActive ? 'true' : undefined}
                className="group flex items-center justify-end gap-2.5"
              >
                <span
                  className={cn(
                    'whitespace-nowrap rounded border border-line bg-elev px-2 py-1 font-mono text-[10px] leading-none shadow-sm transition-all duration-200',
                    isActive
                      ? 'text-accent opacity-100'
                      : 'text-muted opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100'
                  )}
                >
                  {m.label}
                </span>
                <span
                  className={cn(
                    'block rounded-full transition-all duration-300',
                    isActive
                      ? 'h-[3px] w-6 bg-accent'
                      : isPast
                        ? 'h-[3px] w-3 bg-accent/45 group-hover:w-5'
                        : 'h-[3px] w-2 bg-line-strong group-hover:w-4 group-hover:bg-accent/60'
                  )}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
