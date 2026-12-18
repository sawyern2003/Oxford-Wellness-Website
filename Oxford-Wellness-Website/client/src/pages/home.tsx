import Hero from "@/components/home/Hero";
import ParksRoadCycle from "@/components/home/ParksRoadCycle";
import ClinicMoveNote from "@/components/layout/ClinicMoveNote";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import leadPractitioner from "@assets/dr-inga-taganova-portrait.jpg";
import FadeIn from "@/components/animations/FadeIn";
import RevealSection from "@/components/animations/RevealSection";
import ParallaxImage from "@/components/animations/ParallaxImage";
import InkBloom from "@/components/animations/InkBloom";
import LineReveal from "@/components/animations/LineReveal";
import ScrollStatement from "@/components/animations/ScrollStatement";
import { useSEO } from "@/hooks/useSEO";
import { useJsonLdSchema, createMedicalClinicSchema } from "@/hooks/useJsonLdSchema";
import { programmes, archivedProgrammes } from "@/data/programmes";
import { featuredTreatments } from "@/data/treatmentsNav";
import PatientJourney from "@/components/home/PatientJourney";
import SupplierLogos from "@/components/home/SupplierLogos";

const programmeImage = (id: string) =>
  programmes.find((item) => item.id === id)?.image ??
  archivedProgrammes.find((item) => item.id === id)?.image ??
  "";

const serviceAreas = [
  {
    title: "Women's Health & Menopause",
    href: "/treatments#womens-health",
    image: programmeImage("intimate-wellness"),
    body: "Menopause, perimenopause and intimate health, with treatment considered after assessment.",
  },
  {
    title: "Skin & Aesthetics",
    href: "/treatments#skin",
    image: programmeImage("skin-health-regeneration"),
    body: "Injectables, skin boosters and skin treatments carried out by Dr Inga.",
  },
  {
    title: "Body",
    href: "/treatments#body",
    image: programmeImage("weight-body-confidence"),
    body: "Non-surgical body treatments for skin firming, texture and contour, including Forma Plus and InMode FX.",
  },
];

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
      <Hero />

      <ParksRoadCycle />

      {/* Centred editorial statement */}
      <section className="section-breath bg-background">
        <div className="container-page">
          <ScrollStatement>
            Care that listens first, then considers what will help.
          </ScrollStatement>
        </div>
      </section>

      {/* Meet Dr Inga — asymmetric split */}
      <RevealSection className="section-breath bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <FadeIn className="lg:col-span-5 lg:col-start-1">
              <InkBloom className="media-rounded aspect-[3/4] max-w-sm lg:max-w-none bg-background">
                <img
                  src={leadPractitioner}
                  alt="Dr Inga Taganova"
                  width={768}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </InkBloom>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <p className="font-serif italic text-[15px] text-brand-accent-text mb-4">
                Your doctor
              </p>
              <LineReveal className="text-foreground mb-6" style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.75rem)" }}>
                Meet Dr Inga
              </LineReveal>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-4 max-w-xl">
                From skin and intimate health to menopause and longevity, led by Dr Inga Taganova, a
                GP with a background in gynaecology.
              </p>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-4 max-w-xl">
                She takes time to understand what has changed, then builds a plan grounded in
                clinical judgement and natural-looking results.
              </p>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-8 max-w-xl">
                She sees every patient herself. Consultations and treatments take place at our new
                clinic at Belsyre Court, in the centre of Oxford.
              </p>
              <Link href="/about" className="editorial-link text-sm font-medium">
                About Dr Inga
              </Link>
            </FadeIn>
          </div>
        </div>
      </RevealSection>

      {/* Service areas — staggered editorial plates, no cards */}
      <RevealSection className="section-breath bg-background">
        <div className="container-wide">
          <FadeIn className="max-w-2xl mb-14 md:mb-20">
            <p className="font-serif italic text-[15px] text-brand-accent-text mb-4">
              How we can help
            </p>
            <LineReveal
              className="text-foreground"
              style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.75rem)" }}
            >
              Start from the change you notice most
            </LineReveal>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
            {serviceAreas.map((area, i) => {
              const treatmentLinks =
                i === 0
                  ? featuredTreatments.womensHealth
                  : i === 1
                    ? featuredTreatments.skin
                    : featuredTreatments.body;
              return (
                <FadeIn
                  key={area.href}
                  delay={i * 0.12}
                  className={i === 1 ? "md:mt-12" : i === 2 ? "md:mt-6" : ""}
                >
                  <div className="flex h-full flex-col">
                    <Link href={area.href} className="group block">
                      <InkBloom className="media-rounded mb-6">
                        <ParallaxImage src={area.image} alt="" className="aspect-[4/5]" />
                      </InkBloom>
                      <h3
                        className="text-primary mb-3 tracking-tight"
                        style={{ fontSize: "clamp(1.35rem, 1.5vw, 1.6rem)" }}
                      >
                        {area.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-[36ch]">
                        {area.body}
                      </p>
                      <span className="editorial-link text-sm font-medium">Learn more</span>
                    </Link>
                    <div className="hairline-y mt-6 pt-5">
                      <ul className="space-y-2.5">
                        {treatmentLinks.map((treatment) => (
                          <li key={treatment.href}>
                            <Link
                              href={treatment.href}
                              className="editorial-link text-sm text-muted-foreground"
                            >
                              {treatment.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </RevealSection>

      <PatientJourney />

      <SupplierLogos />

      <ClinicMoveNote />

      {/* Gift vouchers: quiet mention */}
      <RevealSection className="section-breath bg-background">
        <div className="container-page">
          <FadeIn className="max-w-xl mx-auto text-center">
            <p className="font-serif italic text-[15px] text-brand-accent-text mb-4">
              For someone you care for
            </p>
            <LineReveal
              className="text-foreground mb-5"
              style={{ fontSize: "clamp(1.75rem, 2.4vw, 2.5rem)" }}
            >
              Gift vouchers
            </LineReveal>
            <p className="text-[15px] text-muted-foreground leading-relaxed mb-8">
              A consultation with Dr Inga, or credit towards consultations and treatments at
              The Oxford Wellness Doctor.
            </p>
            <Link href="/gift-vouchers" className="editorial-link text-sm font-medium">
              View gift vouchers
            </Link>
          </FadeIn>
        </div>
      </RevealSection>

      {/* Final CTA — one navy invitation band */}
      <RevealSection className="section-breath bg-primary text-primary-foreground">
        <div className="container-page text-center">
          <div className="max-w-2xl mx-auto">
            <FadeIn>
              <h2
                className="text-primary-foreground mb-5"
                style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.75rem)" }}
              >
                When you are ready
              </h2>
              <p className="text-primary-foreground/75 text-[15px] mb-10 leading-relaxed">
                Book a consultation with Dr Inga, or look through treatments and fees first.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/book">
                  <Button className="rounded-[3px] bg-[#F5ECDC] text-primary hover:bg-[#F5ECDC]/90 px-8 h-11 text-sm font-medium border-0">
                    Book consultation
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button
                    variant="outline"
                    className="rounded-[3px] bg-transparent border border-[#F5ECDC]/40 text-[#F5ECDC] hover:bg-[#F5ECDC]/10 px-8 h-11 text-sm w-full sm:w-auto"
                  >
                    Prices &amp; booking
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
