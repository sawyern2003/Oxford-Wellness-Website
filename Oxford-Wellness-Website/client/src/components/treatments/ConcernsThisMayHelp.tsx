import { Link, useLocation } from "wouter";
import DirectoryCard from "@/components/directory/DirectoryCard";
import { concernsForPath } from "@/data/treatmentConcerns";
import {
  conditionCatalogCards,
  conditionOneLiner,
  getCondition,
} from "@/data/conditions";

/**
 * Cross-link module for treatment / consultation pages.
 * Uses the same DirectoryCard style as the conditions directory.
 */
export default function ConcernsThisMayHelp({ path }: { path?: string }) {
  const [location] = useLocation();
  const concerns = concernsForPath(path ?? location);

  if (!concerns.length) return null;

  const artByHref = new Map(conditionCatalogCards().map((c) => [c.href, c]));

  return (
    <section className="border-t border-border/40 bg-[#F5ECDC]/40 py-12 md:py-16">
      <div className="container-page">
        <h2 className="mb-3 font-sans text-2xl font-medium tracking-[-0.02em] text-foreground md:text-3xl">
          Concerns this may help
        </h2>
        <p className="mb-8 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
          Related conditions people often discuss in a consultation with Dr Inga Taganova, GP.
        </p>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {concerns.map((item) => {
            const slug = item.href.split("/").filter(Boolean).pop() ?? "";
            const full = getCondition(slug);
            const art = artByHref.get(item.href);
            return (
              <DirectoryCard
                key={item.href}
                card={{
                  name: item.name,
                  href: item.href,
                  description: full ? conditionOneLiner(full) : "Read more about this concern.",
                  image: art?.image ?? full?.cardImage,
                  imageAlt: art?.imageAlt ?? full?.cardAlt,
                  imageWidth: art?.imageWidth ?? full?.cardWidth,
                  imageHeight: art?.imageHeight ?? full?.cardHeight,
                  ctaLabel: "Read more",
                }}
              />
            );
          })}
        </div>
        <p className="mt-8">
          <Link
            href="/conditions"
            className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            Browse all conditions
          </Link>
        </p>
      </div>
    </section>
  );
}
