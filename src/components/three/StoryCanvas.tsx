"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { LogoMark3D, StudioLights, useBlockGeometry, useBlockMaterial } from "@/components/three/brand3d";
import { Warmup } from "@/components/three/Warmup";
import { BLOCK_COLUMNS, SERVICE_BLOCKS } from "@/data/service-blocks";

const N = SERVICE_BLOCKS.length;
const X_AXIS = new THREE.Vector3(1, 0, 0);
const STEP = 0.5;
const COL = 0.66;
const BASE = -1.8;
const FOV = 38;
const CAM_Z = 7.2;
const FINALE_CAM_Z = 8.2;
const RING_RADIUS = 2.3;
const TRANSITIONS = [
  [0.17, 0.3],
  [0.42, 0.55],
  [0.66, 0.775],
  [0.83, 0.94],
];

// Mix platforms and tasks across both rings, with a platform cube near each
// front edge in the initial finale pose.
const FINALE_RINGS = [
  [20, 33, 28, 23, 0, 31, 26, 25, 30, 9, 21, 11, 17, 22, 27, 13, 6, 32],
  [5, 18, 14, 8, 3, 34, 29, 10, 2, 35, 12, 4, 19, 1, 16, 7, 24, 15],
];
const finaleSlots = new Map(
  FINALE_RINGS.flatMap((ring, row) =>
    ring.map((block, slot) => [block, { row, angle: (slot - 2.5) / ring.length * Math.PI * 2 }] as const)
  )
);

type State = { pos: THREE.Vector3; rot: THREE.Euler; scale: number };

function smooth(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

function rand(seed: number) {
  const x = Math.sin(seed * 999.13) * 43758.5453;
  return x - Math.floor(x);
}

interface Stage {
  x: number;
  scale: number;
  aspect: number;
  narrow: boolean;
}

/**
 * Chapter 1 scatter, chosen in screen space so the labels never sit behind the
 * chapter text, the site logo or the 3D mark.
 */
function scatter(stage: Stage): THREE.Vector3[] {
  const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const dist = CAM_Z;
  const half = dist * tan;
  const logoU = stage.x / (half * stage.aspect);
  const placed: Array<[number, number]> = [];
  let seed = 1;
  return Array.from({ length: N }, () => {
    let best: [number, number] = [1.3, 0];
    let bestD = -1;
    for (let n = 0; n < 40; n++) {
      const u = rand(seed++) * 2.5 - 1.25;
      const v = rand(seed++) * 2.2 - 1.1;
      const onText = !stage.narrow && u < 0.02 && Math.abs(v) < 0.56;
      const onHeader = !stage.narrow && v > 0.72 && u < -0.55;
      const onLogo = Math.hypot((u - logoU) * stage.aspect, v) < (stage.narrow ? 0.42 : 0.66);
      if (onText || onHeader || onLogo) continue;
      const d = Math.min(9, ...placed.map(([pu, pv]) => Math.hypot((u - pu) * stage.aspect, v - pv)));
      if (d > bestD) {
        bestD = d;
        best = [u, v];
      }
    }
    placed.push(best);
    const z = -4.5 + rand(seed++) * 5;
    const h = (dist - z) * tan;
    return new THREE.Vector3(
      (best[0] * h * stage.aspect - stage.x) / stage.scale,
      best[1] * h / stage.scale,
      z / stage.scale,
    );
  });
}

/** The four chapter layouts followed by the closing rings. */
function buildStates(stage: Stage): State[][] {
  const loose = scatter(stage);
  const chart: Array<[number, number]> = [];
  BLOCK_COLUMNS.forEach((h, col) => {
    for (let row = 0; row < h; row++) chart.push([col, row]);
  });

  return SERVICE_BLOCKS.map((_, i) => {
    // 0 · Capital: loose services drifting around the brand.
    const s0: State = {
      pos: loose[i],
      rot: new THREE.Euler((rand(i + 4) - 0.5) * 0.7, (rand(i + 5) - 0.5) * 1, (rand(i + 6) - 0.5) * 0.4),
      scale: 0.5,
    };
    // 1 · Capability: an ordered lattice ring around the brand.
    const a = (i / N) * Math.PI * 2;
    const layer = i % 3;
    const ringR = 1.8 + layer * 0.36;
    const s1: State = {
      pos: new THREE.Vector3(Math.cos(a) * ringR, (layer - 1) * 0.62, Math.sin(a) * ringR),
      rot: new THREE.Euler(0, -a, 0),
      scale: 0.46,
    };
    // 2 · Operations: two tilted orbits (animated over time in the frame loop).
    const s2: State = {
      pos: new THREE.Vector3(i % 2 ? 2.35 : 1.8, i % 2 ? 0.35 : -0.35, a),
      rot: new THREE.Euler(0.15, 0.4, 0.06),
      scale: 0.44,
    };
    // 3 · Reporting: platform columns; shared operations fold away under the base.
    const cell = chart[i];
    const s3: State = cell
      ? {
          pos: new THREE.Vector3((cell[0] - 2.5) * COL, BASE + cell[1] * STEP, 0),
          rot: new THREE.Euler(0, 0, 0),
          scale: 0.47,
        }
      : { pos: new THREE.Vector3(((i % 6) - 2.5) * COL, BASE - 0.5, 0), rot: new THREE.Euler(0, 0, 0), scale: 0 };
    const slot = finaleSlots.get(i)!;
    const s4: State = {
      pos: new THREE.Vector3(RING_RADIUS, slot.row === 0 ? 1.31 : -1.31, slot.angle),
      rot: new THREE.Euler(),
      scale: 0.56,
    };
    return [s0, s1, s2, s3, s4];
  });
}

const LOGO_STATES = [
  { pos: new THREE.Vector3(0, 0, 0), scale: 1.2 },
  { pos: new THREE.Vector3(0, 0, 0), scale: 1 },
  { pos: new THREE.Vector3(0, 0, 0), scale: 0.95 },
  { pos: new THREE.Vector3(-1.5 * COL, 1.3, 0), scale: 0.72 },
  { pos: new THREE.Vector3(0, 0, 0), scale: 0.95 },
];
const CAMERA_STATES = [
  new THREE.Vector3(0, 0.2, CAM_Z),
  new THREE.Vector3(0, 2.2, 7.6),
  new THREE.Vector3(1.2, 1.2, 7.2),
  new THREE.Vector3(0.4, 0.5, 8.2),
  new THREE.Vector3(0, 0, FINALE_CAM_Z),
];

// Scratch objects reused every frame (module scope: no per-frame allocation).
const dummy = new THREE.Object3D();
const tmpPos = new THREE.Vector3();
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const qA = new THREE.Quaternion();
const qB = new THREE.Quaternion();
const blockRotation = new THREE.Euler();
const camTarget = new THREE.Vector3();

function resolve(s: State, k: number, t: number, out: THREE.Vector3, rotation: THREE.Quaternion) {
  const rot = blockRotation;
  if (k === 4) {
    const direction = Math.sign(s.pos.y);
    const angle = s.pos.z + t * 0.12 * direction;
    const z = Math.cos(angle) * s.pos.x;
    out.set(Math.sin(angle) * s.pos.x, s.pos.y + direction * z * 0.17, z);
    rot.set(direction * 0.08, angle + 0.16, 0);
  } else if (k === 2) {
    const ang = s.pos.z + t * 0.55 * (s.pos.y > 0 ? 1 : -1);
    const r = s.pos.x;
    out.set(Math.cos(ang) * r, s.pos.y + Math.sin(ang * 2) * 0.25, Math.sin(ang) * r);
    out.applyAxisAngle(X_AXIS, s.pos.y > 0 ? 0.35 : -0.25);
    rot.copy(s.rot);
  } else {
    out.copy(s.pos);
    rot.copy(s.rot);
    if (k === 1) {
      out.applyAxisAngle(THREE.Object3D.DEFAULT_UP, t * 0.12);
      rot.y += t * 0.12;
    }
  }
  rotation.setFromEuler(rot);
}

function Scene({ progress, reducedMotion }: { progress: MotionValue<number>; reducedMotion: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const logo = useRef<THREE.Group>(null);
  const geometry = useBlockGeometry();
  const material = useBlockMaterial();

  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const width = useThree((s) => s.size.width);
  const stage = useMemo<Stage>(() => {
    const narrow = width < 768;
    const halfHeight = FINALE_CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const halfWidth = halfHeight * aspect;
    return {
      aspect,
      narrow,
      x: narrow ? 0 : halfWidth * 0.47,
      scale: narrow
        ? Math.min(halfWidth / 3.4, halfHeight / 2.9)
        : Math.min(halfWidth * 0.42 / 3, 1.13),
    };
  }, [aspect, width]);
  const states = useMemo(() => buildStates(stage), [stage]);

  useFrame(({ clock, camera, pointer }, delta) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    const p = THREE.MathUtils.clamp(progress.get(), 0, 1);
    const transition = TRANSITIONS.findIndex(([, end]) => p < end);
    const k = reducedMotion
      ? (p >= 0.75 ? 4 : Math.floor(p * 4))
      : (transition === -1 ? 4 : transition);
    const next = reducedMotion ? k : Math.min(4, k + 1);
    const interval = TRANSITIONS[k];
    const local = interval && !reducedMotion ? smooth((p - interval[0]) / (interval[1] - interval[0])) : 0;

    const m = mesh.current;
    if (m) {
      for (let i = 0; i < N; i++) {
        const a = states[i][k];
        const b = states[i][next];
        resolve(a, k, t, tmpA, qA);
        resolve(b, next, t, tmpB, qB);
        tmpPos.lerpVectors(tmpA, tmpB, local);
        // gentle float so nothing ever feels frozen
        if (!reducedMotion && k < 3) {
          tmpPos.y += Math.sin(t * 0.8 + i) * 0.03 * (next === 3 ? 1 - local : 1);
        }
        dummy.position.copy(tmpPos);
        dummy.quaternion.slerpQuaternions(qA, qB, local);
        if (k === 0 && !reducedMotion) {
          // sway instead of tumbling, so the service names stay readable
          dummy.rotation.y += Math.sin(t * 0.5 + i * 1.7) * 0.22 * (1 - local);
          dummy.rotation.x += Math.cos(t * 0.4 + i) * 0.12 * (1 - local);
        }
        dummy.scale.setScalar(THREE.MathUtils.lerp(a.scale, b.scale, local));
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
    }

    const mark = logo.current;
    if (mark) {
      const sa = LOGO_STATES[k];
      const sb = LOGO_STATES[next];
      mark.position.lerpVectors(sa.pos, sb.pos, local);
      mark.position.y += Math.sin(t * 1.1) * 0.06;
      mark.scale.setScalar(THREE.MathUtils.lerp(sa.scale, sb.scale, local));
      // one full turn per chapter change, otherwise a slow sway facing the reader
      mark.rotation.y = (k < 3 ? k + local : 3) * Math.PI * 2 + Math.sin(t * 0.6) * 0.26 - 0.12;
      mark.rotation.x = Math.sin(t * 0.45) * 0.08;
    }

    camTarget.lerpVectors(CAMERA_STATES[k], CAMERA_STATES[next], local);
    if (!reducedMotion && k < 4) {
      const parallax = k === 3 ? 1 - local : 1;
      camTarget.x += pointer.x * 0.5 * parallax;
      camTarget.y += pointer.y * 0.35 * parallax;
    }
    camera.position.lerp(camTarget, reducedMotion ? 1 : 1 - Math.pow(0.001, delta));
    camera.lookAt(0, 0, 0);
  });

  return (
    <group position={[stage.x, 0, 0]} scale={stage.scale}>
      <instancedMesh ref={mesh} args={[geometry, material, N]} frustumCulled={false} />
      <LogoMark3D ref={logo} />
    </group>
  );
}

export default function StoryCanvas({
  progress,
  active,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  return (
    <Canvas
      frameloop={ready && active ? "always" : "never"}
      dpr={[1, typeof window !== "undefined" && window.innerWidth < 768 ? 1.25 : 1.5]}
      camera={{ position: [0, 0.2, CAM_Z], fov: FOV }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Warmup onReady={onReady} />
      <StudioLights />
      <Scene progress={progress} reducedMotion={reducedMotion} />
      <Sparkles count={typeof window !== "undefined" && window.innerWidth < 768 ? 35 : 70} scale={[12, 7, 6]} size={2.2} speed={reducedMotion ? 0 : 0.25} opacity={0.5} color="#2FBEA0" />
    </Canvas>
  );
}
