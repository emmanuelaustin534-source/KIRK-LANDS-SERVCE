"use client";

import { useCallback, useSyncExternalStore } from "react";

/** True once the page has scrolled past `threshold` pixels. No state updates while scrolling above/below. */
export function useScrollPast(threshold: number): boolean {
  const subscribe = useCallback((onChange: () => void) => {
    let last = window.scrollY > threshold;
    const handler = () => {
      const next = window.scrollY > threshold;
      if (next !== last) {
        last = next;
        onChange();
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);

  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  );
}
