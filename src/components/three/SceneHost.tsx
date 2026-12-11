"use client";

import { Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { ErrorBoundary } from "@/components/three/ErrorBoundary";
import { SceneLoader } from "@/components/three/SceneLoader";
import { cn } from "@/lib/cn";
import { useQualityTier } from "@/lib/quality";

/** Props every 3D scene receives from the host. */
export interface SceneProps {
  tier: "full" | "lite";
  /** False while the scene is off-screen. The canvas stops rendering. */
  active: boolean;
  /** Call if WebGL fails (for example the context is lost). The host swaps back to the poster. */
  onFail: () => void;
}

interface SceneHostProps<P extends object> {
  scene: ComponentType<SceneProps & P>;
  /** Extra props passed straight through to the scene (for example the selected vehicle). */
  extra?: P;
  /** Static poster. Used for the "static" tier, while loading, and if WebGL fails. */
  poster: ReactNode;
  /** Text alternative describing the scene for screen readers. */
  label: string;
  className?: string;
  /** Mount immediately instead of waiting until the scene is near the viewport. */
  eager?: boolean;
  /** Allow pointer events on the canvas (drag, hover, click). */
  interactive?: boolean;
}

/**
 * Hosts one 3D scene with three quality tiers:
 *  full / lite -> the WebGL canvas (lazy-loaded, paused when off-screen)
 *  static      -> the poster only (no WebGL, reduced motion, Save-Data, low memory)
 * The poster is always rendered underneath, so the area is never blank or broken.
 */
export function SceneHost<P extends object = object>({ scene: Scene, extra, poster, label, className, eager, interactive }: SceneHostProps<P>) {
  const tier = useQualityTier();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(Boolean(eager));
  const [visible, setVisible] = useState(Boolean(eager));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const canvasMode = tier !== "static" && near && !failed;
  const sceneProps = {
    ...(extra ?? {}),
    tier: tier === "full" ? "full" : "lite",
    active: visible,
    onFail: () => setFailed(true),
  } as SceneProps & P;

  return (
    <div ref={ref} className={cn("relative isolate overflow-hidden", className)}>
      <p className="sr-only">{label}</p>
      <div className="absolute inset-0" aria-hidden="true">
        {poster}
      </div>
      {canvasMode && (
        <div className={cn("absolute inset-0", !interactive && "pointer-events-none")}>
          <ErrorBoundary fallback={null} onError={() => setFailed(true)}>
            <Suspense fallback={<SceneLoader />}>
              <Scene {...sceneProps} />
            </Suspense>
          </ErrorBoundary>
        </div>
      )}
    </div>
  );
}
