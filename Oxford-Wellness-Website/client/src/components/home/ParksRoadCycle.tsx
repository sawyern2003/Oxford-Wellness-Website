import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import LivingPainting from "@/components/home/watercolour/LivingPainting";
import { useFocusPull } from "@/components/home/focusPull";

/**
 * Tune the cyclist here. The background painting is not part of this config.
 *
 * cyclistWidth                 Her size, as a percentage of the visible scene.
 * PEDAL_ROTATIONS              Complete pedal cycles while she travels from the first waypoint to the last.
 * DESKTOP_ROAD_PATH            Wheel-contact points. x/y are fractions of the scene. scale is subtle perspective.
 * MOBILE_ROAD_PATH             Same, for the narrower crop. A shorter journey so she stays on screen.
 */
export const PARKS_ROAD = {
  cyclistWidth: "15%",
  cyclistWidthMobile: "42%",
};

/** Complete 1→6 cycles from the start of the road path to the end. */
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

/** Wheel contact on the painted road. y is the bottom of the wheels, not the centre of the picture. */
export const DESKTOP_ROAD_PATH: RoadPoint[] = [
  { progress: 0.0, x: 0.294, y: 0.939, scale: 1.0 },
  { progress: 0.2, x: 0.407, y: 0.941, scale: 1.004 },
  { progress: 0.4, x: 0.52, y: 0.944, scale: 1.008 },
  { progress: 0.6, x: 0.634, y: 0.946, scale: 1.012 },
  { progress: 0.8, x: 0.747, y: 0.948, scale: 1.016 },
  { progress: 1.0, x: 0.86, y: 0.951, scale: 1.02 },
];

export const MOBILE_ROAD_PATH: RoadPoint[] = [
  { progress: 0.0, x: 0.22, y: 0.941, scale: 0.98 },
  { progress: 0.25, x: 0.32, y: 0.943, scale: 0.995 },
  { progress: 0.5, x: 0.48, y: 0.945, scale: 1.01 },
  { progress: 0.75, x: 0.64, y: 0.947, scale: 1.025 },
  { progress: 1.0, x: 0.77, y: 0.949, scale: 1.04 },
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

const SCENE_RATIO = "2171 / 724";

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
    <motion.div
      className="absolute inset-0 h-full w-full"
      style={{ opacity }}
    >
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
  const [living, setLiving] = useState(false);
  const captionRef = useFocusPull<HTMLParagraphElement>();

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start 0.8", "end 0.3"],
  });

  const travel = useTransform(scrollYProgress, (progress) =>
    reducedRef.current ? REDUCED_ROAD_PROGRESS : progress,
  );
  const frameIndex = useTransform(scrollYProgress, (progress) =>
    reducedRef.current ? 0 : frameForDistance(progress),
  );

  const poseInputs = [travel, stageWidth, stageHeight, boxWidth, boxHeight, layoutMode];
  const x = useTransform(poseInputs, (latest) => {
    const [progress, width, , boxW, , mode] = latest;
    const point = pointOnPath(Number(mode) >= 1 ? MOBILE_ROAD_PATH : DESKTOP_ROAD_PATH, Number(progress));
    const drawnWidth = Number(boxW) || 0;
    return point.x * Number(width) - drawnWidth / 2;
  });
  const y = useTransform(poseInputs, (latest) => {
    const [progress, , height, , boxH, mode] = latest;
    const point = pointOnPath(Number(mode) >= 1 ? MOBILE_ROAD_PATH : DESKTOP_ROAD_PATH, Number(progress));
    const drawnHeight = Number(boxH) || 0;
    return point.y * Number(height) - drawnHeight;
  });
  const scale = useTransform(poseInputs, (latest) => {
    const [progress, , , , , mode] = latest;
    return pointOnPath(Number(mode) >= 1 ? MOBILE_ROAD_PATH : DESKTOP_ROAD_PATH, Number(progress)).scale;
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_BREAKPOINT);
    const syncCompact = () => setCompact(mobileQuery.matches);
    syncCompact();
    mobileQuery.addEventListener("change", syncCompact);
    return () => mobileQuery.removeEventListener("change", syncCompact);
  }, []);

  // Mount the pedal strip only once the scene is near the viewport (poster shows until then).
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
    <section ref={sceneRef} className="parks-road-scene relative">
      <style>{`
        .parks-road-still {
          -webkit-mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 97%, transparent);
          mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 97%, transparent);
        }
        .parks-road-stage {
          height: min(98vw, 50svh);
          --cyclist-w: ${PARKS_ROAD.cyclistWidthMobile};
        }
        @media (min-width: 768px) {
          .parks-road-stage {
            height: auto;
            aspect-ratio: ${SCENE_RATIO};
            --cyclist-w: ${PARKS_ROAD.cyclistWidth};
          }
        }
      `}</style>

      <div className="flex flex-col overflow-x-clip">
        <div ref={stageRef} className="parks-road-stage relative w-full overflow-hidden" aria-hidden="true">
          <picture>
            <source type="image/avif" srcSet={PARKS_BG_AVIF} sizes="100vw" />
            <source type="image/webp" srcSet={PARKS_BG_WEBP} sizes="100vw" />
            <img
              src="/parks-road-background-1400.webp"
              alt=""
              width={2171}
              height={724}
              draggable={false}
              loading="lazy"
              decoding="async"
              className="parks-road-still absolute inset-0 h-full w-full object-cover object-[68%_center] transition-opacity duration-700 md:object-center"
              style={{ opacity: living ? 0 : 1 }}
            />
          </picture>
          {showAnimatedFrames && <LivingPainting
            image={compact ? "/parks-road-background-1400.webp" : "/parks-road-background-2171.webp"}
            masks="/images/home/parks-road-masks.png"
            fit={{ width: 2171, height: 724, focusX: compact ? 0.68 : 0.5 }}
            light={scrollYProgress}
            onReady={setLiving}
            className="pointer-events-none absolute inset-0 h-full w-full"
          />}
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
            {/* Poster / reduced-motion: first frame only until (or instead of) the pedal strip. */}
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
        </div>
        <p
          ref={captionRef}
          className="focus-pull mx-auto w-full max-w-[640px] px-6 pt-6 pb-12 text-center font-serif text-[26px] italic leading-tight text-primary md:pt-8 md:pb-[72px] md:text-[34px]"
        >
          <span className="focus-line">Parks Road, Oxford</span>
        </p>
      </div>
    </section>
  );
}
