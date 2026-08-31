'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Client side collection.
 *
 * Records a page view per route, how long the page was actually visible, which
 * sections were read, and which links and buttons were used. Everything is best
 * effort: failures are swallowed so a blocked request never affects the page,
 * and a browser opt out signal stops collection entirely before anything is
 * sent.
 *
 * Time on page counts only while the tab is visible, so a page left open in a
 * background tab does not read as an hour of attention. It is sent with
 * sendBeacon where available, because a normal fetch started during unload is
 * not guaranteed to leave.
 */

function optedOut() {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { doNotTrack?: string; globalPrivacyControl?: boolean };
  return (
    nav.doNotTrack === '1' ||
    (typeof window !== 'undefined' &&
      (window as unknown as { doNotTrack?: string }).doNotTrack === '1') ||
    nav.globalPrivacyControl === true
  );
}

function send(payload: Record<string, unknown>) {
  if (optedOut()) return;
  try {
    const body = JSON.stringify(payload);
    // keepalive so an event fired during navigation still leaves the page
    void fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* analytics must never break the page */
  }
}

export default function Insights() {
  const pathname = usePathname();
  const seen = useRef<Set<string>>(new Set());

  // visible milliseconds on the current route
  const shown = useRef<number>(Date.now());
  const total = useRef(0);
  const sent = useRef(false);

  // one page view per route change
  useEffect(() => {
    if (!pathname) return;
    send({
      type: 'pageview',
      path: pathname,
      referrer: typeof document !== 'undefined' ? document.referrer : undefined,
    });
    seen.current = new Set();
  }, [pathname]);

  // how long this route was actually looked at
  useEffect(() => {
    if (!pathname) return;

    shown.current = Date.now();
    total.current = 0;
    sent.current = false;

    const bank = () => {
      if (shown.current) {
        total.current += Date.now() - shown.current;
        shown.current = 0;
      }
    };

    const report = () => {
      if (sent.current) return;
      bank();
      const seconds = Math.round(total.current / 1000);
      if (seconds < 2) return; // a bounce is not a reading session
      sent.current = true;
      const payload = JSON.stringify({ type: 'dwell', path: pathname, seconds });
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon('/api/track', new Blob([payload], { type: 'application/json' }));
          return;
        }
      } catch {
        /* fall through to the fetch below */
      }
      send({ type: 'dwell', path: pathname, seconds });
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        bank();
        report();
      } else if (!shown.current) {
        shown.current = Date.now();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', report);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', report);
      report(); // route change counts as leaving this page
    };
  }, [pathname]);

  // which sections were actually reached, reported once each per page
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets = document.querySelectorAll('section[id], article[id]');
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const id = (en.target as HTMLElement).id;
          if (!en.isIntersecting || !id || seen.current.has(id)) continue;
          seen.current.add(id);
          send({ type: 'section', path: pathname, label: id });
        }
      },
      { threshold: 0.45 }
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  // clicks on anything meaningful, described by where it goes
  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      const el = (ev.target as HTMLElement | null)?.closest('a, button');
      if (!el) return;

      let label = '';
      if (el instanceof HTMLAnchorElement) {
        const href = el.getAttribute('href') ?? '';
        if (href.startsWith('mailto:')) label = `mailto ${href.slice(7)}`;
        else if (href.startsWith('http')) label = `external ${new URL(href).hostname}`;
        else label = `link ${href}`;
        if (/\.pdf($|\?)/i.test(href)) {
          send({ type: 'download', path: pathname, label: href });
          return;
        }
      } else {
        label = `button ${el.getAttribute('aria-label') ?? el.textContent?.trim().slice(0, 60) ?? ''}`;
      }

      send({ type: 'click', path: pathname, label: label.slice(0, 160) });
    };

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [pathname]);

  return null;
}
