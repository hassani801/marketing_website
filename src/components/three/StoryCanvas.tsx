"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { RoundedBoxGeometry } from "three-stdlib";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

const N = 60;
const X_AXIS = new THREE.Vector3(1, 0, 0);
const BAR_HEIGHTS = [4, 5, 6, 7, 8, 10]; // 40 cubes form the rising chart
const STEP = 0.34;
const COL = 0.5;
const BASE = -1.75;

type State = { pos: THREE.Vector3; rot: THREE.Euler; scale: number };

function smooth(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

/** Target layout of every cube for each of the four chapters. */
function buildStates(): State[][] {
  const rand = (seed: number) => {
    const x = Math.sin(seed * 999.13) * 43758.5453;
    return x - Math.floor(x);
  };
  const chart: Array<[number, number]> = [];
  BAR_HEIGHTS.forEach((h, col) => {
    for (let row = 0; row < h; row++) chart.push([col, row]);
  });

  return Array.from({ length: N }, (_, i) => {
    // 0 · Capital: scattered far away, small — potential, not yet structured.
    const th = rand(i + 1) * Math.PI * 2;
    const ph = Math.acos(2 * rand(i + 7) - 1);
    const r = 6.5 + rand(i + 3) * 4;
    const s0: State = {
      pos: new THREE.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th) - 2),
      rot: new THREE.Euler(rand(i + 4) * 6, rand(i + 5) * 6, 0),
      scale: 0.28,
    };
    // 1 · Capability: an ordered lattice ring around the asset.
    const a = (i / N) * Math.PI * 2;
    const layer = i % 3;
    const ringR = 2.35 + layer * 0.42;
    const s1: State = {
      pos: new THREE.Vector3(Math.cos(a) * ringR, (layer - 1) * 0.42, Math.sin(a) * ringR),
      rot: new THREE.Euler(0, -a, 0),
      scale: 0.34,
    };
    // 2 · Operations: parcels on two tilted orbits (animated over time in the frame loop).
    const s2: State = {
      pos: new THREE.Vector3(i % 2 ? 2.9 : 2.2, i % 2 ? 0.35 : -0.35, a),
      rot: new THREE.Euler(0.4, a, 0.2),
      scale: 0.3,
    };
    // 3 · Reporting: a rising bar chart; leftovers fold away under the base.
    const cell = chart[i];
    const s3: State = cell
      ? {
          pos: new THREE.Vector3((cell[0] - 2.5) * COL, BASE + cell[1] * STEP, 0),
          rot: new THREE.Euler(0, 0, 0),
          scale: 0.31,
        }
      : { pos: new THREE.Vector3((i % 6 - 2.5) * COL, BASE - 0.5, 0), rot: new THREE.Euler(0, 0, 0), scale: 0 };
    return [s0, s1, s2, s3];
  });
}

const SPHERE_STATES = [
  { pos: new THREE.Vector3(0, 0, 0), scale: 1.15 },
  { pos: new THREE.Vector3(0, 0, 0), scale: 0.95 },
  { pos: new THREE.Vector3(0, 0, 0), scale: 0.85 },
  { pos: new THREE.Vector3((5 - 2.5) * COL, BASE + 10 * STEP + 0.12, 0), scale: 0.26 },
];
const CAMERA_STATES = [
  new THREE.Vector3(0, 0.2, 7.2),
  new THREE.Vector3(0, 2.2, 7.6),
  new THREE.Vector3(1.2, 1.2, 7.2),
  new THREE.Vector3(0.4, 0.5, 8.2),
];


// Scratch objects reused every frame (module scope: no per-frame allocation).
const dummy = new THREE.Object3D();
const tmpPos = new THREE.Vector3();
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const qA = new THREE.Quaternion();
const qB = new THREE.Quaternion();
const camTarget = new THREE.Vector3();

/** Resolve a chapter state to a concrete position (chapter 2 orbits over time). */
function resolve(s: State, k: number, t: number, out: THREE.Vector3) {
  if (k === 2) {
    const ang = s.pos.z + t * 0.55 * (s.pos.y > 0 ? 1 : -1);
    const r = s.pos.x;
    out.set(Math.cos(ang) * r, s.pos.y + Math.sin(ang * 2) * 0.25, Math.sin(ang) * r);
    out.applyAxisAngle(X_AXIS, s.pos.y > 0 ? 0.35 : -0.25);
    return out;
  }
  return out.copy(s.pos);
}

function Scene({ progress }: { progress: MotionValue<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const sphere = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);
  const states = useMemo(() => buildStates(), []);
  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 3, 0.14), []);
  const colors = useMemo(() => {
    const palette = ["#F2F4F7", "#1B3052", "#F2F4F7", "#2FBEA0", "#26406b"];
    const arr = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      c.set(palette[i % palette.length]);
      arr.set([c.r, c.g, c.b], i * 3);
    }
    return arr;
  }, []);

  const { camera, pointer, viewport } = useThree();
  const stageX = viewport.aspect > 1.2 ? Math.min(2.4, viewport.aspect * 1.05) : 0;
  // portrait screens: pull back and lift the object above the chapter text
  const narrow = viewport.aspect < 0.9;
  const zoom = narrow ? 1.7 : 1;
  const stageY = narrow ? 1.6 : 0;


  useFrame((stateR, delta) => {
    const t = stateR.clock.elapsedTime;
    const p = Math.min(0.9999, Math.max(0, progress.get())) * 3;
    const k = Math.floor(p);
    const local = smooth((p - k - 0.18) / 0.64); // hold each chapter, then move
    const next = Math.min(3, k + 1);

    const m = mesh.current;
    if (m) {
      for (let i = 0; i < N; i++) {
        const a = states[i][k];
        const b = states[i][next];
        resolve(a, k, t, tmpA);
        resolve(b, next, t, tmpB);
        tmpPos.lerpVectors(tmpA, tmpB, local);
        // gentle float so nothing ever feels frozen
        tmpPos.y += Math.sin(t * 0.8 + i) * 0.03 * (k === 3 && local > 0.5 ? 0 : 1);
        qA.setFromEuler(a.rot);
        qB.setFromEuler(b.rot);
        dummy.position.copy(tmpPos);
        dummy.quaternion.slerpQuaternions(qA, qB, local);
        if (k === 0 && local < 0.5) dummy.rotation.x += t * 0.2;
        dummy.scale.setScalar(THREE.MathUtils.lerp(a.scale, b.scale, local));
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
    }

    const sp = sphere.current;
    if (sp) {
      const sa = SPHERE_STATES[k];
      const sb = SPHERE_STATES[next];
      sp.position.lerpVectors(sa.pos, sb.pos, local);
      sp.position.y += Math.sin(t * 1.1) * 0.06;
      sp.scale.setScalar(THREE.MathUtils.lerp(sa.scale, sb.scale, local));
      sp.rotation.y += delta * 0.4;
    }

    const g = group.current;
    if (g) {
      if (k >= 2 && local > 0.2 && next === 3) {
        // settle facing the camera so the chart reads clearly
        const home = Math.round(g.rotation.y / (Math.PI * 2)) * Math.PI * 2;
        g.rotation.y = THREE.MathUtils.damp(g.rotation.y, home, 3, delta);
      } else if (k < 3) {
        g.rotation.y += delta * (k === 0 ? 0.04 : 0.12); // the lattice slowly turns
      }
    }

    camTarget.lerpVectors(CAMERA_STATES[k], CAMERA_STATES[next], local).multiplyScalar(zoom);
    camTarget.x += pointer.x * 0.5;
    camTarget.y += pointer.y * 0.35;
    camera.position.lerp(camTarget, 1 - Math.pow(0.001, delta));
    camera.lookAt(0, 0, 0);
  });

  return (
    <group position={[stageX, stageY, 0]}>
      <group ref={group}>
        <instancedMesh ref={mesh} args={[geometry, undefined, N]} castShadow>
          <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
          <meshPhysicalMaterial roughness={0.22} metalness={0.15} clearcoat={1} clearcoatRoughness={0.12} />
        </instancedMesh>
      </group>
      <mesh ref={sphere}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial
          color="#2FBEA0"
          roughness={0.08}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.05}
          iridescence={0.35}
          emissive="#0b4c46"
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}

export default function StoryCanvas({
  progress,
  active,
}: {
  progress: MotionValue<number>;
  active: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, typeof window !== "undefined" && window.innerWidth < 768 ? 1.5 : 1.75]}
      camera={{ position: [0, 0.2, 7.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={18} color="#2FBEA0" />
      <Scene progress={progress} />
      <Sparkles count={typeof window !== "undefined" && window.innerWidth < 768 ? 35 : 70} scale={[12, 7, 6]} size={2.2} speed={0.25} opacity={0.5} color="#2FBEA0" />
      {/* Studio reflections built from light panels: no HDR download needed. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 4, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#bfe9df" />
        <Lightformer form="ring" intensity={1.6} position={[5, 2, 3]} rotation-y={-Math.PI / 2} scale={3} color="#2FBEA0" />
        <Lightformer form="rect" intensity={0.6} position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#1B3052" />
      </Environment>
    </Canvas>
  );
}
