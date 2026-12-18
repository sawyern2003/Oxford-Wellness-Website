import { Link } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import InkBloom from "@/components/animations/InkBloom";
import ParallaxImage from "@/components/animations/ParallaxImage";
import { programmes, archivedProgrammes } from "@/data/programmes";
import journeyBotanical480Webp from "@/assets/optimized/journey-botanical-480.webp";
import journeyNotebook480Webp from "@/assets/optimized/journey-notebook-480.webp";
import journeyDoorway480Webp from "@/assets/optimized/journey-doorway-480.webp";

const programmeImage = (id: string) =>
  programmes.find((item) => item.id === id)?.image ??
  archivedProgrammes.find((item) => item.id === id)?.image ??
  "";

const rows = [
  {
    num: "01",
    title: "Women's health",
    body: "Menopause, perimenopause, intimate health and longevity, considered together after an unhurried assessment with Dr Inga.",
    href: "/treatments#womens-health",
    cta: "Women's health assessment, £99",
    ctaHref: "/womens-health-assessment",
    image: programmeImage("intimate-wellness"),
    vignette: journeyBotanical480Webp,
  },
  {
    num: "02",
    title: "Skin",
    body: "Doctor-led skin consultations and regenerative treatments considered for texture, firmness and natural-looking refreshment.",
    href: "/treatments#skin",
    cta: "Skin consultation, £75",
    ctaHref: "/skin-consultation",
    image: programmeImage("skin-health-regeneration"),
    vignette: journeyNotebook480Webp,
  },
  {
    num: "03",
    title: "Weight management",
    body: "In-person, advice-only consultation with Dr Inga. Weight management is considered carefully and without prescription pathways.",
    href: "/treatments/weight-loss-consultation-oxford",
    cta: "Learn more",
    ctaHref: "/treatments/weight-loss-consultation-oxford",
    image: programmeImage("weight-body-confidence"),
    vignette: journeyDoorway480Webp,
  },
];

/**
 * Chapter 4: numbered editorial care index with Estelle-style
 * asymmetric overlapping plates and hairline dividers.
 */
export default function CareIndex() {
  return (
    <section className="editorial-chapter paper-cream">
      <div className="container-wide">
        <FadeIn className="mb-16 max-w-xl md:mb-24">
          <p className="mb-4 font-serif italic text-[15px] text-brand-accent-text">
            How we can help
          </p>
          <h2
            className="text-primary tracking-tight"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)", lineHeight: 1.1 }}
          >
            Start from the change you notice most
          </h2>
        </FadeIn>

        <div className="divide-y divide-[rgba(41,60,86,0.12)] border-y border-[rgba(41,60,86,0.12)]">
          {rows.map((row, i) => {
            const reverse = i % 2 === 1;
            return (
              <FadeIn key={row.num} delay={i * 0.08} className="py-16 md:py-24">
                <div
                  className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
                    reverse ? "" : ""
                  }`}
                >
                  <div
                    className={`lg:col-span-5 ${reverse ? "lg:col-start-8 lg:row-start-1" : ""}`}
                  >
                    <p className="mb-4 font-serif text-sm tabular-nums text-[#7EA4CD]">
                      {row.num}
                    </p>
                    <h3
                      className="mb-5 text-primary tracking-tight"
                      style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)", lineHeight: 1.08 }}
                    >
                      {row.title}
                    </h3>
                    <p className="mb-8 max-w-[42ch] text-[15px] leading-relaxed text-muted-foreground">
                      {row.body}
                    </p>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                      <Link
                        href={row.ctaHref}
                        className="editorial-book-btn inline-flex h-10 w-fit items-center border border-[#293C56] px-5 text-sm font-medium text-[#293C56] transition-colors duration-500 hover:bg-[#293C56] hover:text-[#F5ECDC]"
                      >
                        {row.cta}
                      </Link>
                      <Link href={row.href} className="editorial-link text-sm font-medium">
                        Explore
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`relative lg:col-span-6 ${
                      reverse ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7"
                    }`}
                  >
                    <div
                      data-cursor-label="Explore"
                      className="relative z-[1] aspect-[4/5] max-w-md lg:max-w-none"
                    >
                      <InkBloom className="h-full w-full overflow-hidden">
                        <ParallaxImage src={row.image} alt="" className="h-full w-full" />
                      </InkBloom>
                    </div>
                    <img
                      src={row.vignette}
                      alt=""
                      aria-hidden
                      width={200}
                      height={160}
                      className={`pointer-events-none absolute z-[2] w-28 opacity-80 md:w-36 ${
                        reverse
                          ? "-bottom-6 -left-4 md:-left-10"
                          : "-bottom-6 -right-4 md:-right-10"
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
