import { motion, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { easeReveal, MOTION } from "@/lib/motion";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Above-the-fold sections stay static (prerender-safe). Below-the-fold fades
 * with David Whyte timing. TranslateY only below the fold to avoid CLS.
 */
export default function RevealSection({ children, className, delay = 0 }: RevealSectionProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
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
      <section ref={ref} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: MOTION.revealY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14, margin: "0px 0px -8% 0px" }}
      transition={{
        opacity: { duration: MOTION.opacityDuration, delay, ease: "linear" },
        y: { duration: MOTION.transformDuration, delay, ease: easeReveal },
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
