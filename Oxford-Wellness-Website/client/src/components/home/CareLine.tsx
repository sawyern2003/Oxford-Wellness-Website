import Flourish from "@/components/home/Flourish";
import TypewriterPhrase from "@/components/animations/TypewriterPhrase";
import journeyBotanical320Avif from "@/assets/optimized/journey-botanical-320.avif";
import journeyBotanical320Webp from "@/assets/optimized/journey-botanical-320.webp";
import journeyBotanical480Avif from "@/assets/optimized/journey-botanical-480.avif";
import journeyBotanical480Webp from "@/assets/optimized/journey-botanical-480.webp";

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
 * Nicholas's signature care line: painted flourish, botanical sprig,
 * and rotating Cormorant typewriter phrases. Kept from 67f479b.
 */
export default function CareLine() {
  return (
    <section
      className="paper-cream editorial-chapter"
      aria-label="Doctor-led care"
    >
      <div className="container-wide flex flex-col items-center text-center">
        <div className="mb-5 flex flex-col items-center md:mb-6" aria-hidden="true">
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
              className="h-auto w-[90px] sm:w-[110px]"
            />
          </picture>
        </div>

        <p
          className="flex w-[min(100%,95vw)] max-w-none flex-col items-center gap-1 leading-[1.15] tracking-tight text-primary"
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
  );
}
