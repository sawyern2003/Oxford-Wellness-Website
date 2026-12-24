import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "framer-motion";
import { NOISE_GLSL, createProgram, loadImage, sizeCanvas, supportsWebGL2, uploadTexture, type GLProgram } from "./gl";

const LIVING_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uImage;
uniform sampler2D uMasks;
uniform float uTime;
uniform float uLight;
uniform float uReveal;
uniform vec4 uCover;
uniform float uAspect;
uniform vec2 uResolution;
uniform float uLeaves;
${NOISE_GLSL}
float fbm3(vec2 p) {
  return vnoise(p) * 0.55 + vnoise(p * 2.1 + 3.7) * 0.3 + vnoise(p * 4.3 + 9.1) * 0.15;
}
vec3 leafColour(float k) {
  vec3 rust = vec3(0.74, 0.39, 0.2);
  vec3 ochre = vec3(0.86, 0.63, 0.26);
  vec3 olive = vec3(0.55, 0.56, 0.3);
  return k < 0.45 ? rust : (k < 0.8 ? ochre : olive);
}
void main() {
  vec2 suv = vUv;
  vec2 uv = suv * uCover.xy + uCover.zw;
  vec4 masks = texture(uMasks, uv);
  float foliage = masks.r;
  float sky = masks.g;
  float t = uTime;

  float gust = vnoise(vec2(uv.x * 1.4 - t * 0.22, t * 0.07));
  vec2 stir = vec2(vnoise(uv * vec2(40.0, 28.0) + vec2(t * 0.85, t * 0.35)),
                   vnoise(uv * vec2(33.0, 42.0) + vec2(-t * 0.65, t * 0.75))) - 0.5;
  vec2 sway = vec2(sin(t * 0.9 + uv.y * 7.0 + gust * 3.0), 0.0) * 0.0009;
  vec2 windOffset = (stir * (0.0014 + 0.0026 * gust) + sway * gust) * foliage;

  vec2 billow = (vec2(fbm3(uv * vec2(3.0, 6.0) + vec2(t * 0.03, 0.0)),
                      fbm3(uv * vec2(3.0, 6.0) + vec2(5.2 + t * 0.03, 1.3))) - 0.5) * 0.007 * sky;

  vec3 colour = texture(uImage, uv + windOffset + billow).rgb;

  float drift = smoothstep(0.5, 0.82, fbm3(uv * vec2(2.4, 5.5) + vec2(-t * 0.014, t * 0.002)));
  colour = mix(colour, vec3(0.99, 0.985, 0.97), drift * sky * 0.32);

  float flicker = smoothstep(0.35, 0.75, vnoise(uv * vec2(90.0, 60.0) + vec2(t * 1.3, -t * 0.6) + gust * 2.0));
  colour *= 1.0 + (flicker - 0.5) * 0.06 * foliage;

  float road = smoothstep(0.36, 0.16, uv.y);
  float dapple = smoothstep(0.48, 0.7, fbm3(uv * vec2(16.0, 34.0) + vec2(t * 0.045 + gust * 0.4, t * 0.02)));
  colour *= mix(1.0, 0.93, dapple * road);
  colour += vec3(0.05, 0.035, 0.015) * (1.0 - dapple) * road * uLight;

  vec3 warm = colour * vec3(1.05, 1.0, 0.9);
  colour = mix(colour, warm, uLight * 0.55);
  float sun = smoothstep(1.1, 0.0, distance(suv * vec2(uAspect, 1.0), vec2(uAspect * 0.92, 1.05)));
  colour += vec3(1.0, 0.82, 0.55) * sun * 0.09 * uLight;

  if (uLeaves > 0.5) {
    for (int i = 0; i < 9; i++) {
      float fi = float(i);
      float s1 = hash21(vec2(fi, 1.7));
      float s2 = hash21(vec2(fi, 8.3));
      float fall = 0.035 + s2 * 0.03;
      float y = 1.08 - fract(s1 + t * fall);
      float x = fract(s2 * 1.3 + t * (0.012 + s1 * 0.01)) + sin(t * (0.8 + s1) + fi) * 0.025;
      vec2 d = (suv - vec2(x, y)) * vec2(uAspect, 1.0);
      float angle = t * (0.9 + s2 * 1.4) + fi;
      float tumble = 0.45 + 0.55 * abs(sin(t * (1.1 + s1) + fi * 2.0));
      mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
      d = rot * d;
      float size = 0.009 + s1 * 0.006;
      float shape = length(d / vec2(size, size * 0.5 * tumble));
      float edge = vnoise(d * 900.0 + fi) * 0.25;
      float a = smoothstep(1.0 + edge, 0.72, shape) * 0.85;
      colour = mix(colour, colour * leafColour(s2) * 1.15, a);
    }
  }

  vec2 q = vec2(suv.x * uAspect, suv.y);
  float n = fbm3(q * 3.2 + 4.0);
  float fine = vnoise(q * 40.0);
  float dx = min(suv.x, 1.0 - suv.x) * uAspect;
  float edge = smoothstep(0.0, 0.045, suv.y - 0.004 + (n - 0.5) * 0.025)
             * smoothstep(0.0, 0.16, 1.0 - suv.y - 0.02 + (n - 0.5) * 0.16)
             * smoothstep(0.0, 0.07, dx + (n - 0.5) * 0.06);
  edge = clamp(edge + (fine - 0.5) * 0.18 * edge * (1.0 - edge) * 4.0, 0.0, 1.0);
  float pool = exp(-pow((edge - 0.6) / 0.2, 2.0));
  colour *= 1.0 - pool * 0.07;

  float field = length(q - vec2(uAspect * 0.55, 0.35)) * 0.55 / max(uAspect, 1.0) + (n - 0.5) * 0.5 + (fine - 0.5) * 0.04;
  float washFront = mix(-0.3, 1.05, smoothstep(0.0, 0.65, uReveal));
  float inkFront = mix(-0.3, 1.05, smoothstep(0.18, 1.0, uReveal));
  float washA = smoothstep(field - 0.02, field + 0.08, washFront);
  float inkA = smoothstep(field - 0.01, field + 0.04, inkFront);
  vec3 wash = textureLod(uImage, uv, 4.5).rgb;
  float alpha = max(washA * 0.55, inkA) * edge;
  vec3 painted = mix(wash, colour, inkA);
  outColor = vec4(painted * alpha, alpha);
}`;

type CoverFit = { width: number; height: number; focusX: number };

/**
 * The Parks Road painting, alive: trees stir with the wind, clouds drift, light dapples
 * the pavement and warms towards late afternoon as the visitor travels the street.
 * Moving parts come from hand-made masks, so the museum, railings and figures stay still.
 */
export default function LivingPainting({
  image,
  masks,
  fit,
  light,
  className,
  onReady,
}: {
  image: string;
  masks: string;
  fit: CoverFit;
  light: MotionValue<number>;
  className?: string;
  onReady?: (ready: boolean) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const fitRef = useRef(fit);
  fitRef.current = fit;
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !supportsWebGL2()) {
      onReadyRef.current?.(false);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    let program: GLProgram | null = null;
    let raf = 0;
    let visible = false;
    let revealStart = 0;
    let disposed = false;
    const started = performance.now();
    const compact = window.matchMedia("(max-width: 767px)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        visible = entry.isIntersecting;
        if (visible && program && !raf) raf = requestAnimationFrame(frame);
        if (entry.intersectionRatio >= 0.3 && !revealStart) revealStart = performance.now();
      },
      { threshold: [0, 0.3, 0.6] },
    );

    const frame = (now: number) => {
      raf = 0;
      if (!program || disposed) return;
      sizeCanvas(canvas, compact ? 1.25 : 1.35);
      const { gl } = program;
      const box = canvas.getBoundingClientRect();
      const { width: iw, height: ih, focusX } = fitRef.current;
      const scale = Math.max(box.width / iw, box.height / ih);
      const sx = box.width / (iw * scale);
      const sy = box.height / (ih * scale);
      const ox = (1 - sx) * focusX;
      const oy = (1 - sy) * 0.5;
      const reveal = revealStart ? Math.min(1, (now - revealStart) / 2600) : 0;
      gl.uniform4f(program.uniform("uCover"), sx, sy, ox, oy);
      gl.uniform1f(program.uniform("uTime"), (now - started) / 1000);
      gl.uniform1f(program.uniform("uLight"), light.get());
      gl.uniform1f(program.uniform("uReveal"), reveal);
      gl.uniform1f(program.uniform("uAspect"), box.width / Math.max(1, box.height));
      gl.uniform2f(program.uniform("uResolution"), canvas.width, canvas.height);
      gl.uniform1f(program.uniform("uLeaves"), 1);
      program.draw();
      if (visible) raf = requestAnimationFrame(frame);
    };

    const load = () =>
      Promise.all([loadImage(image), loadImage(masks)])
        .then(([paint, maskImage]) => {
          if (disposed) return;
          program = createProgram(canvas, LIVING_FRAG);
          if (!program) {
            onReadyRef.current?.(false);
            return;
          }
          uploadTexture(program.gl, 0, paint);
          uploadTexture(program.gl, 1, maskImage, false);
          program.gl.uniform1i(program.uniform("uImage"), 0);
          program.gl.uniform1i(program.uniform("uMasks"), 1);
          setActive(true);
          onReadyRef.current?.(true);
          observer.observe(canvas);
        })
        .catch(() => onReadyRef.current?.(false));

    const approach = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        approach.disconnect();
        load();
      },
      { rootMargin: "900px 0px" },
    );
    approach.observe(canvas);

    return () => {
      disposed = true;
      approach.disconnect();
      observer.disconnect();
      cancelAnimationFrame(raf);
      program?.dispose();
    };
  }, [image, masks, light]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ opacity: active ? 1 : 0 }}
    />
  );
}
