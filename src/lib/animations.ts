import type { Variants } from "framer-motion";

/* ─── Easing ─── */
export const ease = [0.25, 0.46, 0.45, 0.94] as const;
export const easeOut = [0.16, 1, 0.3, 1] as const;
export const easeInOut = [0.45, 0, 0.55, 1] as const;

/* ─── Duration tokens ─── */
export const DUR = {
  fast: 0.22,
  base: 0.75,
  slow: 0.95,
  hero: 1.1,
} as const;

/* ─── Viewport config ─── */
export const viewportOnce = { once: true, margin: "-60px" } as const;
export const viewportEager = { once: true, margin: "0px" } as const;

/* ─── Variants ─── */

/** Fade up with blur — primary scroll reveal */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(5px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: DUR.slow, ease: easeOut },
  },
};

/** Pure fade with blur — images, overlays */
export const fadeIn: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: {
    opacity: 1, filter: "blur(0px)",
    transition: { duration: DUR.hero, ease: easeOut },
  },
};

/** Scale up with blur — modals, cards */
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.93, filter: "blur(5px)" },
  visible: {
    opacity: 1, scale: 1, filter: "blur(0px)",
    transition: { duration: DUR.slow, ease: easeOut },
  },
};

/** Slide from left */
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -28, filter: "blur(4px)" },
  visible: {
    opacity: 1, x: 0, filter: "blur(0px)",
    transition: { duration: DUR.slow, ease: easeOut },
  },
};

/** Slide from right */
export const slideRight: Variants = {
  hidden: { opacity: 0, x: 28, filter: "blur(4px)" },
  visible: {
    opacity: 1, x: 0, filter: "blur(0px)",
    transition: { duration: DUR.slow, ease: easeOut },
  },
};

/** Container — staggers children */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

/** Stagger child item */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: DUR.base, ease: easeOut },
  },
};

/** Hero reveal — more dramatic */
export const heroReveal = (delay = 0) => ({
  initial: { opacity: 0, y: 32, filter: "blur(12px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: DUR.hero, ease: easeOut, delay },
});

/** Gentle fade — minimal movement */
export const gentleFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DUR.slow, ease: easeOut },
  },
};
