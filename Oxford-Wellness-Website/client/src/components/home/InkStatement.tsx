import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import journeyBotanical480Webp from "@/assets/optimized/journey-botanical-480.webp";
import journeyTeacups480Webp from "@/assets/optimized/journey-teacups-480.webp";

const STATEMENT =
  "Private GP care for women in Oxford. Unhurried appointments, thoughtful medicine, and quiet confidence at every stage of life.";

function InkWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = index / total;
  const end = Math.min(1, (index + 2.2) / total);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span style={{ opacity: reduced ? 1 : opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/**
 * Chapter 2: sticky scroll-scrubbed word-by-word ink statement,
 * flanked by drifting watercolour vignettes (davidwhyte.com pattern).
 */
export default function InkStatement() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 28,
    mass: 0.7,
    restDelta: 0.001,
  });

  const leftY = useTransform(progress, [0, 1], ["8%", "-10%"]);
  const rightY = useTransform(progress, [0, 1], ["-6%", "12%"]);
  const words = STATEMENT.split(" ");

  return (
    <section ref={ref} className="relative paper-cream" style={{ height: "140vh" }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden px-6">
        {!reduced ? (
          <>
            <motion.img
              src={journeyBotanical480Webp}
              alt=""
              aria-hidden
              width={280}
              height={185}
              className="pointer-events-none absolute left-[4%] top-[18%] hidden w-[140px] opacity-40 md:block lg:w-[180px]"
              style={{ y: leftY }}
            />
            <motion.img
              src={journeyTeacups480Webp}
              alt=""
              aria-hidden
              width={280}
              height={221}
              className="pointer-events-none absolute bottom-[16%] right-[5%] hidden w-[150px] opacity-35 md:block lg:w-[190px]"
              style={{ y: rightY }}
            />
          </>
        ) : null}

        <p
          className="relative z-[1] mx-auto max-w-[24ch] text-center font-serif font-normal tracking-tight text-primary"
          style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)", lineHeight: 1.28 }}
        >
          {words.map((word, i) => (
            <InkWord
              key={`${word}-${i}`}
              word={word}
              index={i}
              total={words.length}
              progress={progress}
              reduced={reduced}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
