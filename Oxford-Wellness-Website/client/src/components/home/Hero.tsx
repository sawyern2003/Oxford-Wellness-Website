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
 * Editorial split hero: cream copy panel left, current portrait right.
 * Care line below stays as the next homepage section.
 */
export default function Hero() {
  return (
    <>
      <section className="relative bg-background pt-20 md:pt-24 overflow-hidden">
        <div className="grid items-center lg:grid-cols-2">
          {/* Copy panel — first on mobile so eyebrow/H1/CTAs sit above the fold */}
          <div className="order-1 lg:order-1 flex flex-col justify-center px-6 sm:px-10 lg:px-14 xl:px-20 py-10 lg:py-16">
            <div className="max-w-xl">
              <p className="flex items-center gap-3 text-[13px] text-muted-foreground mb-6 md:mb-8">
                <span
                  className="block h-px w-8 shrink-0 bg-primary/40"
                  aria-hidden="true"
                />
                <span>Private GP clinic for women</span>
              </p>

              <h1 className="text-primary tracking-tight text-balance text-[2.35rem] sm:text-[2.85rem] lg:text-[3.65rem] xl:text-[4.25rem] leading-[1.12] mb-5 lg:mb-7">
                Feel your best, inside and out
              </h1>

              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed text-pretty mb-8 lg:mb-10 max-w-md">
                Women's health with Dr Inga Taganova, a GP with a background in gynaecology, in
                North Oxford.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href="/womens-health-assessment"
                  data-testid="hero-womens-health-assessment-btn"
                  className="js-book-cta w-full sm:w-auto"
                >
                  <Button className="h-11 w-full rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto">
                    Women's health assessment, £99
                  </Button>
                </Link>
                <Link
                  href="/skin-consultation"
                  data-testid="hero-skin-consultation-btn"
                  className="js-book-cta w-full sm:w-auto"
                >
                  <Button className="h-11 w-full rounded-full border border-primary/30 bg-transparent px-6 text-sm font-medium text-primary hover:bg-primary/5 sm:w-auto">
                    Skin consultation, £75
                  </Button>
                </Link>
              </div>
              <p className="mt-4">
                <Link
                  href="/treatments"
                  className="text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                >
                  See all treatments
                </Link>
              </p>
            </div>
          </div>

          {/* Portrait — below copy on mobile */}
          <div className="order-2 lg:order-2 relative bg-background">
            <div className="media-rounded relative mx-auto h-[48vh] max-h-[420px] w-full sm:h-[52vh] sm:max-h-[480px] lg:h-[min(68vh,620px)] lg:max-h-[620px]">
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

              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 max-w-[14rem] rounded-sm bg-white px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-primary leading-snug">Belsyre Court</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                  57 Woodstock Road, Oxford
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care line: sprig → centred Cormorant typewriter. */}
      <section
        className="bg-background pt-6 md:pt-8 pb-16 md:pb-20"
        aria-label="Doctor-led care"
      >
        <div className="container-wide flex flex-col items-center text-center">
          <div className="flex flex-col items-center mb-4 md:mb-5" aria-hidden="true">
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
