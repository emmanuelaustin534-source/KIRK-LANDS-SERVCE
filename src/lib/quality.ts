"use client";

import { useSyncExternalStore } from "react";

/**
 * Three runtime quality tiers for every 3D scene:
 *  - full:   desktop-class devices
 *  - lite:   lower pixel ratio, fewer particles, no shadows
 *  - static: no WebGL at all, a pre-rendered poster with CSS parallax is shown
 */
export type QualityTier = "full" | "lite" | "static";

interface NavigatorExtras extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

function hasWebGL2(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

let cached: QualityTier | null = null;

export function detectQualityTier(): QualityTier {
  if (typeof window === "undefined") return "static";
  if (cached) return cached;

  const nav = navigator as NavigatorExtras;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = nav.connection?.saveData === true;
  const memory = nav.deviceMemory ?? 8;
  const cores = nav.hardwareConcurrency ?? 8;

  if (reduced || saveData || memory <= 1 || !hasWebGL2()) {
    cached = "static";
  } else if (window.innerWidth < 768 || memory <= 4 || cores <= 4) {
    cached = "lite";
  } else {
    cached = "full";
  }
  return cached;
}

function subscribeTier(onChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handler = () => {
    cached = null;
    onChange();
  };
  mq.addEventListener("change", handler);
  return () => mq.removeEventListener("change", handler);
}

/** The current quality tier. Server and first paint use "static", then the real tier applies. */
export function useQualityTier(): QualityTier {
  return useSyncExternalStore(subscribeTier, detectQualityTier, () => "static");
}

function subscribeReduced(onChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function subscribeResize(onChange: () => void): () => void {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

/** True when the viewport is at least `min` pixels wide. */
export function useMinWidth(min: number): boolean {
  return useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth >= min,
    () => false,
  );
}

function subscribeFinePointer(onChange: () => void): () => void {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** True on devices with a mouse (used to disable cursor effects on touch screens). */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false,
  );
}

/** Device pixel ratio range for each tier. */
export function dprForTier(tier: QualityTier): [number, number] {
  return tier === "full" ? [1, 1.5] : [1, 1];
}
