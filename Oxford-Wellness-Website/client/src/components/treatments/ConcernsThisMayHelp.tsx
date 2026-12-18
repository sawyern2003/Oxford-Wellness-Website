import { Link, useLocation } from "wouter";
import { concernsForPath } from "@/data/treatmentConcerns";
import { conditionOneLiner, getCondition } from "@/data/conditions";

/**
 * Cross-link module for treatment / consultation pages.
 * Editorial link list — not a card grid.
 */
export default function ConcernsThisMayHelp({ path }: { path?: string }) {
  const [location] = useLocation();
  const concerns = concernsForPath(path ?? location);

  if (!concerns.length) return null;

  return (
    <section className="border-t border-border/60 py-12 md:py-16">
      <div className="container-page max-w-3xl">
        <h2 className="mb-3 text-2xl text-foreground md:text-3xl">Concerns this may help</h2>
        <p className="mb-8 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
          Related conditions people often discuss in a consultation with Dr Inga Taganova, GP.
        </p>
        <ul className="divide-y divide-border border-t border-border">
          {concerns.map((item) => {
            const slug = item.href.split("/").filter(Boolean).pop() ?? "";
            const full = getCondition(slug);
            const note = full ? conditionOneLiner(full) : null;
            return (
              <li key={item.href}>
                <Link href={item.href} className="group block py-4">
                  <span className="text-[15px] text-foreground transition-colors group-hover:text-primary">
                    {item.name}
                  </span>
                  {note ? (
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {note}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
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
