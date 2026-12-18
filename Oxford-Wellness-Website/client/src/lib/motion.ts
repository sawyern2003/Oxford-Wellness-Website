/**
 * David Whyte–inspired motion vocabulary.
 * Signature ease-out: cubic-bezier(.14, 1, .34, 1)
 */

export const easeReveal = [0.14, 1, 0.34, 1] as const;
export const easeUi = [0.19, 1, 0.22, 1] as const;
export const easeSweep = [0.73, 0, 0, 1] as const;

/** Lenis exponential ease-out used on davidwhyte.com */
export const lenisEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export const MOTION = {
  /** Opacity duration for line / paragraph reveals */
  opacityDuration: 1.8,
  /** Transform duration for line / paragraph reveals */
  transformDuration: 2.4,
  /** Stagger between heading lines */
  lineStagger: 0.08,
  /** Stagger between sibling blocks */
  blockStagger: 0.12,
  /** Character stagger for rare italic kickers */
  charStagger: 0.015,
  /** Simple fade (linear) */
  fadeDuration: 1.1,
  /** Image settle from 1.09 → 1 */
  imageSettleDuration: 3.6,
  /** Watercolour ink-bloom */
  inkBloomDuration: 2.3,
  /** Underline draw-in */
  underlineDuration: 0.7,
  /** Initial y offset for reveals (px) */
  revealY: 30,
  /** Parallax travel as fraction of element height (~imgHeight/16) */
  parallaxTravel: 0.06,
  /** Image scale inside frame so parallax edges never show */
  parallaxScale: 1.08,
  /** Scene lag lerp (David Whyte experience uses 0.07) */
  sceneLerp: 0.07,
} as const;
