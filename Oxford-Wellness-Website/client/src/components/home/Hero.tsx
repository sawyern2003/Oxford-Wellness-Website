import { Link } from "wouter";
import TypewriterPhrase from "@/components/animations/TypewriterPhrase";
import Flourish from "@/components/home/Flourish";
import { heroImage } from "@/components/home/heroImage";
import journeyBotanical320Avif from "@/assets/optimized/journey-botanical-320.avif";
import journeyBotanical320Webp from "@/assets/optimized/journey-botanical-320.webp";
import journeyBotanical480Avif from "@/assets/optimized/journey-botanical-480.avif";
import journeyBotanical480Webp from "@/assets/optimized/journey-botanical-480.webp";
import { Button } from "@/components/ui/button";

const HERO_CARE_PREFIX = "Doctor-led care for";
const heroPhrases = [
  "skin changes",
  "intimate wellness",
  "body confidence",
  "fatigue",
  "hormone changes",
  "symptoms of menopause",
];

/**
 * Editorial opening: cream copy in generous space, unframed watercolour plate
 * with painted edges dissolving into the cream. No address card on the image.
 */
export default function Hero() {
  return (
    <>
      <section className="relative bg-background pt-20 md:pt-24 overflow-hidden">
        <div className="grid items-center lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Copy panel — first on mobile so eyebrow/H1/CTAs sit above the fold */}
          <div className="order-1 lg:order-1 lg:col-span-6 flex flex-col justify-center px-6 sm:px-10 lg:px-14 xl:px-20 py-12 lg:py-20">
            <div className="max-w-xl">
              <p className="font-serif italic text-[15px] md:text-base text-brand-accent-text mb-6 md:mb-8">
                Private GP clinic for women
              </p>

              <h1
                className="text-primary text-balance mb-5 lg:mb-7"
                style={{
                  fontSize: "clamp(2.75rem, 5.2vw, 5rem)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.01em",
                  fontWeight: 400,
                }}
              >
                Feel your best, inside and out
              </h1>

              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed text-pretty mb-8 lg:mb-10 max-w-[34rem]">
                Women's health with Dr Inga Taganova, a GP with a background in gynaecology, in
                North Oxford.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href="/womens-health-assessment"
                  data-testid="hero-womens-health-assessment-btn"
                  className="js-book-cta w-full sm:w-auto"
                >
                  <Button className="h-11 w-full rounded-[3px] bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto">
                    Women's health assessment, £99
                  </Button>
                </Link>
                <Link
                  href="/skin-consultation"
                  data-testid="hero-skin-consultation-btn"
                  className="js-book-cta w-full sm:w-auto"
                >
                  <Button
                    variant="outline"
                    className="h-11 w-full rounded-[3px] border-primary/35 bg-transparent px-6 text-sm font-medium text-primary hover:bg-primary/5 sm:w-auto"
                  >
                    Skin consultation, £75
                  </Button>
                </Link>
              </div>
              <p className="mt-5">
                <Link href="/treatments" className="editorial-link text-sm font-medium">
                  See all treatments
                </Link>
              </p>
            </div>
          </div>

          {/* Watercolour plate — unframed, painted edge dissolves into cream */}
          <div className="order-2 lg:order-2 lg:col-span-6 relative bg-background px-4 sm:px-8 lg:px-6 xl:pr-16 pb-6 lg:pb-10">
            <div className="relative mx-auto h-[48vh] max-h-[440px] w-full sm:h-[52vh] sm:max-h-[520px] lg:h-[min(72vh,640px)] lg:max-h-[640px]">
              <picture>
                <source
                  type="image/avif"
                  srcSet={heroImage.avifSrcSet}
                  sizes={heroImage.sizes}
                />
                <source
                  type="image/webp"
                  srcSet={heroImage.webpSrcSet}
                  sizes={heroImage.sizes}
                />
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={heroImage.width}
                  height={heroImage.height}
                  className="absolute inset-0 h-full w-full mix-blend-multiply"
                  style={{
                    objectFit: heroImage.objectFit,
                    objectPosition: heroImage.objectPosition,
                  }}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>
            <p className="mt-3 text-center lg:text-left text-[13px] text-muted-foreground">
              Belsyre Court, 57 Woodstock Road, Oxford
            </p>
          </div>
        </div>

        <div className="flex justify-center pb-6 md:pb-8" aria-hidden="true">
          <div className="scroll-cue text-center">
            <span className="text-[13px] text-muted-foreground">Scroll to explore</span>
            <span className="scroll-cue__line mx-auto w-24" />
          </div>
        </div>
      </section>

      {/* Care line: sprig → centred Cormorant typewriter. */}
      <section
        className="bg-background pt-8 md:pt-12 pb-20 md:pb-28"
        aria-label="Doctor-led care"
      >
        <div className="container-wide flex flex-col items-center text-center">
          <div className="flex flex-col items-center mb-5 md:mb-6" aria-hidden="true">
            <Flourish />
            <picture className="mt-5 md:mt-6">
              <source
                type="image/avif"
                srcSet={`${journeyBotanical320Avif} 320w, ${journeyBotanical480Avif} 480w`}
                sizes="110px"
              />
              <source
                type="image/webp"
                srcSet={`${journeyBotanical320Webp} 320w, ${journeyBotanical480Webp} 480w`}
                sizes="110px"
              />
              <img
                src={journeyBotanical480Webp}
                alt=""
                width={480}
                height={317}
                loading="lazy"
                decoding="async"
                className="w-[90px] sm:w-[110px] h-auto"
              />
            </picture>
          </div>

          <p
            className="text-primary w-[min(100%,95vw)] max-w-none leading-[1.15] tracking-tight flex flex-col items-center gap-1"
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(1.55rem, 0.55rem + 4.4vw, 3.75rem)",
            }}
          >
            <span className="block">{HERO_CARE_PREFIX}</span>
            <TypewriterPhrase
              phrases={heroPhrases}
              className="relative block whitespace-nowrap italic text-brand-accent-text"
            />
          </p>
        </div>
      </section>
    </>
  );
}
