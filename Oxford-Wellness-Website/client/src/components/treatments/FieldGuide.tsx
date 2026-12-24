import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { Link } from "wouter";
import PaperImage from "@/components/media/PaperImage";
import "./field-guide.css";

type GuideProps = {
  title: ReactNode;
  painting: string;
  alt?: string;
  navigation?: ReactNode;
  links?: ReactNode;
  children: ReactNode;
  directory?: boolean;
};

/** Keep the facing leaf in register with the chapter being read, even on a hash jump. */
function Illustration({ painting, alt = "", directory }: Pick<GuideProps, "painting" | "alt" | "directory">) {
  const leaf = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(painting);

  useEffect(() => {
    const drawing = leaf.current!;
    const spread = drawing.closest(".guide-spread")!;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    function sync() {
      frame = 0;
      if (directory) {
        const line = window.innerHeight * 0.42;
        let image = painting;
        const chapters = spread.querySelectorAll<HTMLElement>("[data-plate]");
        for (const chapter of Array.from(chapters)) {
          if (chapter.getBoundingClientRect().top > line) break;
          image = chapter.dataset.plate || painting;
        }
        setActive(image);
      }
      if (!motion.matches) return;
      const travel = Math.sin(window.scrollY / 270);
      drawing.style.setProperty("--leaf-y", `${travel * 18}px`);
      drawing.style.setProperty("--leaf-angle", `${travel * 2}deg`);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    function move(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const pointer = event.clientX / window.innerWidth * 2 - 1;
      drawing.style.setProperty("--leaf-x", `${pointer * 12}px`);
    }
    function focus(event: Event) {
      const chapter = (event.target as HTMLElement).closest<HTMLElement>("[data-plate]");
      if (chapter) setActive(chapter.dataset.plate || painting);
    }

    schedule();
    const resize = new ResizeObserver(schedule);
    resize.observe(spread);
    spread.addEventListener("focusin", focus);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      spread.removeEventListener("focusin", focus);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", schedule);
    };
  }, [painting, directory]);

  const src = directory ? active : painting;
  return (
    <div className="guide-painting" ref={leaf}>
      <PaperImage key={src} src={src} alt={alt} fetchPriority="high" decoding="async" />
    </div>
  );
}

export function FieldGuide({ title, painting, alt, navigation, links, children, directory }: GuideProps) {
  return (
    <div className={`container-wide guide-wrap ${directory ? "guide-index" : "guide-detail"}`}>
      {navigation}
      <div className="guide-spread">
        <header className="guide-leaf">
          <h1 className="home-display">{title}</h1>
          <Illustration painting={painting} alt={alt} directory={directory} />
          {links && <div className="guide-links">{links}</div>}
        </header>
        <div className="guide-copy">{children}</div>
      </div>
    </div>
  );
}

export function GuideBook({ children }: { children: ReactNode }) {
  return (
    <Link href="/book" className="guide-book js-book-cta">
      {children} <ArrowRight aria-hidden size={19} strokeWidth={1.5} />
    </Link>
  );
}

export function GuideSearch({ id, resultsId, label, placeholder, query, onChange }: {
  id: string;
  resultsId: string;
  label: string;
  placeholder: string;
  query: string;
  onChange: (value: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <form role="search" className="guide-search" onSubmit={event => {
      event.preventDefault();
      const results = document.getElementById(resultsId);
      results?.focus({ preventScroll: true });
      results?.scrollIntoView({ block: "start" });
    }}>
      <Search aria-hidden size={21} strokeWidth={1.5} />
      <input id={id} ref={input} type="search" autoComplete="off" value={query}
        aria-label={label} placeholder={placeholder} aria-controls={resultsId}
        onChange={event => onChange(event.currentTarget.value)} />
      {query && (
        <button type="button" aria-label="Clear search" onClick={() => {
          onChange("");
          input.current?.focus();
        }}>
          <X aria-hidden size={18} />
        </button>
      )}
      <button type="submit" aria-label="Go to results">
        <ArrowRight aria-hidden size={24} strokeWidth={1.4} />
      </button>
    </form>
  );
}
