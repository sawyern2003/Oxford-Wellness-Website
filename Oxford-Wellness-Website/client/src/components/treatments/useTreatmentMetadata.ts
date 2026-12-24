import { useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import type { TreatmentCategory } from "@/data/treatmentCategories";
import type { TreatmentLandingPageData } from "./TreatmentLandingPage";
import type { TreatmentPageData } from "./TreatmentPageTemplate";

export function useTreatmentMetadata(
  data: TreatmentLandingPageData | TreatmentPageData,
  category?: TreatmentCategory,
) {
  useSEO({
    title: data.title,
    description: data.metaDescription,
    canonical: data.canonical,
  });

  useEffect(() => {
    const base = "https://www.theoxfordwellnessdoctor.com";
    const landing = "slug" in data;
    const crumbs = [{ name: "Home", item: `${base}/` }];
    if (data.canonical.startsWith(`${base}/treatments/`)) {
      crumbs.push({ name: "Treatments", item: `${base}/treatments` });
      if (landing && category) {
        crumbs.push({ name: category.name, item: `${base}/treatments/${category.slug}` });
      }
    }
    crumbs.push({ name: data.procedureSchema.name, item: data.canonical });

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalProcedure",
          name: data.procedureSchema.name,
          description: data.procedureSchema.description,
          procedureType: "TherapeuticProcedure",
          status: "ActiveNotRecruiting",
          bodyLocation: data.procedureSchema.bodyLocation || "Face",
          preparation:
            "Initial consultation with Dr. Inga Taganova at The Oxford Wellness Doctor, Belsyre Court, 57 Woodstock Rd, Oxford OX2 6HJ.",
          followUp: "Two-week follow-up assessment included. Aftercare instructions provided.",
          performer: {
            "@type": "Physician",
            name: "Dr Inga Taganova",
            identifier: { "@type": "PropertyValue", name: "GMC Number", value: "4727817" },
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: data.faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, index) => ({
            "@type": "ListItem", position: index + 1, ...crumb,
          })),
        },
      ],
    };

    const id = landing ? "treatment-landing-schema" : "treatment-schema";
    const script = document.getElementById(id) ?? document.createElement("script");
    script.id = id;
    script.setAttribute("type", "application/ld+json");
    script.textContent = JSON.stringify(schema);
    if (!script.isConnected) document.head.appendChild(script);
    return () => script.remove();
  }, [data, category]);
}
