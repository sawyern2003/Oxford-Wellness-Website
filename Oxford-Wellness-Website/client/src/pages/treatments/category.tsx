import { useRoute } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import CareDirectory from "@/components/treatments/CareDirectory";
import NotFound from "@/pages/not-found";
import { getTreatmentCategory } from "@/data/treatmentCategories";

export default function TreatmentCategoryPage({ slug: slugProp }: { slug?: string }) {
  const [, params] = useRoute("/treatments/:slug");
  const category = getTreatmentCategory(slugProp ?? params?.slug ?? "");

  useSEO({
    title: category?.title ?? "Treatments | The Oxford Wellness Doctor",
    description: category?.metaDescription ?? "Doctor-led treatments at The Oxford Wellness Doctor in Oxford.",
    canonical: category
      ? `https://www.theoxfordwellnessdoctor.com/treatments/${category.slug}`
      : "https://www.theoxfordwellnessdoctor.com/treatments",
  });
  useBreadcrumbSchema([
    { name: "Treatments", path: "/treatments" },
    ...(category ? [{ name: category.name, path: `/treatments/${category.slug}` }] : []),
  ]);

  return category ? <CareDirectory key={category.slug} slug={category.slug} /> : <NotFound />;
}
