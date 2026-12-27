import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import CareDirectory from "@/components/treatments/CareDirectory";

export default function Services() {
  useBreadcrumbSchema([{ name: "Treatments", path: "/treatments" }]);
  useSEO({
    title: "Treatments & consultations in Oxford | The Oxford Wellness Doctor",
    description:
      "Explore skin and medical aesthetics, women’s health and menopause, intimate health, body treatments and general health with Dr Inga Taganova in Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/treatments",
  });

  return <CareDirectory />;
}
