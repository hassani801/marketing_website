"use client";

import { useEffect, useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";

/**
 * Compiles the scene's shaders in the background and draws one frame before
 * anything is shown. Without it the GPU compiles on the first visible frame,
 * which freezes scrolling for a second or more. Must be the first child of <Canvas>.
 */
export function Warmup({ onReady }: { onReady: () => void }) {
  const get = useThree((s) => s.get);

  useLayoutEffect(() => {
    // Reading shader logs blocks until the GPU is done; only useful while developing.
    get().gl.debug.checkShaderErrors = process.env.NODE_ENV === "development";
  }, [get]);

  useEffect(() => {
    let live = true;
    const { gl, scene, camera } = get();
    const finish = () => {
      if (!live) return;
      gl.render(scene, camera); // uploads textures and geometry
      onReady();
    };
    gl.compileAsync(scene, camera).then(finish, finish);
    return () => {
      live = false;
    };
  }, [get, onReady]);

  return null;
}
