'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import FigureCard from '@/components/ui/FigureCard';
import { cn } from '@/lib/utils/cn';
import type { MetricType } from '@/lib/types/research';

/* ------------------------------------------------------------------ reveal */

/** The entrances available to sections and cards. */
const VARIANTS = {
  up: { hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -26 }, shown: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 26 }, shown: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.955 }, shown: { opacity: 1, scale: 1 } },
  /** a slight lift and unrotate, which suits cards in a grid */
  tilt: {
    hidden: { opacity: 0, y: 22, rotateX: 7 },
    shown: { opacity: 1, y: 0, rotateX: 0 },
  },
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
} as const;

export type RevealVariant = keyof typeof VARIANTS;

export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      style={variant === 'tilt' ? { perspective: 900 } : undefined}
      initial="hidden"
      whileInView="shown"
      variants={VARIANTS[variant]}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered children. Each child animates in a beat after the last, which
 * reads far better than every card in a grid appearing at once.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  variant = 'tilt',
}: {
  children: React.ReactNode[];
  className?: string;
  stagger?: number;
  variant?: RevealVariant;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-50px' }}
      variants={{ shown: { transition: { staggerChildren: stagger } } }}
    >
      {children.map((child, i) => (
        <motion.div
          key={i}
          variants={VARIANTS[variant]}
          transition={{ duration: 0.5, ease: [0.2, 0.7, 0.3, 1] }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ----------------------------------------------------------------- section */

export function Section({
  eyebrow,
  title,
  lead,
  children,
  className,
  id,
  /**
   * Heading level for the title. Defaults to h2 because most sections sit
   * inside a page that already has an h1, but the top section of a page is
   * that page's h1 and has to say so.
   */
  as: Heading = 'h2',
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
  as?: 'h1' | 'h2';
}) {
  return (
    // scroll-mt keeps an anchored section clear of the sticky header
    <section id={id} className={cn('container-page scroll-mt-20 py-16 md:py-24', className)}>
      {(eyebrow || title || lead) && (
        <Reveal className="mb-10 max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && (
            <Heading className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
              {title}
            </Heading>
          )}
          {lead && <p className="prose-body mt-4 text-[1.05rem]">{lead}</p>}
        </Reveal>
      )}
      {children}
    </section>
  );
}

/* --------------------------------------------------------------------- tag */

export function Tag({
  children,
  tone = 'default',
}: {
  children: React.ReactNode;
  tone?: 'default' | 'accent' | 'warn';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] leading-5',
        tone === 'accent' && 'border-accent/40 bg-accent-soft text-accent',
        tone === 'warn' && 'border-correspond/40 text-correspond',
        tone === 'default' && 'border-line text-muted'
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ metric */

export function Metric({ metric }: { metric: MetricType }) {
  return (
    <div className="rounded border border-line bg-elev p-4">
      <p
        className={cn(
          'font-display text-2xl font-semibold leading-none',
          metric.highlight ? 'text-accent' : 'text-ink'
        )}
      >
        {metric.value}
      </p>
      <p className="mt-2 text-[13px] font-medium leading-snug text-ink">{metric.label}</p>
      {metric.detail && (
        <p className="mt-1 text-xs leading-snug text-faint">{metric.detail}</p>
      )}
    </div>
  );
}

export function MetricGrid({ metrics }: { metrics: MetricType[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {metrics.map((m) => (
        <Metric key={m.label} metric={m} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ arrows */

export function ArrowLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    'group inline-flex items-center gap-1.5 text-sm font-medium text-accent',
    className
  );
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/* ------------------------------------------------------------------ prose */

/**
 * Renders the authored paragraph arrays. A leading '## ' is a subheading and a
 * leading '> ' is a pull quote, matching the convention in the content files.
 */
/**
 * Inline marks for prose blocks: `**bold**`, `*italic*` and `[text](https://...)`.
 *
 * Deliberately this small. A full markdown parser would pull a dependency and
 * a runtime cost onto text that is authored in this repo by one person, and
 * the three marks below are the only ones any of it uses. Anything unmatched is
 * left as literal text rather than silently swallowed.
 */
export function emphasize(text: string, key: number) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https:\/\/[^)\s]+\))/g);
  return parts.map((part, i) => {
    const link = /^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/.exec(part);
    if (link) {
      return (
        <a
          key={`${key}-${i}`}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-4"
        >
          {link[1]}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${key}-${i}`} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={`${key}-${i}`}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export function Prose({ blocks, className }: { blocks: string[]; className?: string }) {
  return (
    <div className={cn('space-y-4', className)}>
      {blocks.map((block, i) => {
        if (block.startsWith('## ')) {
          return (
            <h3
              key={i}
              className="pt-4 font-display text-xl font-semibold leading-snug text-ink"
            >
              {emphasize(block.slice(3), i)}
            </h3>
          );
        }
        if (block.startsWith('> ')) {
          return (
            <blockquote
              key={i}
              className="border-l-2 border-accent bg-accent-soft/40 py-3 pl-5 pr-4 font-display text-lg italic leading-relaxed text-ink"
            >
              {emphasize(block.slice(2), i)}
            </blockquote>
          );
        }
        // '!fig src | caption | alt' places a figure in the running text
        if (block.startsWith('!fig ')) {
          const [src, caption, alt] = block.slice(5).split('|').map((s) => s.trim());
          return (
            <div key={i} className="py-3">
              <FigureCard
                figure={{ src, caption, alt: alt ?? caption }}
                sizes="(max-width: 768px) 92vw, 680px"
              />
            </div>
          );
        }
        return (
          <p key={i} className="prose-body">
            {emphasize(block, i)}
          </p>
        );
      })}
    </div>
  );
}
