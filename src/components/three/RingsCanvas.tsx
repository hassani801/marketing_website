"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/** Two interlocking rings — capital (navy) and capability (teal) — that turn toward the pointer. */
function Rings() {
  const group = useRef<THREE.Group>(null);
  const navy = useRef<THREE.Mesh>(null);
  const teal = useRef<THREE.Mesh>(null);

  useFrame(({ pointer, clock }, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.8 + clock.elapsedTime * 0.15, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.5 + 0.25, 3, delta);
    if (navy.current) navy.current.rotation.z += delta * 0.25;
    if (teal.current) teal.current.rotation.z -= delta * 0.3;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={group}>
        <mesh ref={navy} position={[-0.62, 0, 0]}>
          <torusGeometry args={[1, 0.24, 48, 160]} />
          <meshPhysicalMaterial color="#1B3052" roughness={0.18} metalness={0.35} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh ref={teal} position={[0.62, 0, 0]}>
            <torusGeometry args={[1, 0.24, 48, 160]} />
            <meshPhysicalMaterial
              color="#2FBEA0"
              roughness={0.1}
              metalness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.05}
              iridescence={0.4}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function RingsCanvas({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, typeof window !== "undefined" && window.innerWidth < 768 ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} />
      <Rings />
      <ContactShadows position={[0, -1.9, 0]} opacity={0.35} scale={8} blur={2.6} far={4} color="#0E1B32" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, -5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-5, 0, 3]} rotation-y={Math.PI / 2} scale={[5, 5, 1]} color="#e8f6f2" />
        <Lightformer form="ring" intensity={1.2} position={[5, 1, 3]} rotation-y={-Math.PI / 2} scale={2.5} color="#2FBEA0" />
      </Environment>
    </Canvas>
  );
}
