'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';

import { answerQuestion } from '@/lib/chat/engine';
import { suggestedQuestions } from '@/lib/chat/kb';
import { notes } from '@/lib/content/notes';
import { projectDetails } from '@/lib/content/project-details';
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
    inrflow             INR-Flow and the IPMI study
    vista               the VISTA benchmark
    balm                BALM token merging
    certified           certified MRI enhancement
    news                recent milestones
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
  inrflow: { path: '/work#inr-flow', label: 'INR-Flow' },
  'inr-flow': { path: '/work#inr-flow', label: 'INR-Flow' },
  ipmi: { path: '/work#inr-flow', label: 'the IPMI study' },
  vista: { path: '/work#vista', label: 'VISTA' },
  balm: { path: '/projects/balm', label: 'BALM' },
  blam: { path: '/projects/balm', label: 'BALM' },
  certified: { path: '/projects/identity-certified-mri', label: 'certified MRI enhancement' },
  next: { path: '/#next', label: 'the current project' },
  news: { path: '/#news', label: 'news' },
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

/**
 * What the screen looks like with nothing on it. Clearing returns here rather
 * than to a blank panel: an empty box with a prompt reads as broken, and the
 * banner is the shortest thing that says what this is.
 */
function freshScreen(): Line[] {
  return [
    { kind: 'output', text: BANNER, tone: 'dim' },
    { kind: 'suggestions', items: suggestedQuestions.slice(0, 4) },
  ];
}

export default function TerminalDock() {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState<Line[]>(() => freshScreen());

  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const panelRef = useRef<HTMLDivElement>(null);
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

  // Touching or clicking the page puts the terminal away. It sits over the
  // content rather than behind a backdrop, so the press has to be caught on the
  // document and tested against the panel. Capture phase, and pointerdown
  // rather than click, so it closes on the way down and a press that turns into
  // a drag on the page does not leave the panel sitting there.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [open]);

  // The launcher shows its label while the reader is still at the top of a
  // page and collapses to the glyph once they are reading, so it stops
  // competing with the content it sits over.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 220);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // and reset when the route changes, since every page starts at the top
  useEffect(() => setScrolled(window.scrollY > 220), [pathname]);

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
          // the router does not always honor a fragment on a fresh route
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
          return setLines(freshScreen());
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
Deep learning for 3D medical imaging.
M.S. Computer Vision, University of Central Florida, GPA 3.875/4.00,
graduated December 11, 2026.

First author of the INR-Flow study, under review at IPMI 2027.
Designer of BALM, token merging for DINOv3.
Co-author of VISTA, CVPR 2026 PVUW workshop.
Two years building ISO 13485 medical device software.

Open to PhD positions and research roles in 2027.`,
          });
        case 'stack':
          return push({
            kind: 'output',
            text: `Registration      SVF, scaling and squaring, LDDMM, B-splines
Representations   SIREN, FiLM modulated implicit fields
Foundation models DINOv3, SAM, LoRA, token merging
Generative        flow matching, posterior sampling
Similarity        LNCC, MIND-SSC, NGF, mutual information
Frameworks        PyTorch, MONAI, Optuna, Weights and Biases
Statistics        exact paired tests, Holm, subject level bootstrap,
                  learn-then-test calibration
Infrastructure    Linux, SLURM job arrays, Docker, H100 and A100
Toolkits          FreeSurfer, ANTs, NiftyReg, SimpleITK
Imaging           Adobe Lightroom, Photoshop, Premiere Pro, FFmpeg
Languages         Python, MATLAB, C and C++, TypeScript, Bash

Type 'skills' to open the full toolkit.`,
          });

        case 'results':
          return push({
            kind: 'output',
            text: `INR-Flow, IXI atlas registration, 115 paired cases

  Mean Dice           0.761     strongest retrained baseline 0.751
  Cases won           105/115   against TransMorph-bspl, p < 1e-20
  Boundary, HD95      1.81 mm   against 2.01 mm
  Parameters          5.5M      against 46.8M
  Folded voxels       under 0.001 percent

Zero-shot on OASIS, no retraining
  Against a U-Net     188/197   pairs won, +0.014 Dice

BALM, 187 validation patients, BraTS 2023
  Macro Dice          0.8347    full model 0.8346
  Speed               1.45x     with 100 of 225 tokens

Type 'inrflow' or 'balm' for the full account.`,
          });

        case 'papers':
          return push({
            kind: 'output',
            text: `Disentangling the Drivers of Learned Deformable Medical Image
Registration
  IPMI 2027, under review. First author.

VISTA: Video Interaction Spatio-Temporal Analysis Benchmark
  CVPR 2026, PVUW Workshop. Co-author.
  arXiv:2605.01391

Type 'work' for both in full, or 'results' for the numbers.`,
          });

        case 'now':
          return push({
            kind: 'output',
            text: `Graduated from UCF on December 11, 2026, M.S. in Computer Vision.
INR-Flow study under review at IPMI 2027.
Taking certified MRI enhancement to real paired low-field scans.
Open to PhD positions and research roles in 2027.`,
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
            text: 'nice try. this terminal has exactly one user, busy reading Jacobian determinants.',
            tone: 'dim',
          });
        case 'ls':
          return push({
            kind: 'output',
            text: `work/        inrflow  vista
projects/    balm  certified  and ${projectDetails.length - 2} more
notes/       ${notes.length} pieces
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
      setLines(freshScreen());
    }
  };

  return (
    <>
      {/* The launcher carries its full label at the top of a page, where there
          is room and a first time visitor needs telling what it is, and
          collapses to the glyph once reading has started. */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open the terminal"
          className={cn(
            'group fixed bottom-5 right-5 z-[70] flex items-center rounded-full border border-line bg-elev shadow-lg',
            'transition-all duration-300 ease-out hover:border-accent/60',
            scrolled ? 'gap-0 p-3.5' : 'gap-2 px-4 py-3'
          )}
        >
          <TerminalIcon className="h-4 w-4 shrink-0 text-accent" />
          <span
            className={cn(
              'overflow-hidden whitespace-nowrap font-mono text-[12px] text-muted transition-all duration-300 group-hover:text-ink',
              scrolled
                ? 'max-w-0 opacity-0 group-hover:ml-2 group-hover:max-w-[13rem] group-hover:opacity-100'
                : 'max-w-[13rem] opacity-100'
            )}
          >
            ask me anything
          </span>
          <kbd
            className={cn(
              'hidden overflow-hidden whitespace-nowrap rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint transition-all duration-300 md:inline',
              scrolled ? 'max-w-0 border-transparent px-0 opacity-0' : 'max-w-[4rem] opacity-100'
            )}
          >
            ctrl k
          </kbd>
        </button>
      )}

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Terminal"
          className={cn(
            'fixed z-[80] flex flex-col overflow-hidden border border-line bg-elev shadow-lg',
            'animate-fade-up',
            // a panel in the corner rather than a modal over the page, so the
            // section behind it stays readable while you ask about it
            // calc needs spaces around the minus, and Tailwind wants those
            // written as underscores inside an arbitrary value. Without them
            // the declaration is invalid and the whole class is dropped.
            'inset-x-0 bottom-0 h-[72vh] rounded-t-xl',
            zoomed
              ? 'sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[80vh] sm:w-[min(760px,calc(100vw_-_2.5rem))] sm:rounded-xl'
              : 'sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[520px] sm:w-[min(440px,calc(100vw_-_2.5rem))] sm:rounded-xl'
          )}
        >
          {/* title bar, lights on the left and the session name centered */}
          <div className="relative flex h-9 shrink-0 items-center border-b border-line bg-sunken px-3">
            <div className="group/lights flex items-center gap-2">
              <button
                type="button"
                aria-label="Close terminal"
                title="Close"
                onClick={() => setOpen(false)}
                className="grid h-3 w-3 place-items-center rounded-full bg-[#ff5f57] text-[7px] font-bold leading-none text-black/60 ring-1 ring-black/25 transition hover:brightness-110"
              >
                <span className="opacity-0 transition-opacity group-hover/lights:opacity-100">
                  &#10005;
                </span>
              </button>
              <button
                type="button"
                aria-label="Clear the screen"
                title="Clear"
                onClick={() => setLines(freshScreen())}
                className="grid h-3 w-3 place-items-center rounded-full bg-[#febc2e] text-[9px] font-bold leading-none text-black/60 ring-1 ring-black/25 transition hover:brightness-110"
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
                className="grid h-3 w-3 place-items-center rounded-full bg-[#28c840] text-[8px] font-bold leading-none text-black/60 ring-1 ring-black/25 transition hover:brightness-110"
              >
                <span className="opacity-0 transition-opacity group-hover/lights:opacity-100">
                  {zoomed ? '\u2212' : '+'}
                </span>
              </button>
            </div>

            <span className="pointer-events-none absolute inset-x-0 text-center font-mono text-[11px] text-faint">
              anirudh &mdash; voxel
            </span>
          </div>

          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="flex-1 space-y-3 overflow-y-auto bg-elev px-4 py-4 font-mono text-[12.5px] leading-relaxed scrollbar-thin scrollbar-track-transparent scrollbar-thumb-line"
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
                        className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-accent/60 hover:text-accent"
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
                    line.tone === 'warn' && 'text-warm',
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

          <div className="flex shrink-0 items-center gap-2 border-t border-line bg-sunken px-4 py-3">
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
              className="min-w-0 flex-1 bg-transparent font-mono text-[12.5px] text-ink caret-accent outline-none placeholder:text-faint disabled:opacity-50"
            />
            <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-faint" />
          </div>
        </div>
      )}
    </>
  );
}
