import { Link } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import InkBloom from "@/components/animations/InkBloom";
import leadPractitioner from "@assets/dr-inga-taganova-portrait.jpg";
import drRichardWc from "@/assets/dr-richard-sawyer-watercolour.jpg";
import nicholasWc from "@/assets/nicholas-sawyer-watercolour.jpg";
import belsyreExterior from "@/assets/belsyre-court-exterior.jpg";
import belsyreInterior from "@/assets/belsyre-court-interior.jpg";

/**
 * Chapter 6: Estelle Manor-style asymmetric About Us editorial gallery.
 * Keeps Nicholas's About Us people + Belsyre Court imagery.
 */
export default function AboutGallery() {
  return (
    <section className="editorial-chapter paper-cream">
      <div className="container-wide">
        <FadeIn className="mb-16 max-w-xl md:mb-24">
          <p className="mb-4 font-serif italic text-[15px] text-brand-accent-text">About us</p>
          <h2
            className="text-primary tracking-tight"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)", lineHeight: 1.1 }}
          >
            The people behind the clinic
          </h2>
        </FadeIn>

        {/* Dr Inga diptych */}
        <FadeIn className="mb-24 grid items-end gap-8 lg:mb-32 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-7">
            <InkBloom className="aspect-[4/5] overflow-hidden md:aspect-[5/6]">
              <img
                src={leadPractitioner}
                alt="Dr Inga Taganova"
                width={768}
                height={1024}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </InkBloom>
            <img
              src={belsyreInterior}
              alt=""
              aria-hidden
              width={420}
              height={280}
              className="absolute -bottom-8 -right-4 hidden w-[42%] max-w-[280px] object-cover shadow-none md:block lg:-right-8"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pb-16">
            <p className="mb-3 font-serif italic text-[15px] text-brand-accent-text">Your doctor</p>
            <h3
              className="mb-5 text-primary"
              style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.5rem)" }}
            >
              Dr Inga Taganova
            </h3>
            <p className="mb-4 max-w-[36ch] text-[15px] leading-relaxed text-muted-foreground">
              A GP with a background in gynaecology. She sees every patient herself at Belsyre
              Court, taking time to understand what has changed before considering treatment.
            </p>
            <Link href="/about" className="editorial-link text-sm font-medium">
              About Dr Inga
            </Link>
          </div>
        </FadeIn>

        {/* Richard + Nicholas + Belsyre */}
        <div className="grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          <FadeIn delay={0.05}>
            <InkBloom className="mb-5 aspect-[4/3] overflow-hidden">
              <img
                src={drRichardWc}
                alt="Dr Richard Sawyer"
                width={640}
                height={480}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </InkBloom>
            <h3 className="mb-2 text-xl text-primary">Dr Richard Sawyer</h3>
            <p className="max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              Consultant in Anaesthesia and Pain Medicine. Chronic pain care in the same Oxford
              building.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="md:mt-16">
            <InkBloom className="mb-5 aspect-[4/3] overflow-hidden">
              <img
                src={nicholasWc}
                alt="Nicholas Sawyer"
                width={640}
                height={480}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </InkBloom>
            <h3 className="mb-2 text-xl text-primary">Nicholas Sawyer</h3>
            <p className="max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              Clinic founder. The painted line, watercolours and careful detail of this place.
            </p>
          </FadeIn>

          <FadeIn delay={0.18} className="md:mt-8">
            <InkBloom className="mb-5 aspect-[4/3] overflow-hidden">
              <img
                src={belsyreExterior}
                alt="Belsyre Court"
                width={640}
                height={427}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </InkBloom>
            <h3 className="mb-2 text-xl text-primary">Belsyre Court</h3>
            <p className="max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              57 Woodstock Road, Oxford OX2 6HJ. Our clinic in the centre of Oxford.
            </p>
            <Link href="/contact#parking" className="editorial-link mt-3 inline-block text-sm font-medium">
              Directions and parking
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
