import { useRoute } from "wouter";
import { getTreatmentCategory } from "@/data/treatmentCategories";
import CategoryLanding from "@/components/treatments/CategoryLanding";
import NotFound from "@/pages/not-found";

export default function TreatmentCategoryPage({ slug: slugProp }: { slug?: string }) {
  const [, params] = useRoute("/treatments/:slug");
  const slug = slugProp ?? params?.slug ?? "";
  const category = getTreatmentCategory(slug);

  if (!category) {
    return <NotFound />;
  }

  return <CategoryLanding category={category} />;
}
