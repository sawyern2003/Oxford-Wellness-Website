import { motion, useReducedMotion } from "framer-motion";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
} from "react";
import { easeReveal, MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";

type LineRevealProps = {
  children: string;
  as?: ElementType;
  className?: string;
  /** Animate even when near the top of the viewport (hero). */
  force?: boolean;
  style?: CSSProperties;
};

/**
 * Splits a heading into visual lines after hydration and reveals each line with
 * David Whyte timings (opacity 1.8s, transform 2.4s, ease [.14,1,.34,1], stagger 0.08s).
 * Prerender keeps the unsplit string for SEO and CLS safety.
 */
export default function LineReveal({
  children,
  as: Tag = "h2",
  className,
  force = false,
  style,
}: LineRevealProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const [lines, setLines] = useState<string[] | null>(null);
  const [motionOn, setMotionOn] = useState(false);

  const measure = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;

    const words = children.trim().split(/\s+/);
    if (words.length <= 1) {
      setLines([children.trim()]);
      return;
    }

    const styles = window.getComputedStyle(el);
    const probe = document.createElement("span");
    probe.style.cssText = [
      "position:absolute",
      "visibility:hidden",
      "pointer-events:none",
      "white-space:nowrap",
      `font:${styles.font}`,
      `letter-spacing:${styles.letterSpacing}`,
      `word-spacing:${styles.wordSpacing}`,
    ].join(";");
    document.body.appendChild(probe);

    const width = el.getBoundingClientRect().width || el.clientWidth;
    const next: string[] = [];
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      probe.textContent = candidate;
      if (probe.offsetWidth > width && current) {
        next.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) next.push(current);
    document.body.removeChild(probe);
    setLines(next.length ? next : [children.trim()]);
  }, [children]);

  useLayoutEffect(() => {
    if (reduced) return;
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (force || rect.top >= window.innerHeight * 0.92) {
      setMotionOn(true);
      measure();
    }
  }, [force, measure, reduced]);

  useLayoutEffect(() => {
    if (!motionOn || reduced) return;
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, motionOn, reduced]);

  if (reduced || !motionOn || !lines) {
    return (
      <Tag ref={rootRef} className={className} style={style}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag ref={rootRef} className={cn(className)} style={style}>
      {lines.map((line, i) => (
        <span key={`${i}-${line}`} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: MOTION.revealY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
            transition={{
              opacity: {
                duration: MOTION.opacityDuration,
                delay: i * MOTION.lineStagger,
                ease: "linear",
              },
              y: {
                duration: MOTION.transformDuration,
                delay: i * MOTION.lineStagger,
                ease: easeReveal,
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
