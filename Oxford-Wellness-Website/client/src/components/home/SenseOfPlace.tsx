import { useRef } from "react";
import { Link } from "wouter";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import PigmentImage from "@/components/home/watercolour/PigmentImage";
import { FocusLines, useFocusPull } from "@/components/home/focusPull";

export default function SenseOfPlace() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useFocusPull<HTMLDivElement>();
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const exteriorY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [30, -30]);
  const interiorY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [60, -20]);

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28" aria-labelledby="place-heading">
      <div className="container-wide grid items-center gap-14 lg:grid-cols-12 lg:gap-0">
        <div className="relative pb-[32%] lg:col-span-7 lg:pb-[28%]">
          <PigmentImage
            src="/images/home/belsyre-exterior-1024.webp"
            alt="Watercolour of Belsyre Court on Woodstock Road, Oxford"
            width={1024}
            height={682}
            duration={2800}
            origin={[0.45, 0.55]}
            seed={11}
            className="w-[88%] lg:w-[80%]"
            style={{ y: exteriorY }}
          />
          <PigmentImage
            src="/images/home/belsyre-interior-1024.webp"
            alt="Watercolour of the consulting room at Belsyre Court"
            width={1024}
            height={682}
            delay={900}
            duration={2600}
            origin={[0.5, 0.5]}
            seed={13}
            className="!absolute bottom-0 right-0 w-[52%] lg:w-[46%]"
            style={{ y: interiorY }}
          />
        </div>

        <div ref={textRef} className="focus-pull lg:col-span-4 lg:col-start-9">
          <p className="font-serif text-[19px] italic text-primary/70">
            <span className="focus-line">Where to find us</span>
          </p>
          <h2 id="place-heading" className="home-display mt-3 text-[2.4rem] text-primary md:text-[3rem]">
            <FocusLines from={1} lines={["Belsyre Court,", <em key="road">Woodstock Road</em>]} />
          </h2>
          <p className="mt-6 text-[15px] leading-[1.8] text-muted-foreground">
            A private clinic in North Oxford, a short walk from St Giles&apos; and the centre of
            the city. Appointments are unhurried, and every one is with Dr Inga herself.
          </p>

          <div className="ink-rule mt-8" />
          <dl className="mt-6 grid gap-5 text-[14px] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <dt className="font-serif text-[17px] italic text-primary/70">Address</dt>
              <dd className="mt-1 leading-relaxed text-primary">
                Belsyre Court
                <br />
                57 Woodstock Road
                <br />
                Oxford OX2 6HJ
              </dd>
            </div>
            <div>
              <dt className="font-serif text-[17px] italic text-primary/70">Open</dt>
              <dd className="mt-1 leading-relaxed text-primary">
                Monday, Thursday to Sunday
                <br />
                9:00 to 19:00
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-[13.5px] leading-relaxed text-muted-foreground">
            Free short-stay parking on Bevington Road, beside the clinic, and on Winchester Road.
          </p>
          <Link
            href="/contact#parking"
            className="group mt-6 inline-flex items-center gap-3 text-sm font-medium text-primary"
          >
            <span className="underline decoration-primary/25 underline-offset-[6px] transition-colors group-hover:decoration-primary">
              Directions and parking
            </span>
            <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
