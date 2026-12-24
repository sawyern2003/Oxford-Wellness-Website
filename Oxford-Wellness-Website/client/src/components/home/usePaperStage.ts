import { useEffect, type RefObject } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
function ease(n: number) {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
}

// Each layer has its own vanishing point. X and Y are fractions of the
// painted sheet, not the viewport, so the same track works on a phone.
function camera(sheet: HTMLElement, selector: string, depth: number) {
  const layer = sheet.querySelector<HTMLElement>(selector)!;
  return (x: number, y: number, zoom: number, yaw = 0) => {
    layer.style.transform = `translate3d(calc(${x} * var(--sheet)),calc(${y * 9 / 16} * var(--sheet)),0)
      translate(calc(var(--look-x) * ${depth}px),calc(var(--look-y) * ${depth}px))
      perspective(1200px) rotateY(${yaw}deg) scale(${zoom})`;
  };
}

// Reversible capillary wash, using a single small 8 × 4 alpha atlas. Remove
// the mask entirely while a painting rests so fine brushwork stays sharp.
function wash(element: HTMLElement, amount: number) {
  const frame = Math.round(clamp(amount) * 31);
  if (element.dataset.frame === String(frame)) return;
  element.dataset.frame = String(frame);
  element.style.maskImage = frame === 31 ? "none" : 'url("/images/visit/capillary.webp")';
  element.style.maskPosition = `${100 * (frame % 8) / 7}% ${100 * Math.floor(frame / 8) / 3}%`;
}

export function usePaperStage(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current!;
    const stage = root.querySelector<HTMLElement>(".visit-stage")!;
    const sets = Array.from(stage.querySelectorAll<HTMLElement>(".visit-set"));
    const [street, room, desk] = sets;
    const pages = Array.from(root.querySelectorAll<HTMLElement>(".visit-page"));
    const verses = pages.map(page => page.querySelector<HTMLElement>(".visit-verse")!);
    const margin = root.querySelector<HTMLElement>(".visit-margin")!;
    const frames = Array.from(street.querySelectorAll<HTMLImageElement>(".visit-bicycle img"));
    const spires = camera(street, ".visit-spires", 3);
    const building = camera(street, ".visit-building", -5);
    const tree = camera(street, ".visit-tree", -15);
    const verge = camera(street, ".visit-verge", -18);
    const lamp = camera(street, ".visit-lamp", -23);
    const bicycle = camera(street, ".visit-bicycle", -11);
    const door = camera(room, ".visit-door", -20);
    const lounge = camera(room, ".visit-lounge", -8);
    const windows = camera(room, ".visit-windows", 6);
    const portrait = camera(desk, ".visit-portrait", -8);
    const still = matchMedia("(prefers-reduced-motion: reduce), (max-height: 540px)");
    const stacked = matchMedia("(max-width: 767px), (max-aspect-ratio: 4/5)");
    let request = 0;
    let lastFrame = -1;
    let lookX = 0, lookY = 0, x = 0, y = 0;
    let dirty = true;

    function paint() {
      request = 0;
      if (still.matches) {
        verses.forEach(verse => { verse.style.pointerEvents = ""; });
        return;
      }
      x += (lookX - x) * .085;
      y += (lookY - y) * .085;
      stage.style.setProperty("--look-x", x.toFixed(3));
      stage.style.setProperty("--look-y", y.toFixed(3));
      if (Math.abs(x - lookX) + Math.abs(y - lookY) > .002) schedule();
      if (!dirty) return;
      dirty = false;

      const top = root.getBoundingClientRect().top;
      const height = stage.clientHeight;
      const travel = pages.map(page => -(top + page.offsetTop) / height);
      const [outside, inside, doctor] = travel;
      const enter = ease((outside - .25) / .53);
      const sit = ease((inside - .25) / .53);
      const near = clamp(outside);
      const movement = clamp(inside);
      const alpha = [1 - enter, enter * (1 - sit), sit * (1 - ease((doctor - .1) / .7))];
      margin.style.setProperty("--prompt", String(1 - ease(outside * 6)));
      margin.style.pointerEvents = outside > .15 ? "none" : "";

      sets.forEach((sheet, i) => {
        sheet.style.visibility = alpha[i] ? "visible" : "hidden";
        sheet.style.opacity = String(alpha[i]);
      });
      verses.forEach((verse, i) => {
        // The text is always in ordinary document flow and remains tabbable.
        const t = i === verses.length - 1 ? Math.min(0, travel[i]) : travel[i];
        const distance = ease((Math.abs(t) - .19) / (stacked.matches ? .33 : .53));
        verse.style.setProperty("--distance", distance.toFixed(3));
        verse.style.setProperty("--travel", Math.max(-1, Math.min(1, t)).toFixed(4));
        verse.style.pointerEvents = distance > .85 ? "none" : "";
      });
      if (alpha[0]) {
        spires(-.13 * near, -.035 * near, 1 + .21 * near);
        building(.19 * near, .21 * near, 1 + near * .93, -9 * near);
        tree(.58 * near, .22 * near, 1 + 1.22 * near);
        verge(.57 * near, .28 * near, 1 + 1.6 * near);
        lamp(-.78 * near, .32 * near, 1 + 2 * near, 14 * near);
        bicycle(1.32 * near, .13 * near, 1 + 1.4 * near);
        const frame = Math.floor(near * 60) % frames.length;
        if (lastFrame !== frame) {
          frames.forEach((img, i) => { img.style.visibility = i === frame ? "visible" : "hidden"; });
          lastFrame = frame;
        }
      }
      if (alpha[1]) {
        const arrival = 1 - near;
        windows(.04 * arrival - .11 * movement, .05 * movement, 1 - .26 * arrival + .29 * movement);
        lounge(.16 * arrival - .1 * movement, .1 * arrival + .16 * movement, 1 - .63 * arrival + .55 * movement, 5 * arrival);
        door(.51 * arrival + .54 * movement, .1 * arrival + .23 * movement, 1 + arrival + movement, -22 * arrival);
        wash(room, (outside - .21) * 1.65);
      }
      if (alpha[2]) {
        const approach = 1 - movement;
        portrait(-.17 * approach, .095 * approach, 1 - .42 * approach + .07 * clamp(doctor), 8 * approach);
        wash(desk, (inside - .2) * 1.65);
      }
    }

    function schedule() {
      if (!request) request = requestAnimationFrame(paint);
    }
    function update() {
      dirty = true;
      schedule();
    }
    function look(event: PointerEvent) {
      if (still.matches || event.pointerType !== "mouse") return;
      lookX = event.clientX / innerWidth * 2 - 1;
      lookY = event.clientY / innerHeight * 2 - 1;
      schedule();
    }
    function reset() {
      lookX = lookY = 0;
      schedule();
    }
    function followFocus(event: FocusEvent) {
      if (still.matches || !(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
      // Translated links can fall within the viewport before their chapter is
      // in focus. Bring the whole chapter into view for keyboard navigation.
      const page = event.target.closest<HTMLElement>(".visit-page");
      if (page && Math.abs(page.getBoundingClientRect().top) > stage.clientHeight * .18) {
        page.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
    const observer = new ResizeObserver(update);
    observer.observe(root);
    still.addEventListener("change", update);
    window.addEventListener("scroll", update, { passive: true });
    root.addEventListener("pointermove", look);
    root.addEventListener("pointerleave", reset);
    root.addEventListener("focusin", followFocus);
    paint();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      still.removeEventListener("change", update);
      window.removeEventListener("scroll", update);
      root.removeEventListener("pointermove", look);
      root.removeEventListener("pointerleave", reset);
      root.removeEventListener("focusin", followFocus);
    };
  }, [ref]);
}
