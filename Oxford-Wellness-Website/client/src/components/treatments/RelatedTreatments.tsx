import DirectoryCard from "@/components/directory/DirectoryCard";
import { findCatalogCardByHref } from "@/data/treatmentCategories";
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
    <section className="border-t border-border/40 py-12 md:py-16">
      <div className="container-page">
        <h2 className="mb-8 font-sans text-2xl font-medium tracking-[-0.02em] text-foreground md:text-3xl">
          Related treatments
        </h2>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((treatment) => {
            const card = findCatalogCardByHref(treatment.href);
            return (
              <DirectoryCard
                key={treatment.href}
                card={{
                  name: treatment.name,
                  href: treatment.href,
                  description:
                    card?.description ?? "Doctor-led care at The Oxford Wellness Doctor.",
                  image: card?.image,
                  imageAlt: card?.imageAlt,
                  imageWidth: card?.imageWidth,
                  imageHeight: card?.imageHeight,
                  ctaLabel: "View treatment",
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
