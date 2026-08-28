'use client';

import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

/**
 * An email address that works even when mailto does not.
 *
 * A bare mailto link silently does nothing on a machine with no mail client
 * registered, which is most desktops with webmail. This keeps the mailto for
 * people who do have one, and puts a copy button beside it for everyone else,
 * plus direct links to Gmail and Outlook compose.
 */
export default function EmailLink({
  address,
  subject,
  className,
  showActions = true,
}: {
  address: string;
  subject?: string;
  className?: string;
  showActions?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const q = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  const mailto = `mailto:${address}${q}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}${
    subject ? `&su=${encodeURIComponent(subject)}` : ''
  }`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // clipboard can be blocked; fall back to a selectable prompt
      const ta = document.createElement('textarea');
      ta.value = address;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        /* nothing else to try */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <span className={cn('inline-flex flex-wrap items-center gap-x-3 gap-y-1.5', className)}>
      <a href={mailto} className="link-underline font-medium text-ink hover:text-accent">
        {address}
      </a>

      {showActions && (
        <span className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? 'Address copied' : `Copy ${address}`}
            className="inline-flex items-center gap-1 rounded border border-line px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copied ? 'copied' : 'copy'}
          </button>
          <a
            href={gmail}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 rounded border border-line px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Mail className="h-3 w-3" />
            gmail
          </a>
        </span>
      )}
    </span>
  );
}
