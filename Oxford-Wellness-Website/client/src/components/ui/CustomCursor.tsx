import { useEffect, useRef } from "react";

const INTERACTIVE =
  'a, button, [role="button"], label[for], summary, select, [data-cursor="hover"]';
const TEXT_ENTRY =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]';
const MEDIA = '[data-cursor-label]';

/**
 * David Whyte–style ring cursor: 26px hairline ring + 4px ink dot,
 * soft expand on hover, optional italic serif label over media plates.
 * Disabled on coarse pointers and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!root || !ring || !dot || !label) return;
    if (!fine.matches || coarse.matches || reduce.matches) return;

    document.documentElement.classList.add("has-custom-cursor");

    let rx = -100;
    let ry = -100;
    let dx = -100;
    let dy = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    let visible = false;

    const tick = () => {
      rx += (tx - rx) * 0.12;
      ry += (ty - ry) * 0.12;
      dx += (tx - dx) * 0.25;
      dy += (ty - dy) * 0.25;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      label.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      const moving =
        Math.abs(tx - rx) > 0.08 ||
        Math.abs(ty - ry) > 0.08 ||
        Math.abs(tx - dx) > 0.08 ||
        Math.abs(ty - dy) > 0.08;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const syncTheme = (el: Element | null) => {
      const dark = el?.closest('[data-cursor-theme="dark"]');
      root.dataset.theme = dark ? "dark" : "light";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        rx = dx = tx;
        ry = dy = ty;
        visible = true;
        root.dataset.visible = "";
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
        dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target instanceof Element ? e.target : null;
      syncTheme(target);

      if (target?.closest(TEXT_ENTRY)) {
        root.dataset.state = "text";
        label.textContent = "";
      } else {
        const media = target?.closest(MEDIA) as HTMLElement | null;
        if (media?.dataset.cursorLabel) {
          root.dataset.state = "media";
          label.textContent = media.dataset.cursorLabel;
        } else if (target?.closest(INTERACTIVE)) {
          root.dataset.state = "hover";
          label.textContent = "";
        } else {
          root.dataset.state = "";
          label.textContent = "";
        }
      }

      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        visible = false;
        delete root.dataset.visible;
      }
    };
    const onDown = () => (root.dataset.pressed = "");
    const onUp = () => delete root.dataset.pressed;

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div ref={rootRef} className="dw-cursor" aria-hidden>
      <span ref={ringRef} className="dw-cursor__ring" />
      <span ref={dotRef} className="dw-cursor__dot" />
      <span ref={labelRef} className="dw-cursor__label" />
    </div>
  );
}
