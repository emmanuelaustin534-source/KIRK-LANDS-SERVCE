"use client";

import { useMemo } from "react";

/**
 * The 3D scenes read their colours from the CSS variables defined in globals.css,
 * so changing a colour there changes the 3D scenes too. The fallbacks only apply
 * if a variable is missing.
 */
export interface BrandColors {
  blue: string;
  blueLight: string;
  blueGlow: string;
  navy: string;
  navyMid: string;
  navyDeep: string;
  deepBlue: string;
  orange: string;
  orangeDark: string;
  surface: string;
  white: string;
}

const FALLBACK: BrandColors = {
  blue: "#0b5fff",
  blueLight: "#e6f0ff",
  blueGlow: "#3385ff",
  navy: "#0a2647",
  navyMid: "#2d5a92",
  navyDeep: "#061a33",
  deepBlue: "#0b3a7a",
  orange: "#ff7a00",
  orangeDark: "#e56a00",
  surface: "#f7f9fc",
  white: "#ffffff",
};

let cache: BrandColors | null = null;

export function getBrandColors(): BrandColors {
  if (cache) return cache;
  if (typeof document === "undefined") return FALLBACK;
  const style = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string): string => {
    const value = style.getPropertyValue(name).trim();
    return value || fallback;
  };
  cache = {
    blue: read("--color-blue-500", FALLBACK.blue),
    blueLight: read("--color-blue-50", FALLBACK.blueLight),
    blueGlow: read("--color-blue-400", FALLBACK.blueGlow),
    navy: read("--color-navy-800", FALLBACK.navy),
    navyMid: read("--color-navy-500", FALLBACK.navyMid),
    navyDeep: read("--color-navy-900", FALLBACK.navyDeep),
    deepBlue: read("--color-deep-blue", FALLBACK.deepBlue),
    orange: read("--color-accent", FALLBACK.orange),
    orangeDark: read("--color-accent-dark", FALLBACK.orangeDark),
    surface: read("--color-surface", FALLBACK.surface),
    white: "#ffffff",
  };
  return cache;
}

/** Hook form of getBrandColors for scene components. Scenes are client-only, so this is safe. */
export function useBrandColors(): BrandColors {
  return useMemo(() => getBrandColors(), []);
}
