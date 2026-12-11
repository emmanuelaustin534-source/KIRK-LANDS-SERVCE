import type Lenis from "lenis";

/** Holds the single Lenis instance so menus can pause scrolling. */
let instance: Lenis | null = null;

export function setLenis(next: Lenis | null): void {
  instance = next;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Lock or unlock page scrolling (used by the full-screen menu). */
export function setScrollLocked(locked: boolean): void {
  if (typeof document === "undefined") return;
  if (locked) {
    instance?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    instance?.start();
    document.documentElement.style.overflow = "";
  }
}
