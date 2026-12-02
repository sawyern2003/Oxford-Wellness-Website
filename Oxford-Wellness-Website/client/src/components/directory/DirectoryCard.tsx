import { Link } from "wouter";
import { cn } from "@/lib/utils";

export type DirectoryCardData = {
  name: string;
  href: string;
  description: string;
  image?: string | null;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  ctaLabel?: string;
};

type DirectoryCardProps = {
  card: DirectoryCardData;
  className?: string;
};

export default function DirectoryCard({ card, className }: DirectoryCardProps) {
  const cta = card.ctaLabel ?? "Read more";

  return (
    <Link href={card.href} className={cn("group block", className)}>
      <div
        className="relative w-full overflow-hidden bg-[#F5ECDC]"
        style={{ aspectRatio: "3 / 4", minHeight: 220 }}
      >
        {card.image ? (
          <img
            src={card.image}
            alt={card.imageAlt || ""}
            width={card.imageWidth ?? 600}
            height={card.imageHeight ?? 800}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full bg-[#F5ECDC]" aria-hidden="true" />
        )}
      </div>
      <div className="mt-4 space-y-2">
        <h3 className="text-xl text-foreground transition-colors group-hover:text-primary md:text-2xl">
          {card.name}
        </h3>
        <p className="text-[15px] leading-relaxed text-muted-foreground line-clamp-2">
          {card.description}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
          {cta}
          <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
