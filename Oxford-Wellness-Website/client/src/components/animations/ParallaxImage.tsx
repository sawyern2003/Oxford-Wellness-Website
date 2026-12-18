import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  width?: number;
  height?: number;
  /** Disable scroll parallax (still allows calm settle styling). */
  disableParallax?: boolean;
};

/**
 * Calm editorial plate: ~6% height travel with spring lag,
 * scale 1.08 inside the frame, no aggressive hover zoom.
 */
export default function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  loading = "lazy",
  fetchPriority,
  width,
  height,
  disableParallax = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [allowParallax, setAllowParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setAllowParallax(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const travelPct = MOTION.parallaxTravel * 100;
  const rawY = useTransform(scrollYProgress, [0, 1], [`-${travelPct}%`, `${travelPct}%`]);
  const y = useSpring(rawY, {
    stiffness: 70,
    damping: 26,
    mass: 0.55,
    restDelta: 0.001,
  });

  const motionOff = reduced || disableParallax || !allowParallax;

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={motionOff ? undefined : { y }} className="h-full w-full">
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          width={width}
          height={height}
          className={cn(
            "h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)]",
            motionOff ? "scale-100" : "scale-[1.08] group-hover:scale-[1.03]",
            imgClassName,
          )}
        />
      </motion.div>
    </div>
  );
}
