import type { Transition, Variants } from "motion/react";

/** Shared easing curve (expo-out-ish) used across the app. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Consistent durations (seconds). */
export const DURATION = {
  fast: 0.18,
  base: 0.28,
  slow: 0.6,
} as const;

export const spring = {
  snappy: { type: "spring", stiffness: 420, damping: 32 } satisfies Transition,
  gentle: { type: "spring", stiffness: 200, damping: 26 } satisfies Transition,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.slow, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASE },
  },
};

export function staggerContainer(stagger = 0.06, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
  };
}

/** Page-level transition applied to routed content. */
export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease: EASE },
} as const;
