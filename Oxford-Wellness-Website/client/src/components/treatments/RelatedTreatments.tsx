import { findCatalogCardByHref } from "@/data/treatmentCategories";
import { relatedTreatments } from "@/data/treatmentsNav";
import { DetailLinks } from "./DetailContent";

interface RelatedTreatmentsProps {
  currentSlug: string;
  fallback?: { label: string; href: string }[];
}

export default function RelatedTreatments({ currentSlug, fallback }: RelatedTreatmentsProps) {
  const related = relatedTreatments[currentSlug] ?? fallback?.map(({ label, href }) => ({ name: label, href }));
  if (!related?.length) return null;

  return (
    <DetailLinks
      heading="Related treatments"
      links={related.map((link) => ({
        ...link,
        description: findCatalogCardByHref(link.href)?.description,
      }))}
    />
  );
}
