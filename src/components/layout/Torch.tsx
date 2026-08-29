'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A soft light that follows the cursor.
 *
 * The earlier version painted a multi stop radial gradient and it ringed. Stops
 * are the problem: at every stop the *slope* of the ramp changes, and the eye
 * picks up that discontinuity as a band even though the colour values are
 * continuous. Adding more stops moves the rings closer together, it does not
 * remove them, and 8 bit alpha quantisation puts its own contours on top.
 *
 * So this does not approximate light with stops. It blurs a solid disc, which
 * is a real Gaussian convolution and has no stops in it at all, which is also
 * roughly what a diffuse source physically does. The disc is a fixed size
 * element blurred once by the compositor and then only translated, so following
 * the pointer costs a transform rather than a repaint.
 *
 * A faint noise layer sits on top to dither what is left. Any smooth ramp on an
 * 8 bit display eventually steps; scattering those steps stochastically is what
 * makes the transition read as continuous.
 *
 * Off for coarse pointers, where there is no cursor to follow, and off when the
 * reader has asked for reduced motion.
 */
export default function Torch() {
  const core = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -9999, y: -9999 });
  const at = useRef({ x: -9999, y: -9999 });
  const frame = useRef(0);
  const seen = useRef(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(fine && !still);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const tick = () => {
      frame.current = 0;
      // a little lag behind the cursor reads as light rather than as a sticker
      at.current.x += (target.current.x - at.current.x) * 0.16;
      at.current.y += (target.current.y - at.current.y) * 0.16;

      const el = core.current;
      if (el) {
        el.style.transform = `translate3d(${at.current.x.toFixed(1)}px, ${at.current.y.toFixed(1)}px, 0)`;
        if (seen.current) el.style.opacity = '1';
      }

      if (
        Math.abs(target.current.x - at.current.x) > 0.4 ||
        Math.abs(target.current.y - at.current.y) > 0.4
      ) {
        frame.current = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      // first sighting: put the light under the cursor rather than sliding it
      // in from the corner
      if (!seen.current) {
        seen.current = true;
        at.current.x = e.clientX;
        at.current.y = e.clientY;
      }
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!frame.current) frame.current = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      if (core.current) core.current.style.opacity = '0';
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

  return (
    <div aria-hidden className="torch">
      <div ref={core} className="torch-core" style={{ opacity: 0 }} />
    </div>
  );
}
