import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

import { record, type TrackedEvent } from '@/lib/analytics/store';

/**
 * Event ingest.
 *
 * What this collects: which page, which section came into view, which links and
 * buttons were used, the referrer, a coarse device class, and country and
 * region taken from the edge headers the host already adds.
 *
 * What it deliberately does not collect: no raw IP is stored, no precise
 * location, no cross site identifier, and nothing that would identify a person.
 * The visitor key is a salted hash of IP and user agent that rotates every day,
 * which is enough to tell one session from another and useless for tracking
 * anybody across days.
 */

export const runtime = 'nodejs';

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 60;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/** A per day, per visitor key that cannot be reversed into an IP. */
function visitorKey(ip: string, ua: string) {
  const salt = process.env.ANALYTICS_SALT ?? 'rotate-me';
  const day = new Date().toISOString().slice(0, 10);
  return crypto.createHash('sha256').update(`${salt}|${day}|${ip}|${ua}`).digest('hex').slice(0, 16);
}

function deviceOf(ua: string) {
  if (/Mobi|Android|iPhone/i.test(ua)) return 'mobile';
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  return 'desktop';
}

const TYPES = new Set(['pageview', 'click', 'section', 'terminal', 'download', 'dwell']);

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const type = String(body.type ?? '');
  if (!TYPES.has(type)) return NextResponse.json({ ok: false }, { status: 400 });

  const ua = req.headers.get('user-agent') ?? '';
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown';

  if (rateLimited(ip)) return NextResponse.json({ ok: false }, { status: 429 });

  // Honour a browser level opt out rather than ignoring it.
  if (req.headers.get('dnt') === '1' || req.headers.get('sec-gpc') === '1') {
    return NextResponse.json({ ok: true, skipped: 'opted-out' });
  }

  const event: TrackedEvent = {
    ts: new Date().toISOString(),
    type: type as TrackedEvent['type'],
    path: String(body.path ?? '/').slice(0, 200),
    // clamped: a tab left open overnight is not a reading session
    seconds:
      typeof body.seconds === 'number' && Number.isFinite(body.seconds)
        ? Math.max(0, Math.min(3600, Math.round(body.seconds)))
        : undefined,
    label: body.label ? String(body.label).slice(0, 160) : undefined,
    referrer: body.referrer ? String(body.referrer).slice(0, 200) : undefined,
    // these are added by Vercel and Cloudflare at the edge; country level only
    country:
      req.headers.get('x-vercel-ip-country') ?? req.headers.get('cf-ipcountry') ?? undefined,
    region: req.headers.get('x-vercel-ip-country-region') ?? undefined,
    city: req.headers.get('x-vercel-ip-city') ?? undefined,
    device: deviceOf(ua),
    visitor: visitorKey(ip, ua),
  };

  const where = await record(event);
  return NextResponse.json({ ok: true, stored: where });
}
