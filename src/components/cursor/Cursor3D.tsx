"use client";

import { useEffect, useRef } from "react";

/**
 * 3D cursor for fine pointers:
 *  - a glossy orb (lit sphere) that follows the pointer closely,
 *  - a lagging ring that tilts in 3D with pointer velocity,
 *  - a click burst (tilted shock rings + sparks),
 *  - magnetic 3D tilt for [data-magnetic] buttons and [data-tilt] cards,
 *  - an optional label from [data-cursor-label].
 * Text fields keep the native caret. Touch and reduced-motion users keep the
 * normal cursor.
 */
const INTERACTIVE = 'a, button, [role="button"], summary, label, [data-cursor-label], [data-magnetic], [data-tilt]';
const TEXT_FIELDS = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, select, [contenteditable="true"]';

export function Cursor3D() {
  const orbRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const root = document.documentElement;
    root.classList.add("has-3d-cursor");

    const orb = orbRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    const burstLayer = burstRef.current!;

    const target = { x: -100, y: -100 };
    const orbPos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let ringScale = 1;
    let orbScale = 1;
    let pressed = false;
    let hovering = false;
    let hidden = true;
    let textMode = false;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    let raf = 0;

    const release = (el: HTMLElement | null, kind: "magnet" | "tilt") => {
      if (!el) return;
      el.style.transition = "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "";
      if (kind === "tilt") {
        el.style.removeProperty("--glare-x");
        el.style.removeProperty("--glare-y");
        el.removeAttribute("data-tilting");
      }
      window.setTimeout(() => {
        el.style.transition = "";
      }, 620);
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (hidden) {
        hidden = false;
        orbPos.x = ringPos.x = e.clientX;
        orbPos.y = ringPos.y = e.clientY;
      }
      const el = e.target instanceof Element ? e.target : null;
      textMode = !!el?.closest(TEXT_FIELDS);
      const interactive = el?.closest<HTMLElement>(INTERACTIVE) ?? null;
      hovering = !!interactive && !textMode;
      label.textContent = interactive?.getAttribute("data-cursor-label") ?? "";

      const m = el?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) {
        release(magnet, "magnet");
        magnet = m;
      }
      const t = el?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (t !== tilt) {
        release(tilt, "tilt");
        tilt = t;
      }
    };

    const onLeave = () => {
      hidden = true;
      release(magnet, "magnet");
      release(tilt, "tilt");
      magnet = tilt = null;
    };

    const spawnBurst = (x: number, y: number) => {
      const wrap = document.createElement("div");
      wrap.className = "cursor-burst";
      wrap.style.left = `${x}px`;
      wrap.style.top = `${y}px`;
      wrap.innerHTML =
        '<span class="cursor-burst__ring"></span><span class="cursor-burst__ring cursor-burst__ring--2"></span>' +
        Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45 + 22}deg"></i>`).join("");
      burstLayer.appendChild(wrap);
      window.setTimeout(() => wrap.remove(), 900);
    };

    const onDown = (e: PointerEvent) => {
      pressed = true;
      if (!textMode) spawnBurst(e.clientX, e.clientY);
    };
    const onUp = () => {
      pressed = false;
    };

    const tick = () => {
      // Orb follows tightly, ring lags behind: the gap gives depth.
      orbPos.x += (target.x - orbPos.x) * 0.38;
      orbPos.y += (target.y - orbPos.y) * 0.38;
      const vx = target.x - ringPos.x;
      const vy = target.y - ringPos.y;
      ringPos.x += vx * 0.16;
      ringPos.y += vy * 0.16;

      const wantRing = hovering ? 1.9 : 1;
      const wantOrb = textMode ? 0 : pressed ? 0.62 : hovering ? 0.55 : 1;
      ringScale += ((pressed ? wantRing * 0.82 : wantRing) - ringScale) * 0.18;
      orbScale += (wantOrb - orbScale) * 0.25;

      const speed = Math.min(Math.hypot(vx, vy), 120);
      const rx = Math.max(-55, Math.min(55, -vy * 0.9));
      const ry = Math.max(-55, Math.min(55, vx * 0.9));
      const stretch = 1 + speed / 600;

      const visible = hidden || textMode ? "0" : "1";
      orb.style.opacity = visible;
      ring.style.opacity = visible;
      orb.style.transform = `translate3d(${orbPos.x}px, ${orbPos.y}px, 0) translate(-50%, -50%) scale(${orbScale})`;
      ring.style.transform =
        `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) ` +
        `perspective(240px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${ringScale * stretch}, ${ringScale / stretch})`;
      ring.dataset.hover = hovering ? "true" : "false";

      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (target.x - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (target.y - (r.top + r.height / 2)) / (r.height / 2);
        magnet.style.transform =
          `perspective(700px) translate3d(${dx * 7}px, ${dy * 5}px, 0) ` +
          `rotateX(${-dy * 9}deg) rotateY(${dx * 11}deg) scale(${pressed ? 0.96 : 1.02})`;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (target.x - r.left) / r.width;
        const py = (target.y - r.top) / r.height;
        tilt.setAttribute("data-tilting", "");
        tilt.style.setProperty("--glare-x", `${px * 100}%`);
        tilt.style.setProperty("--glare-y", `${py * 100}%`);
        tilt.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg) translateZ(0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-3d-cursor");
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-3d">
      <div ref={burstRef} />
      <div ref={ringRef} className="cursor-3d__ring">
        <span ref={labelRef} className="cursor-3d__label" />
      </div>
      <div ref={orbRef} className="cursor-3d__orb" />
    </div>
  );
}
