import { motion, useReducedMotion } from "framer-motion";
import { ReactNode, useLayoutEffect, useRef, useState } from "react";
import { easeReveal, MOTION } from "@/lib/motion";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  duration?: number;
  /** Opacity-only fade (1.1s linear), no translate. */
  simple?: boolean;
}

/**
 * Above-the-fold: plain markup (matches prerender).
 * Below-the-fold: David Whyte reveal (y 30px, opacity 1.8s, transform 2.4s).
 */
export default function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  duration,
  simple = false,
}: FadeInProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [motionOn, setMotionOn] = useState(false);

  useLayoutEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top >= window.innerHeight * 0.92) setMotionOn(true);
  }, [reduced]);

  if (reduced || !motionOn) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  if (simple || direction === "none") {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2, margin: "0px 0px -6% 0px" }}
        transition={{
          duration: duration ?? MOTION.fadeDuration,
          delay,
          ease: "linear",
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const axis =
    direction === "left" || direction === "right"
      ? ("x" as const)
      : ("y" as const);
  const from =
    direction === "down" || direction === "right"
      ? -MOTION.revealY
      : MOTION.revealY;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, [axis]: from }}
      whileInView={{ opacity: 1, [axis]: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -6% 0px" }}
      transition={{
        opacity: {
          duration: duration ?? MOTION.opacityDuration,
          delay,
          ease: "linear",
        },
        [axis]: {
          duration: duration ? duration * 1.33 : MOTION.transformDuration,
          delay,
          ease: easeReveal,
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
