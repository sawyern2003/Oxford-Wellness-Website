import EstelleHero from "@/components/home/EstelleHero";
import EditorialIntro from "@/components/home/EditorialIntro";
import ParksFeature from "@/components/home/ParksFeature";
import IngaCollage from "@/components/home/IngaCollage";
import HelpCarousel from "@/components/home/HelpCarousel";
import CollageSpreads from "@/components/home/CollageSpreads";
import PatientJourney from "@/components/home/PatientJourney";
import BelsyreSplit from "@/components/home/BelsyreSplit";
import HomeFaq from "@/components/home/HomeFaq";
import SupplierLogos from "@/components/home/SupplierLogos";
import { useSEO } from "@/hooks/useSEO";
import { useJsonLdSchema, createMedicalClinicSchema } from "@/hooks/useJsonLdSchema";

/**
 * Pass 3: Estelle Manor section-by-section architecture adapted for
 * The Oxford Wellness Doctor. Homepage is Dr Inga only — no Nicholas or Richard.
 */
export default function Home() {
  useSEO({
    title: "The Oxford Wellness Doctor | Skin, Intimate & Women's Health in Oxford",
    description:
      "Skin, intimate and women's health, considered together by one doctor. Dr Inga Taganova, GP, at Belsyre Court, Oxford. Book online.",
    canonical: "https://www.theoxfordwellnessdoctor.com/",
  });

  useJsonLdSchema(createMedicalClinicSchema(), "medical-clinic-schema");

  return (
    <>
      {/* 1. Full-bleed photographic hero + Cliniko booking bar */}
      <EstelleHero />

      {/* 2. Centered editorial intro + flourish / botanical / typewriter */}
      <EditorialIntro />

      {/* 3. Full-bleed Parks Road watercolour band */}
      <ParksFeature />

      {/* 4. Dr Inga intro + overlapping photo / watercolour card */}
      <IngaCollage />

      {/* 5. How we can help + 1/4 horizontal carousel */}
      <HelpCarousel />

      {/* 6. White-bordered overlapping collages + margin vignettes */}
      <CollageSpreads />

      {/* 7. Curvy painted journey line + 4 watercolours */}
      <PatientJourney />

      <SupplierLogos />

      {/* 8. Belsyre Court + £99 / £75 */}
      <BelsyreSplit />

      {/* 9. Quiet hairline FAQ (footer follows from App shell) */}
      <HomeFaq />
    </>
  );
}
