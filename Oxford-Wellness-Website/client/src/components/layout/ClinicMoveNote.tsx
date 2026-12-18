import { Link } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import ClinicLocationPictures from "@/components/layout/ClinicLocationPictures";

export default function ClinicMoveNote() {
  return (
    <section className="section-breath bg-background">
      <div className="container-page">
        <FadeIn>
          <div className="hairline-y pt-10 md:pt-12">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
              <div>
                <p className="font-serif italic text-[15px] text-brand-accent-text mb-4">
                  New clinic space
                </p>
                <h2
                  className="text-foreground tracking-tight mb-5"
                  style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.75rem)" }}
                >
                  Now at Belsyre Court
                </h2>
                <p className="text-[15px] text-muted-foreground leading-relaxed max-w-xl">
                  We have recently moved into a new clinic in the centre of Oxford, Woodstock Road, a short walk from St Giles&apos;.
                </p>
                <p className="mt-6 text-sm text-foreground font-medium">Belsyre Court</p>
                <p className="text-sm text-muted-foreground">57 Woodstock Rd, Oxford OX2 6HJ</p>
                <Link href="/contact#parking" className="editorial-link inline-block mt-5 text-sm font-medium">
                  Directions and parking
                </Link>
              </div>
              <ClinicLocationPictures />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
