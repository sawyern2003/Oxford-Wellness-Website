import { useEffect, useRef, useState } from "react";
import { motion, type MotionStyle } from "framer-motion";
import { cn } from "@/lib/utils";
import { NOISE_GLSL, createProgram, easeInOutSine, sizeCanvas, supportsWebGL2, uploadTexture, type GLProgram } from "./gl";

const PIGMENT_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uImage;
uniform float uProgress;
uniform float uSeed;
uniform vec2 uOrigin;
uniform float uAspect;
uniform vec2 uResolution;
${NOISE_GLSL}
void main() {
  vec2 uv = vUv;
  vec2 q = vec2(uv.x * uAspect, uv.y);
  vec2 o = vec2(uOrigin.x * uAspect, uOrigin.y);
  vec2 warp = vec2(fbm(q * 1.8 + uSeed), fbm(q * 1.8 + uSeed + 7.3)) - 0.5;
  float blot = fbm(q * 2.6 + warp * 2.2 + uSeed * 1.7);
  float field = length(q - o + warp * 0.35) * 0.9 + (blot - 0.5) * 0.85;
  float span = length(vec2(uAspect, 1.0)) * 0.95 + 0.55;

  float p = uProgress;
  float washFront = mix(-0.25, span, smoothstep(0.0, 0.7, p));
  float inkFront = mix(-0.25, span, smoothstep(0.15, 1.0, p));
  float fine = (fbm(q * 11.0 + uSeed * 5.0) - 0.5) * 0.12;

  float washA = smoothstep(field - 0.02, field + 0.09, washFront);
  float inkA = smoothstep(field + fine - 0.015, field + fine + 0.05, inkFront);
  float rim = washA * (1.0 - smoothstep(0.0, 0.08, washFront - field));
  float inkRim = inkA * (1.0 - smoothstep(0.0, 0.05, inkFront - field - fine));

  vec3 ink = texture(uImage, uv).rgb;
  vec3 wash = textureLod(uImage, uv, mix(5.5, 3.0, p)).rgb;
  float granulate = mix(0.62, 1.0, vnoise(uv * uResolution / 2.5));

  vec3 colour = mix(vec3(1.0), wash, 0.62 * washA * granulate);
  colour = mix(colour, colour * wash, rim * 0.45);
  colour = mix(colour, ink, inkA);
  colour = mix(colour, colour * ink, inkRim * 0.3 * (1.0 - p));

  outColor = vec4(mix(colour, ink, smoothstep(0.94, 1.0, p)), 1.0);
}`;

type Phase = "static" | "pending" | "painting" | "shown" | "hidden";

export type PigmentImageProps = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  style?: MotionStyle;
  /** "view" paints when scrolled into view, "load" on mount, "manual" follows `visible`. */
  trigger?: "view" | "load" | "manual";
  visible?: boolean;
  delay?: number;
  duration?: number;
  /** Where the first wash lands, as a fraction of the image (top-left origin). */
  origin?: [number, number];
  seed?: number;
  priority?: boolean;
  onPainted?: () => void;
};

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * A painting that arrives the way watercolour does: a pale wet wash first, pigment
 * pooling at its edge, then the detail. After the paint has settled the canvas is
 * released and the plain <img> remains, so only a painting in motion holds a GL context.
 *
 * Sources are paintings balanced to white paper. The wrapper multiplies onto the page,
 * so it may carry its own transform (parallax), but its ancestors must not isolate
 * blending (no transform, filter, opacity below 1, sticky or z-index) unless that ancestor
 * is itself multiplied onto the page.
 */
export default function PigmentImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className,
  imgClassName,
  style,
  trigger = "view",
  visible = true,
  delay = 0,
  duration = 2400,
  origin = [0.5, 0.45],
  seed = 1,
  priority = false,
  onPainted,
}: PigmentImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<GLProgram | null>(null);
  const progressRef = useRef(0);
  const rafRef = useRef(0);
  const onPaintedRef = useRef(onPainted);
  onPaintedRef.current = onPainted;
  const [phase, setPhase] = useState<Phase>(trigger === "manual" && !visible ? "hidden" : "static");
  const [armed, setArmed] = useState(false);
  const [canPaint, setCanPaint] = useState<boolean | null>(null);

  useEffect(() => {
    const ok = !prefersReducedMotion() && supportsWebGL2();
    setCanPaint(ok);
    if (!ok) {
      setPhase(trigger === "manual" && !visible ? "hidden" : "shown");
      return;
    }
    if (trigger !== "manual") setPhase("pending");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!canPaint || trigger === "manual") return;
    if (trigger === "load") {
      setArmed(true);
      return;
    }
    const node = wrapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setArmed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [canPaint, trigger]);

  useEffect(() => {
    if (canPaint === false && trigger === "manual") setPhase(visible ? "shown" : "hidden");
  }, [canPaint, trigger, visible]);

  useEffect(() => {
    if (!canPaint) return;
    const target = trigger === "manual" ? (visible ? 1 : 0) : armed ? 1 : null;
    if (target === null) return;
    if (progressRef.current === target && (phase === "shown" || phase === "hidden")) return;

    let cancelled = false;
    let startTimer = 0;
    const image = imgRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas) return;

    const release = () => {
      cancelAnimationFrame(rafRef.current);
      glRef.current?.dispose();
      glRef.current = null;
    };

    const run = () => {
      if (cancelled) return;
      if (!glRef.current) {
        const program = createProgram(canvas, PIGMENT_FRAG);
        if (!program) {
          progressRef.current = target;
          setPhase(target ? "shown" : "hidden");
          return;
        }
        uploadTexture(program.gl, 0, image);
        program.gl.uniform1i(program.uniform("uImage"), 0);
        glRef.current = program;
      }
      const program = glRef.current;
      const { gl } = program;
      const from = progressRef.current;
      const span = Math.abs(target - from) || 1;
      const length = duration * span * (target === 0 ? 0.55 : 1);
      const started = performance.now();
      setPhase("painting");

      const frame = (now: number) => {
        if (cancelled) return;
        sizeCanvas(canvas);
        const t = Math.min(1, (now - started) / length);
        const eased = target === 1 ? easeInOutSine(t) : t * t;
        const progress = from + (target - from) * eased;
        progressRef.current = progress;
        gl.uniform1f(program.uniform("uProgress"), progress);
        gl.uniform1f(program.uniform("uSeed"), seed * 3.17);
        gl.uniform2f(program.uniform("uOrigin"), origin[0], 1 - origin[1]);
        gl.uniform1f(program.uniform("uAspect"), width / height);
        gl.uniform2f(program.uniform("uResolution"), canvas.width, canvas.height);
        program.draw();
        if (t < 1) {
          rafRef.current = requestAnimationFrame(frame);
          return;
        }
        progressRef.current = target;
        setPhase(target ? "shown" : "hidden");
        if (target) onPaintedRef.current?.();
        requestAnimationFrame(() => {
          if (!cancelled && progressRef.current === target) release();
        });
      };
      rafRef.current = requestAnimationFrame(frame);
    };

    const begin = () => {
      startTimer = window.setTimeout(run, target === 1 ? delay : 0);
    };
    if (image.complete && image.naturalWidth) begin();
    else image.addEventListener("load", begin, { once: true });

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      image.removeEventListener("load", begin);
      cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [armed, canPaint, visible, trigger]);

  useEffect(() => () => glRef.current?.dispose(), []);

  const imgVisible = phase === "static" || phase === "shown";

  return (
    <motion.div
      ref={wrapRef}
      className={cn("wc-pigment relative isolate mix-blend-multiply", phase === "static" && trigger !== "manual" && "wc-pending", className)}
      style={{ aspectRatio: `${width} / ${height}`, ...style }}
      data-phase={phase}
    >
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        draggable={false}
        className={cn("absolute inset-0 h-full w-full select-none", imgClassName)}
        style={{ opacity: imgVisible ? 1 : 0 }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ visibility: phase === "painting" ? "visible" : "hidden" }}
      />
    </motion.div>
  );
}
