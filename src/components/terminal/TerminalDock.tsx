'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Terminal as TerminalIcon, X, Minus, CornerDownLeft } from 'lucide-react';

import { answerQuestion } from '@/lib/chat/engine';
import { suggestedQuestions } from '@/lib/chat/kb';
import { cn } from '@/lib/utils/cn';

type Line =
  | { kind: 'input'; text: string }
  | { kind: 'output'; text: string; tone?: 'normal' | 'accent' | 'dim' | 'warn' }
  | { kind: 'suggestions'; items: string[] };

// A hostname from the domain rather than from one project: a voxel is the unit
// everything here is ultimately measured in.
const PROMPT = 'anirudh@voxel:~$';

const BANNER = `Anirudh N Bharadwaj, terminal

Ask a question in plain English, or run a command.
Type 'help' for commands. Type 'exit' to close.`;

const HELP = `COMMANDS

  help              this list
  whoami            the short version
  work              papers and results
  projects          selected projects
  notes             written pieces
  skills            what I work with
  cv                open the curriculum vitae
  contact           how to reach me
  astro             astrophotography
  gaming            the off switch
  open <page>       navigate, e.g. open work
  theme             toggle light and dark
  clear             clear the screen
  exit              close the terminal

Anything that is not a command is treated as a question.`;

export default function TerminalDock() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState<Line[]>([
    { kind: 'output', text: BANNER, tone: 'dim' },
    { kind: 'suggestions', items: suggestedQuestions.slice(0, 4) },
  ]);

  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const push = useCallback((...l: Line[]) => setLines((prev) => [...prev, ...l]), []);

  // open from anywhere: the hero button dispatches this
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('open-terminal', onOpen);
    return () => window.removeEventListener('open-terminal', onOpen);
  }, []);

  // ctrl+k toggles, escape closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, busy]);

  const runCommand = useCallback(
    async (raw: string) => {
      const input = raw.trim();
      if (!input) return;

      push({ kind: 'input', text: input });
      setHistory((h) => [input, ...h].slice(0, 60));
      setHistIdx(-1);

      const [cmd, ...rest] = input.toLowerCase().split(/\s+/);
      const arg = rest.join(' ');

      const go = (path: string, label: string) => {
        push({ kind: 'output', text: `opening ${label}`, tone: 'accent' });
        router.push(path);
        setTimeout(() => setOpen(false), 320);
      };

      switch (cmd) {
        case 'help':
          return push({ kind: 'output', text: HELP });
        case 'clear':
          return setLines([]);
        case 'exit':
        case 'quit':
          return setOpen(false);
        case 'theme': {
          const next = resolvedTheme === 'dark' ? 'light' : 'dark';
          setTheme(next);
          return push({ kind: 'output', text: `theme set to ${next}`, tone: 'accent' });
        }
        case 'whoami':
          return push({
            kind: 'output',
            text: `Anirudh N Bharadwaj
Medical image analysis, University of Central Florida.
M.S. Computer Vision, GPA 3.91/4.00, graduating December 2026.

First author on QueryPhi, under review at NeurIPS 2026.
Co-author on VISTA, CVPR 2026 PVUW workshop.
Two years building ISO 13485 medical device software before graduate school.

Applying for PhD positions starting 2027.`,
          });
        case 'skills':
          return push({
            kind: 'output',
            text: `Registration      SVF, scaling and squaring, LDDMM, B-splines
Representations   SIREN, FiLM modulated implicit fields
Similarity        LNCC, MIND-SSC, NGF, mutual information
Frameworks        PyTorch, MONAI, Optuna, Weights and Biases
Statistics        subject level bootstrap, paired Wilcoxon, Holm,
                  Wilson intervals, trend and interaction tests
Infrastructure    Linux, SLURM job arrays, Docker, H100 and A100
Toolkits          FreeSurfer, ANTs, NiftyReg, SimpleITK

Full breakdown lives on the about page.`,
          });
        case 'work':
        case 'papers':
        case 'research':
          return go('/work', 'work');
        case 'projects':
          return go('/projects', 'projects');
        case 'notes':
          return go('/notes', 'notes');
        case 'contact':
          return go('/contact', 'contact');
        case 'astro':
        case 'gaming':
        case 'about':
          return go('/about', 'about');
        case 'cv':
        case 'resume':
          push({ kind: 'output', text: 'opening the curriculum vitae in a new tab', tone: 'accent' });
          window.open('/Anirudh_Bharadwaj_CV.pdf', '_blank', 'noopener');
          return;
        case 'open': {
          const map: Record<string, string> = {
            work: '/work',
            research: '/work',
            projects: '/projects',
            notes: '/notes',
            about: '/about',
            contact: '/contact',
            home: '/',
          };
          if (map[arg]) return go(map[arg], arg);
          return push({
            kind: 'output',
            text: `no page called "${arg}". try: work, projects, notes, about, contact`,
            tone: 'warn',
          });
        }
        case 'sudo':
          return push({
            kind: 'output',
            text: 'nice try. this terminal has exactly one user and he is busy reading Jacobian determinants.',
            tone: 'dim',
          });
        case 'ls':
          return push({
            kind: 'output',
            text: 'work/  projects/  notes/  about/  contact/  cv.pdf',
          });
        default:
          break;
      }

      // not a command, so treat it as a question
      setBusy(true);
      const local = answerQuestion(input);

      if (local.confident) {
        setBusy(false);
        push({ kind: 'output', text: local.answer });
        if (local.followUps.length) push({ kind: 'suggestions', items: local.followUps });
        return;
      }

      // low confidence: ask the server, which uses the live model when a key is
      // configured and otherwise returns the curated answer
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: input }),
        });
        const data = await res.json();
        setBusy(false);
        push({ kind: 'output', text: data?.reply ?? local.answer });
        if (local.followUps.length) push({ kind: 'suggestions', items: local.followUps });
      } catch {
        setBusy(false);
        push({ kind: 'output', text: local.answer });
      }
    },
    [push, resolvedTheme, router, setTheme]
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const v = value;
      setValue('');
      void runCommand(v);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      if (next >= 0 && history[next] !== undefined) {
        setHistIdx(next);
        setValue(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = histIdx - 1;
      setHistIdx(next);
      setValue(next >= 0 ? history[next] ?? '' : '');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open the terminal"
          className="group fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-line bg-elev px-4 py-3 shadow-lg transition-colors hover:border-accent/60"
        >
          <TerminalIcon className="h-4 w-4 text-accent" />
          <span className="hidden font-mono text-[12px] text-muted group-hover:text-ink sm:inline">
            ask me anything
          </span>
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint md:inline">
            ctrl k
          </kbd>
        </button>
      )}

      {open && (
        <div className="fixed inset-x-0 bottom-0 z-[80] flex justify-center p-0 sm:inset-auto sm:bottom-5 sm:right-5">
          <div className="flex h-[78vh] w-full flex-col overflow-hidden border border-line bg-sunken shadow-lg sm:h-[560px] sm:w-[520px] sm:rounded">
            <div className="flex items-center justify-between border-b border-line bg-elev px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-warp/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-correspond/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-encode/70" />
                <span className="ml-2 font-mono text-[11px] text-faint">terminal</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Clear"
                  onClick={() => setLines([])}
                  className="grid h-7 w-7 place-items-center rounded text-faint transition-colors hover:text-ink"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Close terminal"
                  onClick={() => setOpen(false)}
                  className="grid h-7 w-7 place-items-center rounded text-faint transition-colors hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 space-y-3 overflow-y-auto px-3 py-3 font-mono text-[12.5px] leading-relaxed scrollbar-thin scrollbar-track-transparent scrollbar-thumb-line"
            >
              {lines.map((line, i) => {
                if (line.kind === 'input') {
                  return (
                    <div key={i} className="flex gap-2">
                      <span className="shrink-0 text-accent">{PROMPT}</span>
                      <span className="text-ink">{line.text}</span>
                    </div>
                  );
                }
                if (line.kind === 'suggestions') {
                  return (
                    <div key={i} className="flex flex-wrap gap-1.5 pt-0.5">
                      {line.items.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void runCommand(q)}
                          className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-accent"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  );
                }
                return (
                  <pre
                    key={i}
                    className={cn(
                      'whitespace-pre-wrap break-words font-mono',
                      line.tone === 'accent' && 'text-accent',
                      line.tone === 'dim' && 'text-faint',
                      line.tone === 'warn' && 'text-correspond',
                      (!line.tone || line.tone === 'normal') && 'text-muted'
                    )}
                  >
                    {line.text}
                  </pre>
                );
              })}

              {busy && (
                <div className="flex items-center gap-2 text-faint">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
                  thinking
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-line bg-elev px-3 py-2.5">
              <span className="shrink-0 font-mono text-[12.5px] text-accent">{PROMPT}</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKeyDown}
                disabled={busy}
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal input"
                placeholder="ask a question, or type help"
                className="min-w-0 flex-1 bg-transparent font-mono text-[12.5px] text-ink outline-none placeholder:text-faint disabled:opacity-50"
              />
              <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-faint" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
