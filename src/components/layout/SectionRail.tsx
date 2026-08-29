'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils/cn';

/**
 * A progress rail down the right edge.
 *
 * Every top level section becomes a mark; the one being read is filled and
 * lengthened. Hovering a mark slides its name in and takes it away again on
 * leave, so the rail stays quiet until it is asked a question.
 *
 * Sections are read from the DOM rather than declared per page, so any page
 * built from the Section primitive gets this for free and nothing goes stale.
 *
 * Which section is current is computed from scroll position rather than from an
 * IntersectionObserver. The observer version had two failure modes that both
 * showed up as a rail pointing at the wrong thing: at the bottom of the page
 * there is no scroll left, so a short final section sits below the middle band
 * and never becomes current, leaving the rail stuck one short of the end; and
 * in the gap between two sections nothing intersects the band at all, so the
 * rail kept whatever it was last told, which could be several sections stale.
 * Reading positions directly has neither problem and is cheap enough on a
 * frame-throttled scroll listener.
 */

type Mark = { id: string; label: string };

/** Turn a section into something readable, preferring its own heading. */
function labelFor(el: HTMLElement): string {
  const heading = el.querySelector('h1, h2, h3');
  const text = heading?.textContent?.trim();
  if (text && text.length <= 40) return text;
  if (text) return text.slice(0, 38).replace(/\s+\S*$/, '') + '…';
  const id = el.id.replace(/-/g, ' ');
  return id.charAt(0).toUpperCase() + id.slice(1);
}

export default function SectionRail() {
  const pathname = usePathname();
  const [marks, setMarks] = useState<Mark[]>([]);
  const [active, setActive] = useState<string>('');
  const nodes = useRef<HTMLElement[]>([]);
  const frame = useRef(0);

  /** The section the reader is actually in, from geometry alone. */
  const recompute = useCallback(() => {
    const list = nodes.current;
    if (!list.length) return;

    const doc = document.documentElement;
    // the ends are unambiguous and the page cannot scroll past them
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
      setActive(list[list.length - 1].id);
      return;
    }
    if (window.scrollY <= 4) {
      setActive(list[0].id);
      return;
    }

    // otherwise: the last section that has begun above the reading line, which
    // leaves no gaps because every position on the page has one
    const line = window.scrollY + window.innerHeight * 0.42;
    let current = list[0];
    for (const el of list) {
      if (el.offsetTop <= line) current = el;
      else break;
    }
    setActive(current.id);
  }, []);

  const onScroll = useCallback(() => {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      recompute();
    });
  }, [recompute]);

  useEffect(() => {
    const t = setTimeout(() => {
      const found = Array.from(
        document.querySelectorAll<HTMLElement>('section[id], article[id]')
      ).filter((el) => el.offsetHeight > 180);

      nodes.current = found;
      setMarks(found.map((el) => ({ id: el.id, label: labelFor(el) })));
      recompute();
    }, 120);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(t);
      if (frame.current) cancelAnimationFrame(frame.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname, recompute, onScroll]);

  const index = useMemo(() => marks.findIndex((m) => m.id === active), [marks, active]);

  if (marks.length < 3) return null;

  return (
    <nav
      aria-label="Sections on this page"
      className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ol className="pointer-events-auto flex flex-col items-end">
        {marks.map((m, i) => {
          const isActive = m.id === active;
          const isPast = index > -1 && i < index;
          return (
            <li key={m.id} className="group/mark flex items-center justify-end">
              <a
                href={`#${m.id}`}
                aria-label={m.label}
                aria-current={isActive ? 'page' : undefined}
                className="flex items-center justify-end gap-3 py-[7px] pl-3"
              >
                {/* The name arrives on hover and leaves again, rather than
                    sitting permanently over the page the rail overlaps. */}
                <span
                  aria-hidden
                  className={cn(
                    'pointer-events-none max-w-0 translate-x-2 overflow-hidden whitespace-nowrap rounded',
                    'border border-line/70 bg-elev/90 px-0 py-0 text-[11px] leading-none text-ink opacity-0 shadow-sm backdrop-blur',
                    'transition-all duration-300 ease-out',
                    'group-hover/mark:max-w-[16rem] group-hover/mark:translate-x-0 group-hover/mark:px-2.5 group-hover/mark:py-1.5 group-hover/mark:opacity-100',
                    'group-focus-within/mark:max-w-[16rem] group-focus-within/mark:translate-x-0 group-focus-within/mark:px-2.5 group-focus-within/mark:py-1.5 group-focus-within/mark:opacity-100'
                  )}
                >
                  {m.label}
                </span>

                {/* A short stroke rather than a dot: it reads as a position on a
                    scale, and the read section is the one that is filled. */}
                <span
                  className={cn(
                    'block h-[2px] rounded-full transition-all duration-300 ease-out',
                    isActive
                      ? 'w-7 bg-accent'
                      : isPast
                        ? 'w-4 bg-accent/40 group-hover/mark:w-6 group-hover/mark:bg-accent/70'
                        : 'w-2.5 bg-line-strong group-hover/mark:w-6 group-hover/mark:bg-accent/70'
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
