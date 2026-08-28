'use client';

import { cn } from '@/lib/utils/cn';

/**
 * The wordmark.
 *
 * Narasimha Bharadwaj is the surname, so the N is not a middle initial and the
 * full form should always be reachable. It expands on hover and on keyboard
 * focus, and the complete name is in the title and in the accessible label so
 * assistive technology and search engines get it either way.
 */
export default function FullName({
  className,
  expandedClassName,
  as: Tag = 'span',
}: {
  className?: string;
  /** width the expansion is allowed to grow into, in ch */
  expandedClassName?: string;
  as?: 'span' | 'h1';
}) {
  return (
    <Tag
      title="Anirudh Narasimha Bharadwaj"
      aria-label="Anirudh Narasimha Bharadwaj"
      className={cn('group/name', className)}
    >
      {/* Narasimha Bharadwaj is kept as one unbreakable unit, so when the line
          does have to wrap it breaks after Anirudh rather than splitting the
          surname across two lines. */}
      <span aria-hidden>
        Anirudh{' '}
        <span className="whitespace-nowrap">
          N
          <span
            className={cn(
              'inline-block max-w-0 overflow-hidden align-bottom opacity-0',
              'transition-all duration-300 ease-out',
              'group-hover/name:opacity-100 group-focus-visible/name:opacity-100',
              expandedClassName ??
                'group-hover/name:max-w-[8ch] group-focus-visible/name:max-w-[8ch]'
            )}
          >
            arasimha
          </span>{' '}
          Bharadwaj
        </span>
      </span>
    </Tag>
  );
}
