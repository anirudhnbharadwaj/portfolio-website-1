'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A soft light that follows the cursor.
 *
 * Two things keep it from looking like the banded version it replaces. The
 * gradient runs to `transparent` through several low opacity stops rather than
 * stopping abruptly, which is what produces visible rings: a hard edge between
 * two nearly equal alphas bands badly on 8 bit displays. And the position is
 * written to CSS custom properties inside a requestAnimationFrame rather than
 * through React state, so a pointer move never triggers a render.
 *
 * It is off for coarse pointers, where there is no cursor to follow, and off
 * when the reader has asked for reduced motion.
 */
export default function Torch() {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -1000, y: -1000 });
  const at = useRef({ x: -1000, y: -1000 });
  const frame = useRef(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(fine && !still);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!frame.current) frame.current = requestAnimationFrame(tick);
    };

    const tick = () => {
      frame.current = 0;
      // a little lag behind the cursor reads as light rather than as a sticker
      at.current.x += (target.current.x - at.current.x) * 0.18;
      at.current.y += (target.current.y - at.current.y) * 0.18;

      const el = ref.current;
      if (el) {
        el.style.setProperty('--tx', `${at.current.x.toFixed(1)}px`);
        el.style.setProperty('--ty', `${at.current.y.toFixed(1)}px`);
        el.style.opacity = '1';
      }

      const dx = Math.abs(target.current.x - at.current.x);
      const dy = Math.abs(target.current.y - at.current.y);
      if (dx > 0.5 || dy > 0.5) frame.current = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      if (ref.current) ref.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={ref} aria-hidden className="torch" style={{ opacity: 0 }} />;
}
