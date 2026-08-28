'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The opening screen.
 *
 * It draws the same warping grid the hero does, deliberately in 2D canvas
 * rather than three.js: pulling a 3D engine in to render a loading screen
 * would be the slowest possible way to hide how slow something is. This is a
 * few hundred bytes of arithmetic and starts on the first frame.
 *
 * It leaves as soon as fonts and the first paint are done, with a short floor
 * so it never flashes, and a hard ceiling so a slow network can never trap
 * anyone behind it. On a repeat visit it does not appear at all.
 */

const MIN_MS = 550;   // below this it reads as a flicker
const MAX_MS = 2600;  // never hold the page longer than this, whatever happens
const KEY = 'anb:seen';

export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const raf = useRef<number>(0);

  // decide on mount, before paint, whether this visit shows it at all
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {
      /* private mode: treat as unseen */
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) return;

    setGone(false);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* nothing to do */
    }

    const started = performance.now();
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      const waited = performance.now() - started;
      const rest = Math.max(0, MIN_MS - waited);
      setTimeout(() => {
        setLeaving(true);
        setTimeout(() => setGone(true), 480);
      }, rest);
    };

    const ceiling = setTimeout(finish, MAX_MS);

    // fonts are the thing that actually causes the visible reflow
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    const ready = fonts?.ready ?? Promise.resolve();
    void ready.then(() => requestAnimationFrame(() => requestAnimationFrame(finish)));

    return () => clearTimeout(ceiling);
  }, []);

  // the animation itself
  useEffect(() => {
    if (gone) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 220;
    cv.width = size * dpr;
    cv.height = size * dpr;
    ctx.scale(dpr, dpr);

    const N = 9;
    const span = 150;
    const pad = (size - span) / 2;
    const t0 = performance.now();

    // the same field the hero uses, in two dimensions
    const vx = (x: number, y: number, t: number) =>
      9 * Math.sin(0.031 * y + t * 0.9) + 5 * Math.sin(0.045 * x - t * 0.6);
    const vy = (x: number, y: number, t: number) =>
      9 * Math.sin(0.029 * x + t * 0.8) + 5 * Math.sin(0.041 * y - t * 0.5);

    const draw = () => {
      const t = (performance.now() - t0) / 1000;
      ctx.clearRect(0, 0, size, size);

      const at = (i: number, j: number) => {
        const x = pad + (i / (N - 1)) * span;
        const y = pad + (j / (N - 1)) * span;
        return [x + vx(x, y, t), y + vy(x, y, t)] as const;
      };

      ctx.lineWidth = 1;
      for (let j = 0; j < N; j++) {
        for (const along of [0, 1]) {
          ctx.beginPath();
          for (let i = 0; i < N; i++) {
            const [px, py] = along === 0 ? at(i, j) : at(j, i);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = 'rgba(56,189,248,0.34)';
          ctx.stroke();
        }
      }

      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const [px, py] = at(i, j);
          const m = Math.min(1, Math.hypot(vx(px, py, t), vy(px, py, t)) / 13);
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${Math.round(56 + (251 - 56) * m)},${Math.round(
            189 + (146 - 189) * m
          )},${Math.round(248 + (60 - 248) * m)},0.9)`;
          ctx.fill();
        }
      }

      raf.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf.current);
  }, [gone]);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[200] grid place-items-center bg-bg transition-opacity duration-500 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <canvas ref={canvasRef} style={{ width: 220, height: 220 }} />
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
          Anirudh Narasimha Bharadwaj
        </p>
      </div>
    </div>
  );
}
