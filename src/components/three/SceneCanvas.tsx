"use client";

import type { ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { dprForTier } from "@/lib/quality";
import type { SceneProps } from "@/components/three/SceneHost";

interface SceneCanvasProps extends SceneProps {
  children: ReactNode;
  camera?: { position: [number, number, number]; fov?: number; near?: number; far?: number };
  /** CSS touch-action for the canvas. "pan-y" keeps vertical page scrolling working on touch screens. */
  touchAction?: "pan-y" | "auto";
  /** Transparent canvas so the page gradient shows through (used by small hero objects). */
  transparent?: boolean;
}

/**
 * Shared canvas settings: dpr 1 to 1.5 (1 on lite), no shadows, no post-processing,
 * rendering paused while off-screen, and a safe handler for WebGL context loss.
 */
export function SceneCanvas({
  tier,
  active,
  onFail,
  children,
  camera = { position: [0, 2, 8], fov: 45 },
  touchAction = "pan-y",
  transparent = false,
}: SceneCanvasProps) {
  return (
    <Canvas
      dpr={dprForTier(tier)}
      frameloop={active ? "always" : "never"}
      camera={camera}
      shadows={false}
      gl={{ antialias: tier === "full", alpha: transparent, powerPreference: "high-performance" }}
      style={{ touchAction }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
          onFail();
        });
      }}
    >
      {children}
    </Canvas>
  );
}
