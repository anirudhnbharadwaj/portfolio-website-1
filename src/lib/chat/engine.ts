import { fallbackAnswer, kb, KbEntry } from './kb';

const STOP = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'do', 'does', 'did', 'of', 'to', 'in',
  'on', 'for', 'with', 'and', 'or', 'but', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him',
  'his', 'her', 'them', 'this', 'that', 'these', 'those', 'can', 'could', 'would', 'should', 'will',
  'about', 'tell', 'what', 'how', 'why', 'when', 'where', 'which', 'who', 'please', 'your',
]);

/** crude but effective stemmer for the handful of suffixes that matter here */
function stem(word: string): string {
  return word
    .replace(/(ations|ation|ings|ing|ies|ied|es|ed|s)$/i, (m) => (word.length - m.length >= 4 ? '' : m))
    .toLowerCase();
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map(stem)
    .filter(Boolean);
}

function scoreEntry(query: string, tokens: string[], entry: KbEntry): number {
  const q = query.toLowerCase().trim();
  let score = 0;

  // exact or near-exact trigger phrase is a strong signal
  for (const trigger of entry.triggers) {
    const t = trigger.toLowerCase();
    if (q === t) return 1000;
    if (q.includes(t)) score += 40 + t.length / 4;
    else if (t.includes(q) && q.length > 4) score += 20;
  }

  // token overlap against triggers
  const triggerTokens = new Set(entry.triggers.flatMap((t) => tokenize(t)));
  for (const tok of tokens) {
    if (triggerTokens.has(tok)) score += 6;
  }

  // weighted keywords
  const keywordStems = new Set(entry.keywords.map((k) => stem(k.toLowerCase())));
  for (const tok of tokens) {
    if (keywordStems.has(tok)) score += 14;
  }

  return score;
}

export type ChatReply = {
  answer: string;
  matched: string | null;
  followUps: string[];
  confident: boolean;
};

export function answerQuestion(query: string): ChatReply {
  const trimmed = query.trim();
  if (!trimmed) {
    return { answer: fallbackAnswer, matched: null, followUps: [], confident: false };
  }

  const tokens = tokenize(trimmed);
  let best: KbEntry | null = null;
  let bestScore = 0;

  for (const entry of kb) {
    const s = scoreEntry(trimmed, tokens, entry);
    if (s > bestScore) {
      bestScore = s;
      best = entry;
    }
  }

  // threshold tuned so that vague questions fall through to the honest fallback
  if (!best || bestScore < 14) {
    return { answer: fallbackAnswer, matched: null, followUps: [], confident: false };
  }

  return {
    answer: best.answer,
    matched: best.id,
    followUps: best.followUps ?? [],
    confident: bestScore >= 30,
  };
}
