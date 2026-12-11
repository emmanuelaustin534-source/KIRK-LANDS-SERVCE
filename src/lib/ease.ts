export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));

/** 0 below a, 1 above b, smooth in between. */
export function smoothstep(a: number, b: number, x: number): number {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/** Overshoots slightly, then settles. Good for pop-in badges. */
export function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = clamp01(t);
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
