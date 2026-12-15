"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { LogoMark3D, StudioLights, useBlockGeometry, useBlockMaterial } from "@/components/three/brand3d";
import { SERVICE_BLOCKS, type ServiceBlock } from "@/data/service-blocks";

const N = SERVICE_BLOCKS.length;
const PER_RING = N / 2;
const RADIUS = 3.15;
const dummy = new THREE.Object3D();

/** The mark in the centre, every service on two counter-turning carousels around it. */
function Scene({ still, onPick }: { still: boolean; onPick: (block: ServiceBlock) => void }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const logo = useRef<THREE.Group>(null);
  const rig = useRef<THREE.Group>(null);
  const born = useRef<number | null>(null);
  const geometry = useBlockGeometry();
  const material = useBlockMaterial();
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const fit = Math.min(1, aspect / 1.55);

  // Mix the platforms across both rings instead of listing them in order.
  const slots = useMemo(() => SERVICE_BLOCKS.map((_, i) => (i * 7) % N), []);

  useFrame(({ clock, pointer }, delta) => {
    const now = clock.elapsedTime;
    born.current ??= now;
    const t = still ? 0 : now;
    const m = mesh.current;
    if (m) {
      for (let i = 0; i < N; i++) {
        const slot = slots[i];
        const top = slot < PER_RING;
        const a = ((slot % PER_RING) / PER_RING) * Math.PI * 2 + t * (top ? 0.16 : -0.16);
        const raw = still ? 1 : Math.min(1, Math.max(0, (now - born.current - 0.15 - slot * 0.015) / 0.8));
        const grow = 1 - Math.pow(1 - raw, 3);
        const r = RADIUS * (0.35 + 0.65 * grow);
        dummy.position.set(Math.sin(a) * r, (top ? 1.45 : -1.45) * grow + Math.sin(t * 0.8 + i) * 0.04, Math.cos(a) * r);
        dummy.rotation.set(top ? 0.1 : -0.1, a, 0);
        dummy.scale.setScalar(0.74 * grow);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
      m.computeBoundingSphere(); // keeps hover and click picking accurate
    }
    if (logo.current) {
      logo.current.rotation.y = Math.sin(t * 0.7) * 0.5;
      logo.current.position.y = Math.sin(t * 1.1) * 0.04;
    }
    if (rig.current && !still) {
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, 0.03 - pointer.y * 0.12, 3, delta);
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, pointer.x * 0.3, 3, delta);
    }
  });

  const pick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.instanceId !== undefined) onPick(SERVICE_BLOCKS[e.instanceId]);
  };

  return (
    <group ref={rig} scale={fit}>
      <instancedMesh
        ref={mesh}
        args={[geometry, material, N]}
        frustumCulled={false}
        onClick={pick}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      />
      <group scale={1.12}>
        <LogoMark3D ref={logo} />
      </group>
    </group>
  );
}

export default function MenuCanvas({
  still,
  onPick,
}: {
  still: boolean;
  onPick: (block: ServiceBlock) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 10], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <StudioLights />
      <Scene still={still} onPick={onPick} />
    </Canvas>
  );
}
