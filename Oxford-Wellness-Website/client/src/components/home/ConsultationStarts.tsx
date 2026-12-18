import { Link } from "wouter";
import FadeIn from "@/components/animations/FadeIn";

/**
 * Chapter 7: hairline-divided consultation starting points (not SaaS cards).
 */
export default function ConsultationStarts() {
  return (
    <section className="editorial-chapter paper-linen">
      <div className="container-page max-w-4xl">
        <FadeIn className="mb-14 text-center md:mb-20">
          <p className="mb-4 font-serif italic text-[15px] text-brand-accent-text">
            Where to begin
          </p>
          <h2
            className="text-primary tracking-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", lineHeight: 1.12 }}
          >
            Consultation starting points
          </h2>
        </FadeIn>

        <div className="grid border-t border-[rgba(41,60,86,0.14)] md:grid-cols-2">
          <FadeIn className="border-b border-[rgba(41,60,86,0.14)] py-12 md:border-b-0 md:border-r md:pr-12 md:py-14">
            <p className="mb-3 font-serif text-sm text-[#7EA4CD]">Women&apos;s health</p>
            <h3
              className="mb-3 text-primary"
              style={{ fontSize: "clamp(1.5rem, 2.4vw, 2rem)" }}
            >
              Women&apos;s Health Assessment
            </h3>
            <p
              className="mb-2 font-serif text-primary"
              style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)" }}
            >
              £99
            </p>
            <p className="mb-8 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
              20 minutes, video or in person. A calm first conversation when you are unsure where to
              begin.
            </p>
            <Link
              href="/womens-health-assessment"
              className="editorial-book-btn inline-flex h-10 items-center border border-[#293C56] px-5 text-sm font-medium text-[#293C56] transition-colors duration-500 hover:bg-[#293C56] hover:text-[#F5ECDC]"
            >
              Book assessment
            </Link>
          </FadeIn>

          <FadeIn delay={0.1} className="border-b border-[rgba(41,60,86,0.14)] py-12 md:border-b-0 md:pl-12 md:py-14">
            <p className="mb-3 font-serif text-sm text-[#7EA4CD]">Skin</p>
            <h3
              className="mb-3 text-primary"
              style={{ fontSize: "clamp(1.5rem, 2.4vw, 2rem)" }}
            >
              Aesthetic &amp; Skin Consultation
            </h3>
            <p
              className="mb-2 font-serif text-primary"
              style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)" }}
            >
              £75
            </p>
            <p className="mb-8 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
              45 minutes, in person. Doctor-led skin assessment before any treatment is considered.
            </p>
            <Link
              href="/skin-consultation"
              className="editorial-book-btn inline-flex h-10 items-center border border-[#293C56] px-5 text-sm font-medium text-[#293C56] transition-colors duration-500 hover:bg-[#293C56] hover:text-[#F5ECDC]"
            >
              Book consultation
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
