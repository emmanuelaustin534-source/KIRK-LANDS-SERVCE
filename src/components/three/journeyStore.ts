/**
 * Scroll progress (0 to 1) of the pinned Journey section.
 * The DOM section writes it from GSAP ScrollTrigger; the 3D scene reads it every frame.
 * A plain module object is used so scrolling never causes a React re-render.
 */
export const journeyStore = { progress: 0 };

/** Camera path parameter at which each of the three steps is centred. */
export const STEP_STOPS = [1 / 6, 0.5, 1] as const;
