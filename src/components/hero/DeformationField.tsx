'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * A continuous velocity field deforming a lattice.
 *
 * This is not decoration. It is the actual idea behind the thesis rendered in
 * three dimensions: a smooth analytic field v(x) evaluated at arbitrary
 * coordinates, displacing a regular grid of sample points. Points are coloured
 * by the magnitude of their displacement, so you can see where the field is
 * doing work.
 */

const N = 22; // lattice resolution per axis on the visible shell
const SPAN = 2.6;

function smoothField(x: number, y: number, z: number, t: number) {
  // a small sum of sinusoids standing in for the learned velocity field:
  // continuous, differentiable, and band limited, like the real one
  const vx =
    0.22 * Math.sin(1.7 * y + t * 0.6) +
    0.14 * Math.sin(2.3 * z - t * 0.42) +
    0.08 * Math.sin(3.1 * x + 1.3 * y + t * 0.31);
  const vy =
    0.2 * Math.sin(1.9 * z + t * 0.51) +
    0.13 * Math.sin(2.1 * x - t * 0.37) +
    0.07 * Math.sin(2.7 * y + 1.1 * z - t * 0.29);
  const vz =
    0.21 * Math.sin(1.6 * x - t * 0.47) +
    0.12 * Math.sin(2.4 * y + t * 0.4) +
    0.06 * Math.sin(2.9 * z + 1.2 * x + t * 0.26);
  return [vx, vy, vz] as const;
}

function FieldPoints({ accent, warm }: { accent: THREE.Color; warm: THREE.Color }) {
  const ref = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  // build the rest lattice once. only the outer shell is kept, so the cloud
  // reads as a volume rather than a solid block
  const { rest, count } = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        for (let k = 0; k < N; k++) {
          const onShell =
            i === 0 || j === 0 || k === 0 || i === N - 1 || j === N - 1 || k === N - 1;
          if (!onShell) continue;
          pts.push(
            (i / (N - 1) - 0.5) * SPAN,
            (j / (N - 1) - 0.5) * SPAN,
            (k / (N - 1) - 0.5) * SPAN
          );
        }
      }
    }
    return { rest: new Float32Array(pts), count: pts.length / 3 };
  }, []);

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(rest.slice(), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    return g;
  }, [rest, count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pos = geom.getAttribute('position') as THREE.BufferAttribute;
    const col = geom.getAttribute('color') as THREE.BufferAttribute;
    const pa = pos.array as Float32Array;
    const ca = col.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const o = i * 3;
      const x = rest[o];
      const y = rest[o + 1];
      const z = rest[o + 2];
      const [vx, vy, vz] = smoothField(x, y, z, t);
      pa[o] = x + vx;
      pa[o + 1] = y + vy;
      pa[o + 2] = z + vz;

      // colour by displacement magnitude, teal at rest to warm where it moves
      const m = Math.min(1, Math.sqrt(vx * vx + vy * vy + vz * vz) / 0.36);
      ca[o] = accent.r + (warm.r - accent.r) * m;
      ca[o + 1] = accent.g + (warm.g - accent.g) * m;
      ca[o + 2] = accent.b + (warm.b - accent.b) * m;
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;

    if (ref.current) {
      // slow drift, plus a gentle parallax toward the cursor
      ref.current.rotation.y = t * 0.075 + pointer.x * 0.25;
      ref.current.rotation.x = Math.sin(t * 0.16) * 0.14 + pointer.y * 0.15;
    }
  });

  return (
    <points ref={ref} geometry={geom}>
      <pointsMaterial
        size={0.032}
        vertexColors
        transparent
        opacity={0.92}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function DeformationField({ dark }: { dark: boolean }) {
  // additive blending needs a bright source on light backgrounds, so the
  // palette shifts with the theme rather than staying fixed
  const accent = useMemo(
    () => new THREE.Color(dark ? '#3fbfae' : '#0f5c55'),
    [dark]
  );
  const warm = useMemo(() => new THREE.Color(dark ? '#e9924a' : '#c2551f'), [dark]);

  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 4.6], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <FieldPoints accent={accent} warm={warm} />
    </Canvas>
  );
}
