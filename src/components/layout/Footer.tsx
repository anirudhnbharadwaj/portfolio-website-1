import { Github, Linkedin, Mail, FileText } from 'lucide-react';

import { siteMeta } from '@/lib/content/site';
import FullName from '@/components/ui/FullName';
import EmailLink from '@/components/ui/EmailLink';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line bg-sunken">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.6fr_1fr]">
        <div>
          <FullName className="block font-display text-lg font-semibold" />
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Deep learning for 3D medical imaging: registration, generative MRI enhancement and
            efficient foundation models. M.S. in Computer Vision, University of Central Florida,
            2026. Open to PhD positions and research roles in 2027.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href={siteMeta.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={siteMeta.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteMeta.email}`}
              aria-label="Email"
              className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={siteMeta.cv}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Curriculum Vitae"
              className="grid h-9 w-9 place-items-center rounded border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <FileText className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* The navigation lives in the header and in the section rail, so a
            third copy of it here was only taking up room. What is left is the
            one thing a footer is genuinely useful for: how to reach me. */}
        <div className="md:justify-self-end">
          <p className="eyebrow">Reach me</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <EmailLink address={siteMeta.email} showActions={false} />
            </li>
            <li>
              <EmailLink address={siteMeta.academicEmail} showActions={false} />
            </li>
          </ul>
        </div>
      </div>

      {/* Both halves on one unbroken line. The terminal launcher is pinned to
          the bottom right corner, so instead of reserving a column of right
          padding for it the row simply sits above it: the launcher stands 68
          pixels tall from the bottom edge and this padding clears that, which
          hands the full width back to the text. The switch point is the measured
          width at which both halves fit, not a stock breakpoint. Below that the two halves stack,
          each still on its own single line. */}
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 pb-24 text-[11px] text-faint min-[1140px]:flex-row min-[1140px]:items-center min-[1140px]:justify-between min-[1140px]:gap-6">
          <p className="min-[1140px]:whitespace-nowrap">
            {year} {siteMeta.name}. Built with Next.js and Tailwind.
          </p>
          <p className="font-mono leading-relaxed min-[1140px]:whitespace-nowrap min-[1140px]:text-right">
            Every number comes from a real run, stated the way the manuscripts and reports state it.
          </p>
        </div>
      </div>
    </footer>
  );
}
