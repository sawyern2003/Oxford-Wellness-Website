import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Chapter 3: pinned 100vh scroll-driven Oxford panorama.
 * Horizontal glide + cyclist + captions that dissolve like ink into paper.
 */
export const PARKS_ROAD = {
  cyclistWidth: "14%",
  cyclistWidthMobile: "38%",
};

export const PEDAL_ROTATIONS = 3;
const REDUCED_ROAD_PROGRESS = 0.42;
const FRAME_WIDTH = 1374;
const FRAME_HEIGHT = 1145;
const MOBILE_BREAKPOINT = "(max-width: 767px)";

export type RoadPoint = {
  progress: number;
  x: number;
  y: number;
  scale: number;
};

export const DESKTOP_ROAD_PATH: RoadPoint[] = [
  { progress: 0.0, x: 0.22, y: 0.939, scale: 1.0 },
  { progress: 0.25, x: 0.38, y: 0.942, scale: 1.005 },
  { progress: 0.5, x: 0.54, y: 0.945, scale: 1.01 },
  { progress: 0.75, x: 0.7, y: 0.948, scale: 1.015 },
  { progress: 1.0, x: 0.86, y: 0.951, scale: 1.02 },
];

export const MOBILE_ROAD_PATH: RoadPoint[] = [
  { progress: 0.0, x: 0.14, y: 0.941, scale: 0.98 },
  { progress: 0.35, x: 0.4, y: 0.945, scale: 1.0 },
  { progress: 0.7, x: 0.62, y: 0.948, scale: 1.02 },
  { progress: 1.0, x: 0.78, y: 0.95, scale: 1.04 },
];

const CYCLIST_FRAMES = [
  {
    avif: "/cyclist-frame-1.avif",
    webp: "/cyclist-frame-1.webp",
    avifSm: "/cyclist-frame-1-sm.avif",
    webpSm: "/cyclist-frame-1-sm.webp",
  },
  {
    avif: "/cyclist-frame-2.avif",
    webp: "/cyclist-frame-2.webp",
    avifSm: "/cyclist-frame-2-sm.avif",
    webpSm: "/cyclist-frame-2-sm.webp",
  },
  {
    avif: "/cyclist-frame-3.avif",
    webp: "/cyclist-frame-3.webp",
    avifSm: "/cyclist-frame-3-sm.avif",
    webpSm: "/cyclist-frame-3-sm.webp",
  },
  {
    avif: "/cyclist-frame-4.avif",
    webp: "/cyclist-frame-4.webp",
    avifSm: "/cyclist-frame-4-sm.avif",
    webpSm: "/cyclist-frame-4-sm.webp",
  },
  {
    avif: "/cyclist-frame-5.avif",
    webp: "/cyclist-frame-5.webp",
    avifSm: "/cyclist-frame-5-sm.avif",
    webpSm: "/cyclist-frame-5-sm.webp",
  },
  {
    avif: "/cyclist-frame-6.avif",
    webp: "/cyclist-frame-6.webp",
    avifSm: "/cyclist-frame-6-sm.avif",
    webpSm: "/cyclist-frame-6-sm.webp",
  },
] as const;

const PARKS_BG_AVIF =
  "/parks-road-background-900.avif 900w, /parks-road-background-1400.avif 1400w, /parks-road-background-2171.avif 2171w";
const PARKS_BG_WEBP =
  "/parks-road-background-900.webp 900w, /parks-road-background-1400.webp 1400w, /parks-road-background-2171.webp 2171w";

function pointOnPath(path: RoadPoint[], progress: number): RoadPoint {
  const clamped = Math.min(1, Math.max(0, progress));
  const first = path[0];
  if (clamped <= first.progress) return first;

  for (let i = 1; i < path.length; i++) {
    const next = path[i];
    const prev = path[i - 1];
    if (clamped <= next.progress) {
      const span = next.progress - prev.progress || 1;
      const t = (clamped - prev.progress) / span;
      return {
        progress: clamped,
        x: prev.x + (next.x - prev.x) * t,
        y: prev.y + (next.y - prev.y) * t,
        scale: prev.scale + (next.scale - prev.scale) * t,
      };
    }
  }
  return path[path.length - 1];
}

function frameForDistance(progress: number) {
  const count = CYCLIST_FRAMES.length;
  const step = Math.floor(progress * PEDAL_ROTATIONS * count);
  return ((step % count) + count) % count;
}

function CyclistFrame({
  sources,
  index,
  frameIndex,
  compact,
}: {
  sources: (typeof CYCLIST_FRAMES)[number];
  index: number;
  frameIndex: MotionValue<number>;
  compact: boolean;
}) {
  const opacity = useTransform(frameIndex, (current) => (current === index ? 1 : 0));
  const webp = compact ? sources.webpSm : sources.webp;
  const avif = compact ? sources.avifSm : sources.avif;

  return (
    <motion.div className="absolute inset-0 h-full w-full" style={{ opacity }}>
      <picture>
        <source type="image/avif" srcSet={avif} />
        <source type="image/webp" srcSet={webp} />
        <img
          src={webp}
          alt=""
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          draggable={false}
          decoding="async"
          loading="lazy"
          className="absolute inset-0 h-full w-full max-w-none select-none"
        />
      </picture>
    </motion.div>
  );
}

export default function ParksRoadCycle() {
  const sceneRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cyclistRef = useRef<HTMLDivElement>(null);
  const reducedRef = useRef(false);
  const stageWidth = useMotionValue(0);
  const stageHeight = useMotionValue(0);
  const boxWidth = useMotionValue(0);
  const boxHeight = useMotionValue(0);
  const layoutMode = useMotionValue(0);
  const reduced = useReducedMotion() ?? false;
  reducedRef.current = reduced;
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOBILE_BREAKPOINT).matches,
  );
  const [framesReady, setFramesReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 28,
    mass: 0.7,
    restDelta: 0.001,
  });

  // Panorama glides horizontally as you scroll through the pinned scene
  const bgX = useTransform(smooth, [0, 1], ["0%", "-18%"]);
  const caption1 = useTransform(smooth, [0.08, 0.22, 0.38, 0.5], [0, 1, 1, 0]);
  const caption2 = useTransform(smooth, [0.48, 0.62, 0.82, 0.95], [0, 1, 1, 0]);

  const travel = useTransform(smooth, (progress) =>
    reducedRef.current ? REDUCED_ROAD_PROGRESS : progress,
  );
  const frameIndex = useTransform(smooth, (progress) =>
    reducedRef.current ? 0 : frameForDistance(progress),
  );

  const poseInputs = [travel, stageWidth, stageHeight, boxWidth, boxHeight, layoutMode];
  const x = useTransform(poseInputs, (latest) => {
    const [progress, width, , boxW, , mode] = latest;
    const point = pointOnPath(
      Number(mode) >= 1 ? MOBILE_ROAD_PATH : DESKTOP_ROAD_PATH,
      Number(progress),
    );
    const drawnWidth = Number(boxW) || 0;
    return point.x * Number(width) - drawnWidth / 2;
  });
  const y = useTransform(poseInputs, (latest) => {
    const [progress, , height, , boxH, mode] = latest;
    const point = pointOnPath(
      Number(mode) >= 1 ? MOBILE_ROAD_PATH : DESKTOP_ROAD_PATH,
      Number(progress),
    );
    const drawnHeight = Number(boxH) || 0;
    return point.y * Number(height) - drawnHeight;
  });
  const scale = useTransform(poseInputs, (latest) => {
    const [progress, , , , , mode] = latest;
    return pointOnPath(
      Number(mode) >= 1 ? MOBILE_ROAD_PATH : DESKTOP_ROAD_PATH,
      Number(progress),
    ).scale;
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_BREAKPOINT);
    const syncCompact = () => setCompact(mobileQuery.matches);
    syncCompact();
    mobileQuery.addEventListener("change", syncCompact);
    return () => mobileQuery.removeEventListener("change", syncCompact);
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (typeof IntersectionObserver === "undefined") {
      setFramesReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFramesReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const cyclist = cyclistRef.current;
    if (!stage || !cyclist) return;

    const mobileQuery = window.matchMedia(MOBILE_BREAKPOINT);
    const measure = () => {
      stageWidth.set(stage.offsetWidth);
      stageHeight.set(stage.offsetHeight);
      boxWidth.set(cyclist.offsetWidth);
      boxHeight.set(cyclist.offsetHeight);
      layoutMode.set(mobileQuery.matches ? 1 : 0);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(cyclist);
    mobileQuery.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      mobileQuery.removeEventListener("change", measure);
    };
  }, [boxHeight, boxWidth, layoutMode, stageHeight, stageWidth]);

  const showAnimatedFrames = framesReady && !reduced;

  return (
    <section
      ref={sceneRef}
      className="relative bg-[#F5ECDC]"
      style={{ height: "220vh" }}
      data-cursor-label="Scroll"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div
          ref={stageRef}
          className="relative w-full flex-1 overflow-hidden"
          style={{
            ["--cyclist-w" as string]: compact
              ? PARKS_ROAD.cyclistWidthMobile
              : PARKS_ROAD.cyclistWidth,
          }}
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-y-0 left-0 h-full w-[125%]"
            style={reduced ? undefined : { x: bgX }}
          >
            <picture>
              <source type="image/avif" srcSet={PARKS_BG_AVIF} sizes="125vw" />
              <source type="image/webp" srcSet={PARKS_BG_WEBP} sizes="125vw" />
              <img
                src="/parks-road-background-1400.webp"
                alt=""
                width={2171}
                height={724}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-[40%_center] md:object-center"
              />
            </picture>
          </motion.div>

          <motion.div
            ref={cyclistRef}
            className="pointer-events-none absolute left-0 top-0 z-10 [width:var(--cyclist-w)]"
            style={{
              aspectRatio: `${FRAME_WIDTH} / ${FRAME_HEIGHT}`,
              x,
              y,
              scale,
              transformOrigin: "center bottom",
            }}
          >
            <picture>
              <source
                type="image/avif"
                srcSet={compact ? CYCLIST_FRAMES[0].avifSm : CYCLIST_FRAMES[0].avif}
              />
              <source
                type="image/webp"
                srcSet={compact ? CYCLIST_FRAMES[0].webpSm : CYCLIST_FRAMES[0].webp}
              />
              <img
                src={compact ? CYCLIST_FRAMES[0].webpSm : CYCLIST_FRAMES[0].webp}
                alt=""
                width={FRAME_WIDTH}
                height={FRAME_HEIGHT}
                draggable={false}
                decoding="async"
                loading="lazy"
                className="absolute inset-0 h-full w-full max-w-none select-none"
                style={{ opacity: showAnimatedFrames ? 0 : 1 }}
              />
            </picture>
            {showAnimatedFrames
              ? CYCLIST_FRAMES.map((sources, index) => (
                  <CyclistFrame
                    key={sources.webp}
                    sources={sources}
                    index={index}
                    frameIndex={frameIndex}
                    compact={compact}
                  />
                ))
              : null}
          </motion.div>

          {/* Poetic captions dissolve like ink */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-6 pb-16 md:pb-20">
            <motion.p
              className="text-center font-serif font-normal tracking-tight text-[#293C56]"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.75rem)",
                lineHeight: 1.2,
                opacity: reduced ? 1 : caption1,
              }}
            >
              Care that goes the distance.
            </motion.p>
            <motion.p
              className="text-center font-serif italic text-[15px] text-[#293C56]/80 md:text-base"
              style={{ opacity: reduced ? 0.85 : caption2 }}
            >
              Belsyre Court, 57 Woodstock Road, Oxford.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
