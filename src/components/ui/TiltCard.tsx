"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
  glare?: boolean;
}

/**
 * Pointer-driven 3D tilt with a soft glare. Pure CSS transforms, set directly on the element
 * (no React state, no animation library). Touch screens and reduced motion get a flat card.
 */
export function TiltCard({ children, className, max = 8, glare = true }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--glare-o", "0");
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${((0.5 - py) * max * 2).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((px - 0.5) * max * 2).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      el.style.setProperty("--glare-o", "1");
    });
  };

  const style = {
    "--rx": "0deg",
    "--ry": "0deg",
    "--gx": "50%",
    "--gy": "50%",
    "--glare-o": "0",
    transform: "perspective(900px) rotateX(var(--rx)) rotateY(var(--ry))",
    transition: "transform 200ms ease-out",
    willChange: "transform",
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
      {glare && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
          style={{
            opacity: "var(--glare-o)",
            background:
              "radial-gradient(420px circle at var(--gx) var(--gy), rgb(255 255 255 / 0.22), transparent 55%)",
          }}
        />
      )}
    </div>
  );
}
