'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { cn } from '@/lib/utils/cn';
import type { MetricType } from '@/lib/types/research';

/* ------------------------------------------------------------------ reveal */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.3, 1] }}
    >
      {children}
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
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('container-page py-16 md:py-24', className)}>
      {(eyebrow || title || lead) && (
        <Reveal className="mb-10 max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && (
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
              {title}
            </h2>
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
              {block.slice(3)}
            </h3>
          );
        }
        if (block.startsWith('> ')) {
          return (
            <blockquote
              key={i}
              className="border-l-2 border-accent bg-accent-soft/40 py-3 pl-5 pr-4 font-display text-lg italic leading-relaxed text-ink"
            >
              {block.slice(2)}
            </blockquote>
          );
        }
        return (
          <p key={i} className="prose-body">
            {block}
          </p>
        );
      })}
    </div>
  );
}
