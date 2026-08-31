import type { Metadata } from 'next';
import { Github, Linkedin, Mail, FileText, MapPin } from 'lucide-react';

import { Section, Reveal, Tag } from '@/components/ui/Primitives';
import EmailLink from '@/components/ui/EmailLink';
import { siteMeta } from '@/lib/content/site';
import { nowStatus } from '@/lib/content/personal';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch about PhD positions, collaboration, or the QueryPhi manuscript.',
};

const emails = [
  {
    label: 'Email',
    address: siteMeta.email,
    note: 'The fastest way to reach me. I reply to everything that is not automated.',
  },
  {
    label: 'Academic email',
    address: siteMeta.academicEmail,
    note: 'University of Central Florida.',
  },
];

const profiles = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'anirudhnbharadwaj',
    href: siteMeta.github,
    note: 'Course projects, challenge entries and classical image processing implementations.',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'anirudhnbharadwaj',
    href: siteMeta.linkedin,
    note: 'For anything that belongs on a professional network.',
  },
];

export default function ContactPage() {
  return (
    <Section
      eyebrow="Contact"
      as="h1"
      title="Get in touch"
      lead="I am applying for PhD positions starting 2027, and I am glad to talk about the work with anyone who is interested in it."
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          {emails.map((e, i) => (
            <Reveal key={e.label} delay={i * 0.05}>
              <div className="card flex items-start gap-4 p-5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded border border-line text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wide text-faint">
                    {e.label}
                  </span>
                  <EmailLink
                    address={e.address}
                    subject={
                      e.address === siteMeta.email ? 'Hello from your site' : undefined
                    }
                    className="mt-1 break-words"
                  />
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-muted">
                    {e.note}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}

          {profiles.map((c, i) => (
            <Reveal key={c.label} delay={(i + 2) * 0.05}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer noopener"
                className="card card-hover flex items-start gap-4 p-5"
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded border border-line text-accent">
                  <c.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wide text-faint">
                    {c.label}
                  </span>
                  <span className="mt-0.5 block break-words font-medium text-ink">{c.value}</span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-muted">{c.note}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="space-y-6">
          <Reveal>
            <div className="card border-accent/30 bg-accent-soft/25 p-6">
              <p className="eyebrow">Status</p>
              <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                {nowStatus.value}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{nowStatus.seeking}</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4 text-accent" />
                {siteMeta.location}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <Tag tone="accent">Open to relocation</Tag>
                <Tag>Graduating December 2026</Tag>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card p-6">
              <p className="eyebrow">Documents</p>
              <a
                href={siteMeta.cv}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-3 inline-flex items-center gap-2 rounded border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
              >
                <FileText className="h-4 w-4" />
                Curriculum Vitae
              </a>
              <p className="mt-4 text-[13px] leading-relaxed text-muted">
                The QueryPhi preprint has been submitted to arXiv and is still being processed, so
                there is no public link yet. The full manuscript with its appendices, including the
                complete ablation and the statistical protocol, is available on request. Just ask.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
