'use client';

import { Github, Linkedin, Mail, FileText } from 'lucide-react';

import { siteMeta } from '@/lib/content/site';

/**
 * A quiet column of links down the left gutter, mirroring the section rail on
 * the right.
 *
 * The wide layouts had a large empty margin on both sides and all the contact
 * routes buried in the footer. This puts them within reach from anywhere on the
 * page and gives the left edge something to hold, without adding a block to the
 * reading column. Below xl it is hidden, because there is no spare gutter and
 * the footer already carries the same links.
 */

const links = [
  { href: siteMeta.github, label: 'GitHub', Icon: Github, external: true },
  { href: siteMeta.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
  { href: `mailto:${siteMeta.email}`, label: siteMeta.email, Icon: Mail, external: false },
  { href: siteMeta.cv, label: 'Curriculum Vitae', Icon: FileText, external: true },
];

export default function SocialRail() {
  return (
    <div className="pointer-events-none fixed bottom-0 left-5 z-40 hidden xl:block">
      <ul className="pointer-events-auto flex flex-col items-center gap-4">
        {links.map(({ href, label, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className="block text-faint transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          </li>
        ))}
        {/* the line the icons hang from, which is what makes it read as a rail
            rather than as four loose glyphs */}
        <li aria-hidden className="mt-2 h-24 w-px bg-line-strong" />
      </ul>
    </div>
  );
}
