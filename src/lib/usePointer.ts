"use client";

import { useEffect, useRef, type MutableRefObject } from "react";

/**
 * Tracks the mouse position as -1 to 1 on both axes, stored in a ref (no re-renders).
 * Touch pointers are ignored, so there is no parallax on phones and nothing interferes with scrolling.
 */
export function usePointerRef(): MutableRefObject<{ x: number; y: number }> {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return pointer;
}
