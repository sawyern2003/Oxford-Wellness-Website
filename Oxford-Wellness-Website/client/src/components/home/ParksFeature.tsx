import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const PARKS_BG_AVIF =
  "/parks-road-background-900.avif 900w, /parks-road-background-1400.avif 1400w, /parks-road-background-2171.avif 2171w";
const PARKS_BG_WEBP =
  "/parks-road-background-900.webp 900w, /parks-road-background-1400.webp 1400w, /parks-road-background-2171.webp 2171w";

const FRAME = {
  avif: "/cyclist-frame-1.avif",
  webp: "/cyclist-frame-1.webp",
  avifSm: "/cyclist-frame-1-sm.avif",
  webpSm: "/cyclist-frame-1-sm.webp",
};

/**
 * Section 3: full-bleed Parks Road watercolour band + dusty-blue Explore treatments CTA.
 */
export default function ParksFeature() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]), {
    stiffness: 60,
    damping: 28,
  });
  const cyclistX = useTransform(scrollYProgress, [0.1, 0.9], ["8%", "72%"]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ height: "clamp(460px, 68vh, 720px)" }}
    >
      <motion.div
        className="absolute inset-y-0 left-0 h-full w-[120%]"
        style={reduced ? undefined : { x }}
      >
        <picture>
          <source type="image/avif" srcSet={PARKS_BG_AVIF} sizes="120vw" />
          <source type="image/webp" srcSet={PARKS_BG_WEBP} sizes="120vw" />
          <img
            src="/parks-road-background-1400.webp"
            alt=""
            width={2171}
            height={724}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-[18%] z-10 w-[38%] max-w-[220px] md:w-[15%] md:max-w-[200px]"
        style={reduced ? { left: "55%" } : { left: cyclistX }}
      >
        <picture>
          <source type="image/avif" srcSet={compact ? FRAME.avifSm : FRAME.avif} />
          <source type="image/webp" srcSet={compact ? FRAME.webpSm : FRAME.webp} />
          <img
            src={compact ? FRAME.webpSm : FRAME.webp}
            alt=""
            width={400}
            height={333}
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </motion.div>

      <div className="absolute inset-x-0 bottom-10 z-20 flex justify-center px-4">
        <Link
          href="/treatments"
          className="inline-flex h-11 items-center bg-[#7EA4CD] px-7 text-sm font-medium text-white transition-colors hover:bg-[#6b93bc]"
        >
          Explore treatments
        </Link>
      </div>
    </section>
  );
}
