'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';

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

  NAVIGATION            every one lands on the exact section
    work                the papers
    queryphi            QueryPhi in full
    vista               the VISTA benchmark
    next                where the work goes next
    projects            everything built along the way
    notes               writing
    about               how I got here
    doctorate           why a doctorate
    learning            what I am learning next
    education           degrees and coursework
    experience          roles
    skills              the toolkit
    astro               astrophotography
    gaming              the off switch
    contact             how to reach me
    home                back to the top

  INFORMATION
    whoami              the short version
    papers              publications with venues
    results             the headline numbers
    stack               languages, frameworks, tooling
    now                 what I am doing at the moment

  ACTIONS
    cv                  open the curriculum vitae
    email               copy the address
    github              open the profile
    open <name>         navigate, e.g. open gaming
    theme               toggle light and dark
    clear               clear the screen
    exit                close the terminal

Anything that is not a command is treated as a question.`;

/**
 * Where each name goes. Several land on a fragment rather than a page top, so
 * "gaming" arrives at the gaming section instead of the start of about.
 */
const DESTINATIONS: Record<string, { path: string; label: string }> = {
  home: { path: '/', label: 'home' },
  work: { path: '/work', label: 'the papers' },
  papers: { path: '/work', label: 'the papers' },
  research: { path: '/work', label: 'the papers' },
  queryphi: { path: '/work#queryphi', label: 'QueryPhi' },
  inrflow: { path: '/work#queryphi', label: 'QueryPhi' },
  vista: { path: '/work#vista', label: 'VISTA' },
  next: { path: '/#next', label: 'where this goes next' },
  projects: { path: '/projects', label: 'projects' },
  notes: { path: '/notes', label: 'writing' },
  writing: { path: '/notes', label: 'writing' },
  blog: { path: '/notes', label: 'writing' },
  about: { path: '/about#origin', label: 'about' },
  origin: { path: '/about#origin', label: 'how I got here' },
  doctorate: { path: '/about#doctorate', label: 'why a doctorate' },
  phd: { path: '/about#doctorate', label: 'why a doctorate' },
  learning: { path: '/about#learning', label: 'what I am learning next' },
  education: { path: '/about#education', label: 'education' },
  courses: { path: '/about#education', label: 'coursework' },
  experience: { path: '/about#experience', label: 'experience' },
  skills: { path: '/about#skills', label: 'the toolkit' },
  stack: { path: '/about#skills', label: 'the toolkit' },
  toolkit: { path: '/about#skills', label: 'the toolkit' },
  astro: { path: '/about#astrophotography', label: 'astrophotography' },
  astrophotography: { path: '/about#astrophotography', label: 'astrophotography' },
  stars: { path: '/about#astrophotography', label: 'astrophotography' },
  gaming: { path: '/about#gaming', label: 'gaming' },
  games: { path: '/about#gaming', label: 'gaming' },
  contact: { path: '/contact', label: 'contact' },
};

export default function TerminalDock() {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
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
        const [route, hash] = path.split('#');
        const here = window.location.pathname;

        if (hash && route === here) {
          // already on the page, so scroll rather than re-navigate, and keep the
          // address bar in step so the location is still shareable
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', `#${hash}`);
        } else {
          router.push(path);
          // the router does not always honour a fragment on a fresh route
          if (hash) {
            setTimeout(
              () => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }),
              420
            );
          }
        }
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
M.S. Computer Vision, GPA 3.889/4.00, graduating December 2026.

First author on QueryPhi, under review at NeurIPS 2026.
Co-author on VISTA, CVPR 2026 PVUW workshop.
Two years building ISO 13485 medical device software before graduate school.

Applying for PhD positions starting 2027.`,
          });
        case 'stack':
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
Imaging           Adobe Lightroom, Photoshop, Premiere Pro, FFmpeg
Languages         Python, MATLAB, C and C++, TypeScript, Bash

Type 'skills' to open the full toolkit.`,
          });

        case 'results':
          return push({
            kind: 'output',
            text: `QueryPhi, IXI atlas to subject, 115 paired cases

  Mean Dice           0.7726   highest of all ten methods
                               95% CI 0.769 to 0.776
  Nearest method      0.7534   TransMorph-bspl, p = 1.5e-8
  Boundary, HD95      1.653 mm
  Average rank        1.77     Friedman and Nemenyi, ten methods
  Parameters          5.51M    against 46.8M for the transformers
  Folded voxels       under 0.001 percent, near fold free

Zero shot on OASIS, no retraining
  Boundary, HD95      1.502 mm  best of the nine compared
  Retention           91 percent of the published in domain ceiling

Type 'queryphi' for the full account.`,
          });

        case 'papers':
          return push({
            kind: 'output',
            text: `QueryPhi: A Compact Pair-Conditioned Continuous-Query Model
for Diffeomorphic 3D Registration
  NeurIPS 2026, under review. First author.

VISTA: Video Interaction Spatio-Temporal Analysis Benchmark
  CVPR 2026, PVUW Workshop. Co-author.
  arXiv:2605.01391

Type 'work' for both in full, or 'results' for the numbers.`,
          });

        case 'now':
          return push({
            kind: 'output',
            text: `Finishing an M.S. in Computer Vision, graduating December 2026.
Teaching assistant for CAP 4453 Robot Vision at UCF.
Running the anisotropy study that follows QueryPhi.
Applying for PhD positions starting 2027.`,
          });

        case 'email':
        case 'mail': {
          const addr = 'anirudhbharadwaj13@gmail.com';
          void navigator.clipboard?.writeText(addr).catch(() => {});
          return push({
            kind: 'output',
            text: `${addr}\ncopied to the clipboard. 'contact' opens the page.`,
            tone: 'accent',
          });
        }

        case 'github':
          push({ kind: 'output', text: 'opening github.com/anirudhnbharadwaj', tone: 'accent' });
          window.open('https://github.com/anirudhnbharadwaj', '_blank', 'noopener');
          return;

        case 'cv':
        case 'resume':
          push({ kind: 'output', text: 'opening the curriculum vitae in a new tab', tone: 'accent' });
          window.open('/Anirudh_Bharadwaj_CV.pdf', '_blank', 'noopener');
          return;

        case 'open': {
          const dest = DESTINATIONS[arg];
          if (dest) return go(dest.path, dest.label);
          return push({
            kind: 'output',
            text: `no section called "${arg}". type 'help' for the list.`,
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
            text: `work/        queryphi  vista  next
projects/    nine of them, filterable
notes/       six pieces
about/       origin  doctorate  learning  education
             experience  skills  astro  gaming
contact/     email  github  linkedin
cv.pdf`,
          });

        case 'pwd':
          return push({ kind: 'output', text: window.location.pathname, tone: 'dim' });

        case 'date':
          return push({ kind: 'output', text: new Date().toString(), tone: 'dim' });

        default:
          break;
      }

      // a bare section name navigates, so 'gaming' lands on the gaming section
      // rather than being sent off to the answer engine
      {
        const dest = DESTINATIONS[cmd];
        if (dest) return go(dest.path, dest.label);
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
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Terminal"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="fixed inset-0 z-[80] grid place-items-center bg-black/45 p-0 backdrop-blur-sm animate-fade-in sm:p-6"
        >
          <div
            onMouseDown={(e) => e.stopPropagation()}
            className={cn(
              'flex w-full flex-col overflow-hidden bg-[#11161f] shadow-2xl ring-1 ring-white/10 transition-all duration-200',
              'sm:rounded-xl',
              zoomed
                ? 'h-full sm:h-[92vh] sm:w-[min(1100px,94vw)]'
                : 'h-full sm:h-[600px] sm:w-[min(720px,92vw)]'
            )}
          >
            {/* macOS style title bar: lights on the left, title centred */}
            <div className="relative flex h-10 shrink-0 items-center border-b border-white/10 bg-gradient-to-b from-[#2b313d] to-[#232833] px-3">
              <div className="group/lights flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Close terminal"
                  title="Close"
                  onClick={() => setOpen(false)}
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#ff5f57] text-[7px] font-bold leading-none text-black/60 ring-1 ring-black/20 transition hover:brightness-110"
                >
                  <span className="opacity-0 transition-opacity group-hover/lights:opacity-100">
                    &#10005;
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Clear the screen"
                  title="Clear"
                  onClick={() => setLines([])}
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#febc2e] text-[9px] font-bold leading-none text-black/60 ring-1 ring-black/20 transition hover:brightness-110"
                >
                  <span className="opacity-0 transition-opacity group-hover/lights:opacity-100">
                    &minus;
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={zoomed ? 'Restore size' : 'Zoom'}
                  title={zoomed ? 'Restore' : 'Zoom'}
                  onClick={() => setZoomed((z) => !z)}
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#28c840] text-[8px] font-bold leading-none text-black/60 ring-1 ring-black/20 transition hover:brightness-110"
                >
                  <span className="opacity-0 transition-opacity group-hover/lights:opacity-100">
                    {zoomed ? '−' : '+'}
                  </span>
                </button>
              </div>

              <span className="pointer-events-none absolute inset-x-0 text-center font-mono text-[12px] text-white/55">
                anirudh — voxel — 80×24
              </span>
            </div>

            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 space-y-3 overflow-y-auto bg-[#11161f] px-4 py-4 font-mono text-[13px] leading-relaxed scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/15"
            >
              {lines.map((line, i) => {
                if (line.kind === 'input') {
                  return (
                    <div key={i} className="flex gap-2">
                      <span className="shrink-0 text-[#5fd7a7]">{PROMPT}</span>
                      <span className="text-white/90">{line.text}</span>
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
                          className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/60 transition-colors hover:border-[#5fd7a7]/60 hover:text-[#5fd7a7]"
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
                      line.tone === 'accent' && 'text-[#5fd7a7]',
                      line.tone === 'dim' && 'text-white/40',
                      line.tone === 'warn' && 'text-[#f0a35e]',
                      (!line.tone || line.tone === 'normal') && 'text-white/70'
                    )}
                  >
                    {line.text}
                  </pre>
                );
              })}

              {busy && (
                <div className="flex items-center gap-2 text-white/40">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#5fd7a7]" />
                  thinking
                </div>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2 border-t border-white/10 bg-[#11161f] px-4 py-3">
              <span className="shrink-0 font-mono text-[13px] text-[#5fd7a7]">{PROMPT}</span>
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
                className="min-w-0 flex-1 bg-transparent font-mono text-[13px] text-white/90 caret-[#5fd7a7] outline-none placeholder:text-white/30 disabled:opacity-50"
              />
              <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-white/30" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
