import { NextRequest, NextResponse } from 'next/server';

import { answerQuestion } from '@/lib/chat/engine';
import { kb } from '@/lib/chat/kb';

/**
 * Optional live chat route.
 *
 * Dormant by default. It only calls the Anthropic API when ANTHROPIC_API_KEY is
 * set in the environment; otherwise it returns the curated retrieval answer, so
 * the site works identically with no key and no cost.
 *
 * To enable:
 *   1. set ANTHROPIC_API_KEY in the Vercel project environment
 *   2. set NEXT_PUBLIC_CHAT_MODE=claude
 */

export const runtime = 'nodejs';

const MODEL = 'claude-sonnet-5';
const MAX_INPUT_CHARS = 600;

// naive in-memory rate limit. Vercel may run several instances, so this is a
// speed bump against casual abuse rather than a hard guarantee.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const SYSTEM_PROMPT = `You are the assistant on Anirudh N Bharadwaj's research portfolio site.

Answer questions about his work using ONLY the facts in the reference block below.

Hard rules:
- Never invent or estimate a number. If a figure is not in the reference block, say you do not have it.
- If asked something the reference block does not cover, say so plainly and point to anirudhbharadwaj13@gmail.com.
- Be direct and concise. Two or three short paragraphs at most.
- Do not use em dashes.
- When his work lost a comparison or a claim was retracted, report that as readily as the wins. That honesty is the point of the site.
- Write in plain prose. No markdown headings, no bullet lists.

REFERENCE BLOCK
${kb.map((e) => `[${e.id}]\n${e.answer}`).join('\n\n')}
END REFERENCE BLOCK`;

export async function POST(req: NextRequest) {
  let message = '';
  try {
    const body = await req.json();
    message = typeof body?.message === 'string' ? body.message.slice(0, MAX_INPUT_CHARS) : '';
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  if (!message.trim()) {
    return NextResponse.json({ error: 'empty message' }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // no key configured: serve the curated answer, which is the default deployment
  if (!apiKey) {
    return NextResponse.json({ reply: answerQuestion(message).answer, source: 'curated' });
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown';

  if (rateLimited(ip)) {
    return NextResponse.json({ reply: answerQuestion(message).answer, source: 'curated-ratelimited' });
  }

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 600,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: message }],
      }),
    });

    if (!res.ok) throw new Error(`anthropic ${res.status}`);

    const data = await res.json();
    const reply = data?.content?.[0]?.text;
    if (typeof reply !== 'string' || !reply.trim()) throw new Error('empty completion');

    return NextResponse.json({ reply, source: 'live' });
  } catch {
    // any failure degrades to the curated answer rather than an error state
    return NextResponse.json({ reply: answerQuestion(message).answer, source: 'curated-fallback' });
  }
}
