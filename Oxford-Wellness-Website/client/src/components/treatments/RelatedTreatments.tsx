import { Link } from "wouter";
import { relatedTreatments } from "@/data/treatmentsNav";

interface RelatedTreatmentsProps {
  currentSlug: string;
}

export default function RelatedTreatments({ currentSlug }: RelatedTreatmentsProps) {
  const related = relatedTreatments[currentSlug];

  if (!related || related.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-border/60 py-12 md:py-16">
      <div className="container-page max-w-3xl">
        <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Related treatments</h2>
        <ul className="divide-y divide-border border-t border-border">
          {related.map((treatment) => (
            <li key={treatment.href}>
              <Link
                href={treatment.href}
                className="flex items-baseline justify-between gap-4 py-4 text-[15px] text-foreground transition-colors hover:text-primary"
              >
                <span>{treatment.name}</span>
                <span className="shrink-0 text-muted-foreground" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
