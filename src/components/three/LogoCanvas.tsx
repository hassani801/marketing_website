"use client";

import { useCallback, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { LogoMark3D, StudioLights } from "@/components/three/brand3d";
import { Warmup } from "@/components/three/Warmup";

const CYCLE = 9; // seconds between full turns
const TURN = 2.4; // seconds one turn takes

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** The mark spins in, sways facing the reader, turns once per cycle and leans toward the pointer. */
function Scene({ still }: { still: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const logo = useRef<THREE.Group>(null);
  const time = useRef(0);
  const viewport = useThree((s) => s.viewport);
  const fit = Math.min(1.35, viewport.width / 2.7, viewport.height / 2.95);

  useFrame(({ pointer }, rawDelta) => {
    if (still) return;
    // Own clock: it pauses off screen, so the entrance is always seen.
    const delta = Math.min(rawDelta, 0.05);
    time.current += delta;
    const t = time.current;
    const mark = logo.current;
    if (mark) {
      const enter = 1 - Math.pow(1 - Math.min(1, t / 1.6), 3);
      const turn = easeInOut(Math.min(1, Math.max(0, (t % CYCLE) - (CYCLE - TURN)) / TURN));
      mark.rotation.y = (enter - 1) * Math.PI * 1.5 + turn * Math.PI * 2 + Math.sin(t * 0.7) * 0.4;
      mark.rotation.x = Math.sin(t * 0.5) * 0.07;
      mark.position.y = Math.sin(t * 1.1) * 0.05;
      mark.scale.setScalar(0.6 + 0.4 * enter);
    }
    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, pointer.x * 0.35, 3, delta);
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -pointer.y * 0.2, 3, delta);
    }
  });

  return (
    <group scale={fit} position={[0, 0.16 * fit, 0]}>
      <group ref={rig} rotation={still ? [0, -0.35, 0] : undefined}>
        <LogoMark3D ref={logo} />
      </group>
      <ContactShadows resolution={256} position={[0, -1.2, 0]} opacity={0.3} scale={4} blur={2.4} far={2.4} color="#0E1B32" />
    </group>
  );
}

export default function LogoCanvas({ active, still }: { active: boolean; still: boolean }) {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  return (
    <Canvas
      frameloop={!ready ? "never" : still ? "demand" : active ? "always" : "never"}
      dpr={[1, typeof window !== "undefined" && window.innerWidth < 768 ? 1.25 : 1.5]}
      camera={{ position: [0, 0.35, 7], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <Warmup onReady={onReady} />
      <StudioLights />
      <Scene still={still} />
    </Canvas>
  );
}
