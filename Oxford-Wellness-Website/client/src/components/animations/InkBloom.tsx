import { motion, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { easeReveal, MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";

type InkBloomProps = {
  children: ReactNode;
  className?: string;
  /** Skip the bloom (e.g. LCP hero). Falls back to a quiet settle only. */
  settleOnly?: boolean;
  delay?: number;
};

/**
 * Watercolour ink-bloom: soft radial mask that spreads like pigment, plus a
 * slow 1.09→1.00 settle. Never use on the LCP hero image.
 */
export default function InkBloom({
  children,
  className,
  settleOnly = false,
  delay = 0,
}: InkBloomProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [motionOn, setMotionOn] = useState(false);
  const [bloomed, setBloomed] = useState(false);
  const [supportsMask, setSupportsMask] = useState(true);

  useLayoutEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top >= window.innerHeight * 0.92) setMotionOn(true);
    setSupportsMask(
      typeof CSS !== "undefined" &&
        CSS.supports("mask-image", "radial-gradient(circle, #000, transparent)"),
    );
  }, [reduced]);

  if (reduced || !motionOn) {
    return (
      <div ref={ref} className={cn("overflow-hidden", className)}>
        {children}
      </div>
    );
  }

  const useBloom = !settleOnly && supportsMask;

  return (
    <motion.div
      ref={ref}
      className={cn(
        "overflow-hidden",
        useBloom && "ink-bloom",
        useBloom && bloomed && "ink-bloom--revealed",
        className,
      )}
      initial={{ opacity: 0, scale: 1.09 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -6% 0px" }}
      onViewportEnter={() => {
        // Let the CSS mask bloom after the settle starts.
        window.setTimeout(() => setBloomed(true), 40);
      }}
      transition={{
        opacity: {
          duration: useBloom ? MOTION.inkBloomDuration : MOTION.fadeDuration,
          delay,
          ease: useBloom ? "easeInOut" : "linear",
        },
        scale: {
          duration: MOTION.imageSettleDuration,
          delay,
          ease: easeReveal,
        },
      }}
      style={{ transformOrigin: "center center" }}
    >
      {children}
    </motion.div>
  );
}
