import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Arms `.focus-pull` on an element that starts below the fold, then brings its
 * `.focus-line` children into focus when it reaches the reader. Content that is
 * already on screen, or rendered without script, is simply shown.
 */
export function useFocusPull<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    node.setAttribute("data-armed", "");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.classList.add("is-focused");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -14% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
}

export function FocusLines({ lines, from = 0 }: { lines: ReactNode[]; from?: number }) {
  return (
    <>
      {lines.map((line, index) => (
        <span key={index} className="focus-line" style={{ "--i": from + index } as CSSProperties}>
          {line}
        </span>
      ))}
    </>
  );
}
