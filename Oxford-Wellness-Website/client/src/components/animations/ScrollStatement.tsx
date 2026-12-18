import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ScrollStatementProps = {
  children: ReactNode;
  className?: string;
  /** Starting opacity while the line is above centre (min 0.35 on cream). */
  dimOpacity?: number;
};

/**
 * Large centred Cormorant statement that gains full navy as it scrolls through
 * the middle of the viewport (David Whyte scrubbed line reveal, smoothed).
 */
export default function ScrollStatement({
  children,
  className,
  dimOpacity = 0.38,
}: ScrollStatementProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "start 40%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [dimOpacity, 1]);

  return (
    <motion.p
      ref={ref}
      className={cn(
        "mx-auto max-w-[22ch] text-center font-serif font-normal text-primary tracking-tight",
        className,
      )}
      style={{
        fontSize: "clamp(2rem, 3.6vw, 3.5rem)",
        lineHeight: 1.2,
        opacity: reduced ? 1 : opacity,
      }}
    >
      {children}
    </motion.p>
  );
}
