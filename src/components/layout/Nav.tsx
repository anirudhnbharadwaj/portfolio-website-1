'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

import ThemeToggle from './ThemeToggle';
import { navigation } from '@/lib/content/personal';
import { cn } from '@/lib/utils/cn';

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the mobile sheet whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled
          ? 'border-line bg-bg/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        {/* The N expands to Narasimha on hover: it is part of the surname, not
            a middle initial, so the full form should always be reachable. */}
        <Link
          href="/"
          title="Anirudh Narasimha Bharadwaj"
          aria-label="Anirudh Narasimha Bharadwaj, home"
          className="group font-display text-lg font-semibold tracking-tight transition-colors hover:text-accent"
        >
          Anirudh N
          <span
            aria-hidden
            className="inline-block max-w-0 overflow-hidden whitespace-nowrap align-bottom opacity-0 transition-all duration-300 ease-out group-hover:max-w-[8ch] group-hover:opacity-100 group-focus-visible:max-w-[8ch] group-focus-visible:opacity-100"
          >
            arasimha
          </span>{' '}
          Bharadwaj
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'rounded px-3 py-2 text-sm transition-colors',
                    isActive(item.href)
                      ? 'text-accent'
                      : 'text-muted hover:text-ink'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-1 flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent md:hidden"
            >
              {open ? <X className="h-[17px] w-[17px]" /> : <Menu className="h-[17px] w-[17px]" />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg md:hidden">
          <ul className="container-page flex flex-col py-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'block rounded px-2 py-3 text-sm',
                    isActive(item.href) ? 'text-accent' : 'text-muted'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
