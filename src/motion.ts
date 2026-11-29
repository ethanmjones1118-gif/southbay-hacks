/**
 * One motion vocabulary for the whole site so every animation feels related.
 *
 * - EASE_OUT: the default curve for anything entering (fast start, soft land).
 * - Springs are only used where something reacts to the user (cursor, press,
 *   hover) — and they're tuned to settle without wobble.
 */

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
  fast: 0.25,
  base: 0.6,
  slow: 0.9,
} as const;

/** Cursor-follow for the hero: smooth and slightly lazy, never overshoots. */
export const SPRING_FOLLOW = { stiffness: 110, damping: 24, mass: 0.8 } as const;

/** Sticker push-away near the cursor: responsive, a hint of give. */
export const SPRING_REPEL = { stiffness: 220, damping: 19, mass: 0.6 } as const;

/** Sticker "slap" onto the page during the intro: one small settle. */
export const SPRING_POP = { type: "spring", stiffness: 320, damping: 22, mass: 0.7 } as const;

/** Hover / tap micro-interactions. */
export const SPRING_UI = { type: "spring", stiffness: 420, damping: 30 } as const;

/** Intro timeline (seconds from first paint). */
export const INTRO = {
  header: 0.05,
  headline: 0.15,
  stickers: 0.55,
  stickerStagger: 0.035,
  footer: 0.9,
  dock: 1.25,
} as const;

/** Scroll-reveal used by every section block. */
export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: DURATION.slow, ease: EASE_OUT },
} as const;

export const revealDelay = (i: number) => ({
  ...reveal.transition,
  delay: i * 0.08,
});
