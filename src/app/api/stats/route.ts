import { NextRequest, NextResponse } from 'next/server';

import { readAll, backend, type TrackedEvent } from '@/lib/analytics/store';

/**
 * Read the collected events back as a summary.
 *
 * Guarded by ANALYTICS_TOKEN, passed either as ?token= or as a bearer header.
 * Without that variable set the endpoint refuses outright rather than defaulting
 * to open, so an unconfigured deployment never leaks its own analytics.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function tally<T extends string | undefined>(rows: T[], limit = 20) {
  const c = new Map<string, number>();
  for (const r of rows) {
    if (!r) continue;
    c.set(r, (c.get(r) ?? 0) + 1);
  }
  return [...c.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}

export async function GET(req: NextRequest) {
  const expected = process.env.ANALYTICS_TOKEN;
  if (!expected) {
    return NextResponse.json(
      { error: 'ANALYTICS_TOKEN is not configured, so this endpoint stays closed.' },
      { status: 503 }
    );
  }

  const supplied =
    req.nextUrl.searchParams.get('token') ??
    req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');

  if (supplied !== expected) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const events: TrackedEvent[] = await readAll();
  const since = req.nextUrl.searchParams.get('since');
  const rows = since ? events.filter((e) => e.ts >= since) : events;

  const views = rows.filter((e) => e.type === 'pageview');
  const clicks = rows.filter((e) => e.type === 'click');
  const sections = rows.filter((e) => e.type === 'section');

  const byDay = new Map<string, number>();
  for (const e of views) {
    const d = e.ts.slice(0, 10);
    byDay.set(d, (byDay.get(d) ?? 0) + 1);
  }

  return NextResponse.json({
    backend: backend(),
    totals: {
      events: rows.length,
      pageviews: views.length,
      clicks: clicks.length,
      uniqueVisitorDays: new Set(rows.map((e) => e.visitor)).size,
    },
    mostVisited: tally(views.map((e) => e.path)),
    mostClicked: tally(clicks.map((e) => e.label)),
    sectionsRead: tally(sections.map((e) => e.label)),
    countries: tally(rows.map((e) => e.country)),
    cities: tally(rows.map((e) => e.city)),
    devices: tally(rows.map((e) => e.device)),
    referrers: tally(views.map((e) => e.referrer)),
    pageviewsByDay: [...byDay.entries()].sort().map(([day, count]) => ({ day, count })),
    note:
      'Coarse location comes from edge headers the host adds. No IP address is stored and the visitor key rotates daily.',
  });
}
