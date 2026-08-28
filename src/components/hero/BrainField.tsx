'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * A brain shaped point cloud sitting inside a lattice shell, with a continuous
 * velocity field flowing through both.
 *
 * This is the thesis rendered literally. The lattice is the discrete grid every
 * conventional method stores its deformation on; the anatomy is what the
 * deformation is actually for; the field is continuous and is evaluated per
 * point, on the GPU, at whatever coordinate the point happens to occupy.
 *
 * All displacement happens in the vertex shader, so the CPU never touches a
 * vertex after setup and the whole thing costs almost nothing per frame.
 */

const BRAIN_POINTS = 26000;
const SHELL_N = 26;
const SHELL_SPAN = 3.4;

/* ------------------------------------------------------------------ shape */

function smoothstep(a: number, b: number, t: number) {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

/**
 * Fold the unit sphere into something that reads as a cerebrum.
 *
 * The frequencies here were tuned by rendering the point cloud orthographically
 * and looking at it: higher ones turn the gyri into a starburst, lower ones
 * lose the convolutions entirely.
 */
function brainify(dx: number, dy: number, dz: number) {
  let r = 1;

  // gyri and sulci: layered sinusoids over the sphere give the convolutions
  r += 0.046 * Math.sin(5.6 * dx * Math.PI) * Math.cos(4.8 * dz * Math.PI);
  r += 0.028 * Math.sin(7.4 * dz * Math.PI + 1.7) * Math.cos(5.6 * dy * Math.PI);
  r += 0.015 * Math.sin(9.5 * dx * Math.PI + 0.6) * Math.sin(8.2 * dz * Math.PI);

  // longitudinal fissure: the deep groove down the midline
  r -= 0.15 * Math.exp(-(dx * dx) / 0.0050);

  // central sulcus, running laterally across the top
  r -= 0.045 * Math.exp(-((dz - 0.05) * (dz - 0.05)) / 0.004) * Math.max(0, dy);

  // the frontal pole is a little narrower than the occipital
  const front = Math.max(0, dz);
  r -= 0.06 * front * front;

  // ellipsoid proportions: widest across, shortest top to bottom
  let x = dx * r * 0.92;
  let y = dy * r * 0.80;
  let z = dz * r * 1.16;

  // flatten the underside where the brain meets the skull base
  if (y < -0.30) y = -0.30 + (y + 0.30) * 0.55;

  // cerebellum: blended in with a smooth weight rather than a hard cutoff,
  // which otherwise detaches it into a separate blob
  const cw = smoothstep(0.30, 0.70, -dz) * smoothstep(0.02, 0.45, -dy);
  y -= 0.135 * cw;
  z -= 0.045 * cw;

  return [x, y, z] as const;
}

/* ----------------------------------------------------------------- shaders */

// The velocity field, written once and shared by both point clouds so the
// anatomy and the lattice are demonstrably being moved by the same function.
const FIELD_GLSL = `
  vec3 velocity(vec3 p, float t) {
    return vec3(
      0.150 * sin(1.7 * p.y + t * 0.55) + 0.085 * sin(2.3 * p.z - t * 0.40),
      0.135 * sin(1.9 * p.z + t * 0.47) + 0.080 * sin(2.1 * p.x - t * 0.35),
      0.140 * sin(1.6 * p.x - t * 0.43) + 0.075 * sin(2.4 * p.y + t * 0.38)
    );
  }
`;

const VERT = `
  uniform float uTime;
  uniform float uSize;
  uniform float uAmp;
  varying float vMag;
  ${FIELD_GLSL}
  void main() {
    vec3 v = velocity(position, uTime) * uAmp;
    vec3 p = position + v;
    vMag = clamp(length(v) / (0.26 * uAmp + 1e-5), 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (1.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = `
  uniform vec3 uCool;
  uniform vec3 uWarm;
  uniform float uOpacity;
  varying float vMag;
  void main() {
    // round, soft points rather than hard squares
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = dot(c, c);
    if (d > 0.25) discard;
    float falloff = smoothstep(0.25, 0.02, d);
    vec3 col = mix(uCool, uWarm, vMag);
    gl_FragColor = vec4(col, uOpacity * falloff);
  }
`;

/* ------------------------------------------------------------------ clouds */

function makeMaterial(cool: string, warm: string, size: number, opacity: number, amp: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: size },
      uAmp: { value: amp },
      uCool: { value: new THREE.Color(cool) },
      uWarm: { value: new THREE.Color(warm) },
      uOpacity: { value: opacity },
    },
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function Scene({ dark }: { dark: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const cool = dark ? '#3fbfae' : '#12867a';
  const warm = dark ? '#e9924a' : '#c2551f';
  const shellCol = dark ? '#1f4f6b' : '#7fa8bd';

  // brain: Fibonacci sphere so the surface samples evenly, then folded
  const brainGeom = useMemo(() => {
    const pos = new Float32Array(BRAIN_POINTS * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < BRAIN_POINTS; i++) {
      const y = 1 - (i / (BRAIN_POINTS - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      const [bx, by, bz] = brainify(Math.cos(th) * rad, y, Math.sin(th) * rad);
      pos[i * 3] = bx * 1.35;
      pos[i * 3 + 1] = by * 1.35;
      pos[i * 3 + 2] = bz * 1.35;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  // lattice shell: the grid the anatomy is conventionally stored on
  const shellGeom = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < SHELL_N; i++) {
      for (let j = 0; j < SHELL_N; j++) {
        for (let k = 0; k < SHELL_N; k++) {
          const edge =
            i === 0 || j === 0 || k === 0 ||
            i === SHELL_N - 1 || j === SHELL_N - 1 || k === SHELL_N - 1;
          if (!edge) continue;
          pts.push(
            (i / (SHELL_N - 1) - 0.5) * SHELL_SPAN,
            (j / (SHELL_N - 1) - 0.5) * SHELL_SPAN,
            (k / (SHELL_N - 1) - 0.5) * SHELL_SPAN
          );
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
    return g;
  }, []);

  const brainMat = useMemo(
    () => makeMaterial(cool, warm, 26, dark ? 0.85 : 0.7, 1.0),
    [cool, warm, dark]
  );
  const shellMat = useMemo(
    () => makeMaterial(shellCol, shellCol, 15, dark ? 0.5 : 0.38, 1.35),
    [shellCol, dark]
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    brainMat.uniforms.uTime.value = t;
    shellMat.uniforms.uTime.value = t;
    if (group.current) {
      group.current.rotation.y = t * 0.10 + pointer.x * 0.35;
      group.current.rotation.x = Math.sin(t * 0.17) * 0.10 + pointer.y * 0.18;
    }
  });

  return (
    <group ref={group}>
      <points geometry={shellGeom} material={shellMat} />
      <points geometry={brainGeom} material={brainMat} />
    </group>
  );
}

export default function BrainField({ dark }: { dark: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 4.9], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Scene dark={dark} />
    </Canvas>
  );
}
