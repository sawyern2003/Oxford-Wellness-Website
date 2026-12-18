import { ReactNode, useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { ReactLenis, useLenis } from "lenis/react";
import { lenisEasing } from "@/lib/motion";

function RouteScroll() {
  const [location] = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (!target) return;
        if (lenis) lenis.scrollTo(target, { offset: -104 });
        else target.scrollIntoView();
      }, 60);
      return () => window.clearTimeout(timer);
    }

    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [location, lenis]);

  return null;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return reduced;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();

  const options = useMemo(
    () =>
      reduced
        ? {
            autoRaf: true,
            // Instant scroll when reduced motion is requested.
            duration: 0,
            smoothWheel: false,
            syncTouch: false,
            anchors: { offset: -104 },
            stopInertiaOnNavigate: true,
          }
        : {
            autoRaf: true,
            // David Whyte Lenis settings (sitewide, not the 0.1 experience multiplier).
            duration: 1.2,
            easing: lenisEasing,
            wheelMultiplier: 1,
            smoothWheel: true,
            syncTouch: false,
            anchors: { offset: -104 },
            stopInertiaOnNavigate: true,
          },
    [reduced],
  );

  return (
    <ReactLenis root options={options}>
      <RouteScroll />
      {children}
    </ReactLenis>
  );
}
