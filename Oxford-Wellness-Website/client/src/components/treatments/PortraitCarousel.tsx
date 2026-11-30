import { useRef } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CatalogCard } from "@/data/treatmentCategories";
import { cn } from "@/lib/utils";

type PortraitCarouselProps = {
  title: string;
  cards: CatalogCard[];
  className?: string;
};

function cardInitial(name: string): string {
  const cleaned = name.replace(/^[^A-Za-z]+/, "");
  return (cleaned.charAt(0) || name.charAt(0) || "·").toUpperCase();
}

export default function PortraitCarousel({ title, cards, className }: PortraitCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(320, el.clientWidth * 0.7);
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  if (!cards.length) return null;

  return (
    <section className={cn("py-10 md:py-14", className)}>
      <div className="container-page">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-2xl text-foreground md:text-3xl">{title}</h2>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label={`Scroll ${title} left`}
              onClick={() => scrollBy(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-primary transition-colors hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Scroll ${title} right`}
              onClick={() => scrollBy(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-primary transition-colors hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="list"
          aria-label={title}
        >
          {cards.map((card) => (
            <Link
              key={card.href + card.name}
              href={card.href}
              role="listitem"
              className="group w-[min(72vw,240px)] shrink-0 snap-start sm:w-[260px]"
            >
              <div
                className="relative w-full overflow-hidden bg-[#f0e6d6]"
                style={{ aspectRatio: "3 / 4", minHeight: 280 }}
              >
                {card.image ? (
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    width={card.imageWidth}
                    height={card.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-0 transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03] [content-visibility:auto] data-[loaded=true]:opacity-100"
                    onLoad={(event) => {
                      event.currentTarget.dataset.loaded = "true";
                    }}
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center bg-[#f0e6d6]"
                    aria-hidden="true"
                  >
                    <span
                      className="select-none text-6xl text-primary/35 md:text-7xl"
                      style={{
                        fontFamily:
                          '"Cormorant Garamond", "Cormorant Garamond Fallback", Georgia, serif',
                        fontWeight: 400,
                      }}
                    >
                      {cardInitial(card.name)}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-4 space-y-1.5">
                <h3 className="text-lg text-foreground transition-colors group-hover:text-primary">
                  {card.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {card.description}
                </p>
                {card.fromPrice ? (
                  <p className="text-sm text-muted-foreground/80">{card.fromPrice}</p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
