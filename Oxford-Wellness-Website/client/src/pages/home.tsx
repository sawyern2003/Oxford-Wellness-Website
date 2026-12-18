import OpeningHero from "@/components/home/OpeningHero";
import CareLine from "@/components/home/CareLine";
import InkStatement from "@/components/home/InkStatement";
import ParksRoadCycle from "@/components/home/ParksRoadCycle";
import CareIndex from "@/components/home/CareIndex";
import PatientJourney from "@/components/home/PatientJourney";
import AboutGallery from "@/components/home/AboutGallery";
import ConsultationStarts from "@/components/home/ConsultationStarts";
import HomeFaq from "@/components/home/HomeFaq";
import ClosingBand from "@/components/home/ClosingBand";
import SupplierLogos from "@/components/home/SupplierLogos";
import { useSEO } from "@/hooks/useSEO";
import { useJsonLdSchema, createMedicalClinicSchema } from "@/hooks/useJsonLdSchema";

/**
 * Ground-up editorial homepage: breathing chapters inspired by
 * davidwhyte.com/experience/ + estellemanor.com, with Nicholas's
 * signature flourish/care-line, journey path, and About gallery kept.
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
      {/* 1. Full-viewport atmospheric opening */}
      <OpeningHero />

      {/* Nicholas's signature: flourish + botanical + typewriter care line */}
      <CareLine />

      {/* 2. Scroll-scrubbed word-by-word ink statement */}
      <InkStatement />

      {/* 3. Pinned Parks Road panorama journey */}
      <ParksRoadCycle />

      {/* 4. Numbered editorial care index */}
      <CareIndex />

      {/* 5. Curvy painted journey line (Nicholas's beloved element) */}
      <PatientJourney />

      {/* 6. About Us Estelle-style gallery */}
      <AboutGallery />

      <SupplierLogos />

      {/* 7. Consultation starting points */}
      <ConsultationStarts />

      {/* 8. Quiet hairline FAQ */}
      <HomeFaq />

      {/* 9. Navy closing band */}
      <ClosingBand />
    </>
  );
}
