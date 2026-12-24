import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import CareDirectory from "@/components/treatments/CareDirectory";

export default function Services() {
  useBreadcrumbSchema([{ name: "Treatments", path: "/treatments" }]);
  useSEO({
    title: "Treatments & consultations in Oxford | The Oxford Wellness Doctor",
    description:
      "Explore women's health, skin and aesthetics, intimate health and body treatments with Dr Inga Taganova at Belsyre Court. Compare fees and book online.",
    canonical: "https://www.theoxfordwellnessdoctor.com/treatments",
  });

  return <CareDirectory />;
}
