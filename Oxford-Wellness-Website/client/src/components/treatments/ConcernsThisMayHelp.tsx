import { Link, useLocation } from "wouter";
import { concernsForPath } from "@/data/treatmentConcerns";

/**
 * Quiet cross-link module for existing treatment / consultation pages.
 * Does not rewrite the page into a long medical essay.
 */
export default function ConcernsThisMayHelp({ path }: { path?: string }) {
  const [location] = useLocation();
  const concerns = concernsForPath(path ?? location);

  if (!concerns.length) return null;

  return (
    <section className="border-t border-border/40 bg-[#F5ECDC]/40 py-12 md:py-16">
      <div className="container-page max-w-3xl">
        <h2 className="mb-3 font-serif text-2xl text-foreground md:text-3xl">
          Concerns this may help
        </h2>
        <p className="mb-6 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
          Related conditions people often discuss in a consultation with Dr Inga Taganova, GP.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {concerns.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md border border-border/60 bg-white/70 px-4 py-3 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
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
