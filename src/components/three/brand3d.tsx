"use client";

import { forwardRef, useEffect, useMemo } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { RoundedBoxGeometry } from "three-stdlib";
import * as THREE from "three";
import { SERVICE_BLOCKS, type ServiceBlock } from "@/data/service-blocks";

/* ------------------------------------------------------------------ */
/* Crestora mark, extruded                                              */
/* ------------------------------------------------------------------ */

// Measured on the supplied 1600px artwork (public/brand/crestora-logo-original.jpg)
// and normalised so the outer radius of the C is 1. Keep these proportions.
const PX = 1 / 390;
const at = (x: number, y: number) => new THREE.Vector2((x - 801) * PX, (584 - y) * PX);
const C_OUTER = 1;
const C_INNER = 297 * PX;
const LINE_HALF = 30.5 * PX;
const LINE_POINTS = [at(632, 720), at(744, 544), at(824, 656), at(920, 464)];
const NODE_OUTER = 51 * PX;
const NODE_INNER = 25.5 * PX;
const DEPTH = 0.2;
const BEVEL = 0.035;

function letterShape() {
  const a = Math.PI / 4;
  const b = (Math.PI * 7) / 4;
  const mid = (C_OUTER + C_INNER) / 2;
  const cap = (C_OUTER - C_INNER) / 2;
  const s = new THREE.Shape();
  s.absarc(0, 0, C_OUTER, a, b, false);
  s.absarc(Math.cos(b) * mid, Math.sin(b) * mid, cap, b, b + Math.PI, false);
  s.absarc(0, 0, C_INNER, b, a, true);
  s.absarc(Math.cos(a) * mid, Math.sin(a) * mid, cap, a + Math.PI, a + Math.PI * 2, false);
  return s;
}

function strokeShape(from: THREE.Vector2, to: THREE.Vector2, flatEnd: boolean) {
  const ang = Math.atan2(to.y - from.y, to.x - from.x);
  const nx = Math.cos(ang + Math.PI / 2) * LINE_HALF;
  const ny = Math.sin(ang + Math.PI / 2) * LINE_HALF;
  const s = new THREE.Shape();
  s.absarc(from.x, from.y, LINE_HALF, ang + Math.PI / 2, ang + Math.PI * 1.5, false);
  if (flatEnd) {
    s.lineTo(to.x - nx, to.y - ny);
    s.lineTo(to.x + nx, to.y + ny);
  } else {
    s.absarc(to.x, to.y, LINE_HALF, ang - Math.PI / 2, ang + Math.PI / 2, false);
  }
  s.closePath();
  return s;
}

function growthShapes() {
  const node = LINE_POINTS[3];
  // Stop inside the ring so the hole of the node stays open.
  const stop = node.clone().add(LINE_POINTS[2].clone().sub(node).setLength(38 * PX));
  const ring = new THREE.Shape();
  ring.absarc(node.x, node.y, NODE_OUTER, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(node.x, node.y, NODE_INNER, 0, Math.PI * 2, true);
  ring.holes.push(hole);
  return [
    strokeShape(LINE_POINTS[0], LINE_POINTS[1], false),
    strokeShape(LINE_POINTS[1], LINE_POINTS[2], false),
    strokeShape(LINE_POINTS[2], stop, true),
    ring,
  ];
}

function extrude(shapes: THREE.Shape | THREE.Shape[], bevel: number) {
  const g = new THREE.ExtrudeGeometry(shapes, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel, // keep the original outline
    bevelSegments: 6,
    curveSegments: 72,
  });
  g.translate(0.12, 0, -DEPTH / 2);
  return g;
}

/** The Crestora Digital mark as a solid, glossy 3D object. Outer radius = 1. */
export const LogoMark3D = forwardRef<THREE.Group>(function LogoMark3D(_, ref) {
  const letter = useMemo(() => extrude(letterShape(), BEVEL), []);
  const growth = useMemo(() => extrude(growthShapes(), BEVEL * 0.6), []);
  useEffect(
    () => () => {
      letter.dispose();
      growth.dispose();
    },
    [letter, growth]
  );
  return (
    <group ref={ref}>
      <mesh geometry={letter}>
        <meshPhysicalMaterial
          color="#33568a"
          emissive="#1e3a5f"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>
      <mesh geometry={growth}>
        <meshPhysicalMaterial
          color="#1fa799"
          emissive="#1fa799"
          emissiveIntensity={0.35}
          roughness={0.14}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>
    </group>
  );
});

/* ------------------------------------------------------------------ */
/* Service blocks: one texture atlas, one draw call                     */
/* ------------------------------------------------------------------ */

const GRID = 6; // 6 x 6 tiles
const TILE = 320;
const PLATFORM_NAMES = new Set(["eBay", "AdSense", "TikTok Shop", "Etsy", "YouTube", "Vinted"]);
const COMING_SOON = new Set<ServiceBlock["group"]>(["etsy", "youtube", "vinted"]);
const PLATFORM_LOGOS = [
  { label: "eBay", file: "ebay.svg", wordmark: true, background: "#f2f4f7" },
  { label: "AdSense", file: "adsense.svg", wordmark: false, background: "#f2f4f7" },
  { label: "TikTok Shop", file: "tiktok.png", wordmark: true, background: "#151923" },
  { label: "Etsy", file: "etsy.svg", wordmark: true, background: "#f2f4f7" },
  { label: "YouTube", file: "youtube.svg", wordmark: false, background: "#172c4b" },
  { label: "Vinted", file: "vinted.svg", wordmark: true, background: "#f2f4f7" },
];
type PlatformLogo = (typeof PLATFORM_LOGOS)[number] & { image: HTMLImageElement };

function tileColors(b: ServiceBlock, i: number): [bg: string, ink: string] {
  if (COMING_SOON.has(b.group)) return PLATFORM_NAMES.has(b.label) ? ["#2c5488", "#ffffff"] : ["#1b3052", "#ffffff"];
  if (PLATFORM_NAMES.has(b.label) || (b.group === "ops" && i % 3 === 0)) return ["#2fbea0", "#0e1b32"];
  return ["#f2f4f7", "#0e1b32"];
}

function drawAtlas(canvas: HTMLCanvasElement, logos?: Map<string, PlatformLogo>) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const family =
    getComputedStyle(document.documentElement).getPropertyValue("--font-figtree").trim() || "sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  SERVICE_BLOCKS.forEach((b, i) => {
    const x = (i % GRID) * TILE;
    const y = Math.floor(i / GRID) * TILE;
    const [bg, ink] = tileColors(b, i);
    const logo = logos?.get(b.label);
    ctx.fillStyle = logo?.background ?? bg;
    ctx.fillRect(x, y, TILE, TILE);

    if (logo) {
      const { image, wordmark } = logo;
      const fit = Math.min((wordmark ? 250 : 150) / image.naturalWidth, 132 / image.naturalHeight);
      const width = image.naturalWidth * fit;
      const height = image.naturalHeight * fit;
      const centerY = wordmark ? TILE / 2 : 120;
      ctx.drawImage(image, x + (TILE - width) / 2, y + centerY - height / 2, width, height);
      if (!wordmark) {
        ctx.font = `600 52px ${family}`;
        ctx.fillStyle = ink;
        ctx.fillText(b.label, x + TILE / 2, y + 230);
      }
      return;
    }

    const words = b.label.split(" ");
    const lines = words.length < 2 ? words : [words.slice(0, -1).join(" "), words[words.length - 1]];
    let size = 62;
    ctx.font = `600 ${size}px ${family}`;
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    size = Math.min(size, (size * 256) / widest);
    ctx.font = `600 ${size}px ${family}`;

    const icon = lines.length > 1 ? 112 : 132;
    ctx.save();
    ctx.translate(x + TILE / 2 - icon / 2, y + (lines.length > 1 ? 36 : 48));
    ctx.scale(icon / 24, icon / 24);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.9;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    b.paths.forEach((d) => ctx.stroke(new Path2D(d)));
    ctx.restore();

    ctx.fillStyle = ink;
    const baseY = y + (lines.length > 1 ? 190 : 234);
    lines.forEach((l, n) => ctx.fillText(l, x + TILE / 2, baseY + n * size * 1.02));
  });
}

/** Rounded cube geometry carrying each instance's atlas tile. */
export function useBlockGeometry() {
  const geometry = useMemo(() => {
    const g = new RoundedBoxGeometry(1, 1, 1, 4, 0.11);
    const tiles = new Float32Array(SERVICE_BLOCKS.length * 2);
    SERVICE_BLOCKS.forEach((_, i) => {
      tiles[i * 2] = (i % GRID) / GRID;
      tiles[i * 2 + 1] = 1 - (Math.floor(i / GRID) + 1) / GRID;
    });
    g.setAttribute("aTile", new THREE.InstancedBufferAttribute(tiles, 2));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}

export function useBlockMaterial() {
  const { material, texture, canvas } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = GRID * TILE;
    drawAtlas(canvas);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const material = new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
    });
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec2 aTile;")
        .replace(
          "#include <uv_vertex>",
          `#include <uv_vertex>\n vMapUv = aTile + clamp(uv, 0.02, 0.98) / ${GRID.toFixed(1)};`
        );
    };
    return { material, texture, canvas };
  }, []);

  useEffect(() => {
    let live = true;
    const logos = new Map<string, PlatformLogo>();
    const redraw = () => {
      if (!live) return;
      drawAtlas(canvas, logos);
      texture.needsUpdate = true;
    };
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-figtree").trim();
    if (family) {
      document.fonts.load(`600 48px ${family}`).then(redraw, () => {});
    }
    const assets = PLATFORM_LOGOS.map(async (logo) => {
      const image = new Image();
      image.src = `/brand/platforms/${logo.file}`;
      await image.decode();
      logos.set(logo.label, { ...logo, image });
    });
    void Promise.allSettled(assets).then(redraw);
    return () => {
      live = false;
      texture.dispose();
      material.dispose();
    };
  }, [canvas, material, texture]);

  return material;
}

/** Studio reflections built from light panels: no HDR download needed. */
export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={18} color="#2FBEA0" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 4, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#bfe9df" />
        <Lightformer form="ring" intensity={1.6} position={[5, 2, 3]} rotation-y={-Math.PI / 2} scale={3} color="#2FBEA0" />
        <Lightformer form="rect" intensity={0.6} position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#1B3052" />
      </Environment>
    </>
  );
}
