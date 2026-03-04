import type { Transition, Variants } from "framer-motion";

// Easing presets
export const easings = {
  expo: [0.16, 1, 0.3, 1] as const,
  quart: [0.25, 1, 0.5, 1] as const,
  inOut: [0.76, 0, 0.24, 1] as const,
};

export const springConfig = {
  default: { type: "spring" as const, stiffness: 100, damping: 20 },
  bounce: { type: "spring" as const, stiffness: 200, damping: 15 },
  gentle: { type: "spring" as const, stiffness: 80, damping: 25 },
};

// Reveal variants
export function fadeUp(delay = 0): Variants {
  return {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay, ease: easings.expo },
    },
  };
}

export function fadeBlur(delay = 0): Variants {
  return {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.8, delay, ease: easings.expo },
    },
  };
}

export function scaleIn(delay = 0): Variants {
  return {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, delay, ease: easings.quart },
    },
  };
}

export function clipUp(delay = 0): Variants {
  return {
    hidden: { clipPath: "inset(100% 0 0 0)" },
    visible: {
      clipPath: "inset(0% 0 0 0)",
      transition: { duration: 0.8, delay, ease: easings.expo },
    },
  };
}

export function slideIn(
  direction: "left" | "right" = "left",
  delay = 0
): Variants {
  const x = direction === "left" ? -60 : 60;
  return {
    hidden: { opacity: 0, x },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, delay, ease: easings.expo },
    },
  };
}

// Stagger container
export function staggerContainer(
  stagger = 0.08,
  delayChildren = 0.1
): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}

// Stagger item
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easings.expo },
  },
};

// Shared transition presets
export const transitionFast: Transition = {
  duration: 0.25,
  ease: easings.expo,
};
export const transitionMedium: Transition = {
  duration: 0.5,
  ease: easings.expo,
};
export const transitionSlow: Transition = {
  duration: 0.8,
  ease: easings.expo,
};
