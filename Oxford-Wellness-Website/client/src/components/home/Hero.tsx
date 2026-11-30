import { Link } from "wouter";
import TypewriterPhrase from "@/components/animations/TypewriterPhrase";
import Flourish from "@/components/home/Flourish";
import { heroImage } from "@/components/home/heroImage";
import journeyBotanical320Avif from "@/assets/optimized/journey-botanical-320.avif";
import journeyBotanical320Webp from "@/assets/optimized/journey-botanical-320.webp";
import journeyBotanical480Avif from "@/assets/optimized/journey-botanical-480.avif";
import journeyBotanical480Webp from "@/assets/optimized/journey-botanical-480.webp";
import { Button } from "@/components/ui/button";
import { whatsappHref, CONSULTATION_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

const HERO_CARE_PREFIX = "Doctor-led care for";
const heroPhrases = [
  "skin changes",
  "intimate wellness",
  "body confidence",
  "fatigue",
  "hormone changes",
  "symptoms of menopause",
];

const WHATSAPP_HREF = whatsappHref(CONSULTATION_WHATSAPP_MESSAGE);

/**
 * Editorial split hero: cream copy panel left, current portrait right.
 * Care line below stays as the next homepage section.
 */
export default function Hero() {
  return (
    <>
      <section className="relative bg-background pt-20 md:pt-24 overflow-hidden">
        <div className="grid lg:grid-cols-2 lg:min-h-[min(88vh,820px)] lg:items-stretch">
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
                Unhurried medicine for women, on{" "}
                <em className="italic font-normal">Woodstock Road</em>
              </h1>

              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed text-pretty mb-8 lg:mb-10 max-w-md">
                Appointments with Dr Inga Taganova, GP, for the menopause, intimate health, skin and
                long-term health. Belsyre Court, 57 Woodstock Road.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Link href="/book" data-testid="hero-book-consultation-btn" className="js-book-cta">
                  <Button className="w-full sm:w-auto h-11 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                    Book a consultation
                  </Button>
                </Link>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="js-whatsapp-cta"
                >
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto h-11 rounded-full border-primary/30 bg-transparent px-7 text-sm font-medium text-primary hover:bg-primary/5"
                  >
                    Message us on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Portrait — below copy on mobile */}
          <div className="order-2 lg:order-2 relative bg-background">
            <div className="relative h-[48vh] max-h-[420px] sm:h-[52vh] sm:max-h-[480px] lg:h-full lg:max-h-none lg:min-h-[min(88vh,820px)] overflow-hidden">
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

      {/*
        Care line: flourish → sprig → centred Cormorant typewriter.
        Unchanged from the previous homepage rhythm.
      */}
      <section
        className="bg-background pt-16 md:pt-20 pb-20 md:pb-28"
        aria-label="Doctor-led care"
      >
        <div className="container-wide flex flex-col items-center text-center">
          <div className="flex flex-col items-center mb-7 md:mb-9" aria-hidden="true">
            <Flourish />
            <picture className="mt-12 md:mt-[4.5rem]">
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
              fontFamily:
                '"Cormorant Garamond", "Cormorant Garamond Fallback", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(1.55rem, 0.55rem + 4.4vw, 3.75rem)",
            }}
          >
            <span className="block">{HERO_CARE_PREFIX}</span>
            <TypewriterPhrase
              phrases={heroPhrases}
              className="relative block whitespace-nowrap text-brand-accent-text"
            />
          </p>
        </div>
      </section>
    </>
  );
}
