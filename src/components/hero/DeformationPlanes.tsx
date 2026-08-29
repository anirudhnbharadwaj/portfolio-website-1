'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Three orthogonal deformation grids, warping under one continuous field.
 *
 * The layout is the axial, coronal and sagittal arrangement a radiologist
 * reads a volume in, and the warped grid is the figure every registration
 * paper draws to show what a deformation actually did.
 *
 * Two details carry the thesis. The grid lines are finely subdivided, so they
 * bend as smooth curves rather than as straight segments between nodes: the
 * field has a value everywhere, not only at the lattice. The brighter points
 * mark the lattice nodes themselves, which is all a conventional method would
 * have stored. Colour follows the convention of a Jacobian map, cool where the
 * field is quiet and warm where it is doing work.
 *
 * Every vertex is displaced on the GPU, so the CPU cost per frame is a single
 * uniform update.
 */

const EXTENT = 1.5;      // half width of the volume
const LINES = 11;       // grid lines per direction, per plane
const SAMPLES = 56;      // samples along each line; this is what makes it curve

type Axis = 'xy' | 'xz' | 'yz';

/** Place a 2D grid coordinate onto one of the three orthogonal planes. */
function place(plane: Axis, a: number, b: number): [number, number, number] {
  if (plane === 'xy') return [a, b, 0];
  if (plane === 'xz') return [a, 0, b];
  return [0, a, b];
}

function buildPlane(plane: Axis) {
  const seg: number[] = [];
  const nodes: number[] = [];
  const step = (EXTENT * 2) / (LINES - 1);

  for (let i = 0; i < LINES; i++) {
    const fixed = -EXTENT + i * step;

    // one line running along each of the plane's two axes
    for (const dir of [0, 1]) {
      let prev: [number, number, number] | null = null;
      for (let s = 0; s < SAMPLES; s++) {
        const t = -EXTENT + (s / (SAMPLES - 1)) * EXTENT * 2;
        const p = dir === 0 ? place(plane, t, fixed) : place(plane, fixed, t);
        if (prev) seg.push(...prev, ...p);
        prev = p;
      }
    }

    // the lattice nodes: what a grid based method would actually store
    for (let j = 0; j < LINES; j++) {
      const other = -EXTENT + j * step;
      nodes.push(...place(plane, fixed, other));
    }
  }
  return { seg: new Float32Array(seg), nodes: new Float32Array(nodes) };
}

/* ----------------------------------------------------------------- shaders */

const FIELD = `
  vec3 velocity(vec3 p, float t) {
    return vec3(
      0.150 * sin(1.55 * p.y + t * 0.52) + 0.080 * sin(2.20 * p.z - t * 0.37),
      0.140 * sin(1.75 * p.z + t * 0.45) + 0.075 * sin(2.05 * p.x - t * 0.33),
      0.145 * sin(1.45 * p.x - t * 0.41) + 0.070 * sin(2.30 * p.y + t * 0.36)
    );
  }
`;

const VERT = `
  uniform float uTime;
  uniform float uSize;
  varying float vMag;
  varying float vDepth;
  ${FIELD}
  void main() {
    vec3 v = velocity(position, uTime);
    vec3 p = position + v;
    vMag = pow(clamp(length(v) / 0.30, 0.0, 1.0), 2.2);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = clamp((-mv.z - 2.0) / 5.0, 0.0, 1.0);
    gl_PointSize = uSize * (1.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG_LINE = `
  uniform vec3 uCool;
  uniform vec3 uWarm;
  uniform float uOpacity;
  varying float vMag;
  varying float vDepth;
  void main() {
    vec3 col = mix(uCool, uWarm, vMag);
    // fade what is further away so the three planes stay legible
    float a = uOpacity * mix(1.0, 0.18, vDepth);
    gl_FragColor = vec4(col, a);
  }
`;

const FRAG_NODE = `
  uniform vec3 uCool;
  uniform vec3 uWarm;
  uniform float uOpacity;
  varying float vMag;
  varying float vDepth;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = dot(c, c);
    if (d > 0.25) discard;
    float soft = smoothstep(0.25, 0.03, d);
    vec3 col = mix(uCool, uWarm, vMag);
    gl_FragColor = vec4(col, uOpacity * soft * mix(1.0, 0.2, vDepth));
  }
`;

function material(frag: string, cool: string, warm: string, opacity: number, size = 1) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: size },
      uCool: { value: new THREE.Color(cool) },
      uWarm: { value: new THREE.Color(warm) },
      uOpacity: { value: opacity },
    },
    vertexShader: VERT,
    fragmentShader: frag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/* ------------------------------------------------------------------- scene */

function Scene({ dark }: { dark: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const cool = dark ? '#38bdf8' : '#0369a1';
  const warm = dark ? '#fb923c' : '#c2410c';

  const planes = useMemo(() => (['xy', 'xz', 'yz'] as Axis[]).map(buildPlane), []);

  const geoms = useMemo(() => {
    const lineGeom = new THREE.BufferGeometry();
    const nodeGeom = new THREE.BufferGeometry();

    const allSeg = new Float32Array(planes.reduce((n, p) => n + p.seg.length, 0));
    const allNodes = new Float32Array(planes.reduce((n, p) => n + p.nodes.length, 0));
    let a = 0;
    let b = 0;
    for (const p of planes) {
      allSeg.set(p.seg, a);
      a += p.seg.length;
      allNodes.set(p.nodes, b);
      b += p.nodes.length;
    }
    lineGeom.setAttribute('position', new THREE.BufferAttribute(allSeg, 3));
    nodeGeom.setAttribute('position', new THREE.BufferAttribute(allNodes, 3));
    return { lineGeom, nodeGeom };
  }, [planes]);

  const lineMat = useMemo(
    () => material(FRAG_LINE, cool, warm, dark ? 0.34 : 0.42),
    [cool, warm, dark]
  );
  const nodeMat = useMemo(
    () => material(FRAG_NODE, cool, warm, dark ? 0.95 : 0.85, 26),
    [cool, warm, dark]
  );

  // The pointer sets a target the field eases toward, rather than driving the
  // rotation directly. Reading `pointer` straight into rotation each frame made
  // the field snap rigidly to the cursor while its own drift kept pulling the
  // other way, so it read as half attached to the mouse and half not. Smoothing
  // is exponential on the frame delta, which keeps the feel identical whether
  // the display runs at 60 or 120 Hz.
  const follow = useRef({ x: 0, y: 0 });

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    lineMat.uniforms.uTime.value = t;
    nodeMat.uniforms.uTime.value = t;

    const k = 1 - Math.exp(-2.6 * Math.min(dt, 0.1));
    follow.current.x += (pointer.x - follow.current.x) * k;
    follow.current.y += (pointer.y - follow.current.y) * k;

    if (group.current) {
      group.current.rotation.y = t * 0.13 + follow.current.x * 0.55;
      group.current.rotation.x = -0.3 + Math.sin(t * 0.19) * 0.09 + follow.current.y * 0.26;
    }
  });

  return (
    <group ref={group}>
      <lineSegments geometry={geoms.lineGeom} material={lineMat} />
      <points geometry={geoms.nodeGeom} material={nodeMat} />
    </group>
  );
}

export default function DeformationPlanes({ dark }: { dark: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [2.4, 1.7, 3.9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Scene dark={dark} />
    </Canvas>
  );
}
