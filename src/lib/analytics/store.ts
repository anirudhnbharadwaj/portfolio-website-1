import fs from 'fs';
import path from 'path';

/**
 * Event store.
 *
 * Locally this appends newline delimited JSON to .data/events.ndjson, which is
 * enough to develop against and to read back with the stats endpoint.
 *
 * On Vercel the filesystem is read only and per invocation, so a file store
 * silently loses everything. If KV_REST_API_URL and KV_REST_API_TOKEN are set
 * the same events go to Vercel KV instead, which is the supported path in
 * production. With neither configured the writes become no-ops rather than
 * throwing, so the site never breaks because analytics is unavailable.
 */

export type TrackedEvent = {
  ts: string;
  type: 'pageview' | 'click' | 'section' | 'terminal' | 'download' | 'dwell';
  path: string;
  label?: string;
  /** seconds spent with the page visible, sent once when it is left */
  seconds?: number;
  referrer?: string;
  /** coarse only: country and region, never a precise position */
  country?: string;
  region?: string;
  city?: string;
  device?: string;
  /** a rotating per day hash, so repeat visits group without identifying anyone */
  visitor?: string;
};

// Vercel KV moved to the Marketplace and is now Upstash behind the scenes, so
// which pair of names gets injected depends on how the store was connected.
// Accepting both means a correctly connected database is never ignored because
// of naming, which would show up only as analytics silently recording nothing.
const KV_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const KV_KEY = 'portfolio:events';

// process.cwd() is wherever the server happened to be launched from, which is
// not necessarily the project, so allow it to be pinned explicitly.
const FILE =
  process.env.ANALYTICS_FILE ?? path.join(process.cwd(), '.data', 'events.ndjson');
const MAX_RETURNED = 5000;

function fileAppend(e: TrackedEvent) {
  try {
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.appendFileSync(FILE, JSON.stringify(e) + '\n', 'utf8');
    return true;
  } catch {
    return false;
  }
}

async function kvPush(e: TrackedEvent) {
  const res = await fetch(`${KV_URL}/rpush/${KV_KEY}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${KV_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([JSON.stringify(e)]),
  });
  return res.ok;
}

export async function record(e: TrackedEvent): Promise<'kv' | 'file' | 'dropped'> {
  if (KV_URL && KV_TOKEN) {
    try {
      if (await kvPush(e)) return 'kv';
    } catch {
      /* fall through to the file */
    }
  }
  return fileAppend(e) ? 'file' : 'dropped';
}

export async function readAll(): Promise<TrackedEvent[]> {
  if (KV_URL && KV_TOKEN) {
    try {
      const res = await fetch(`${KV_URL}/lrange/${KV_KEY}/0/${MAX_RETURNED - 1}`, {
        headers: { Authorization: `Bearer ${KV_TOKEN}` },
      });
      if (res.ok) {
        const j = await res.json();
        const rows: string[] = j?.result ?? [];
        return rows
          .map((r) => {
            try {
              return JSON.parse(r) as TrackedEvent;
            } catch {
              return null;
            }
          })
          .filter((x): x is TrackedEvent => x !== null);
      }
    } catch {
      /* fall through to the file */
    }
  }

  try {
    const raw = fs.readFileSync(FILE, 'utf8');
    return raw
      .split('\n')
      .filter(Boolean)
      .slice(-MAX_RETURNED)
      .map((l) => {
        try {
          return JSON.parse(l) as TrackedEvent;
        } catch {
          return null;
        }
      })
      .filter((x): x is TrackedEvent => x !== null);
  } catch {
    return [];
  }
}

export function backend(): string {
  if (KV_URL && KV_TOKEN) return 'vercel-kv';
  return 'file';
}
