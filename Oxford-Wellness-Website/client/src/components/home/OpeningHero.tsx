import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { heroImage } from "@/components/home/heroImage";
import LineReveal from "@/components/animations/LineReveal";
import { easeReveal, MOTION } from "@/lib/motion";

/**
 * Chapter 1: full-viewport atmospheric opening on warm paper.
 * Unframed Dr Inga watercolour with gentle parallax + monumental headline.
 */
export default function OpeningHero() {
  const reduced = useReducedMotion();
  const plateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const plate = plateRef.current;
    if (!plate) return;

    let raf = 0;
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      plate.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const { innerWidth: w, innerHeight: h } = window;
      tx = ((e.clientX / w) - 0.5) * 18;
      ty = ((e.clientY / h) - 0.5) * 12;
    };

    const onScroll = () => {
      ty = window.scrollY * -0.04;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden paper-cream pt-24 pb-16 lg:pt-28">
      <div className="wash-mist" aria-hidden />

      <div className="relative z-[1] container-wide grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 xl:col-span-5">
          <motion.p
            className="mb-6 font-serif italic text-[15px] text-brand-accent-text md:mb-8 md:text-base"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: easeReveal }}
          >
            Private GP clinic for women
          </motion.p>

          <LineReveal
            as="h1"
            force
            className="mb-6 text-primary text-balance md:mb-8"
            style={{
              fontSize: "clamp(3.25rem, 6.5vw, 6.25rem)",
              lineHeight: 0.98,
              letterSpacing: "-0.025em",
              fontWeight: 400,
            }}
          >
            Feel your best, inside and out.
          </LineReveal>

          <motion.p
            className="mb-8 max-w-[28rem] text-[15px] leading-relaxed text-muted-foreground md:mb-10 md:text-base"
            initial={reduced ? false : { opacity: 0, y: MOTION.revealY }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              opacity: { duration: MOTION.opacityDuration, delay: 0.35, ease: "linear" },
              y: { duration: MOTION.transformDuration, delay: 0.35, ease: easeReveal },
            }}
          >
            Women&apos;s health with Dr Inga Taganova, a GP with a background in gynaecology, in
            North Oxford.
          </motion.p>

          <motion.div
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.55, ease: "linear" }}
          >
            <Link
              href="/book"
              data-testid="hero-book-btn"
              className="js-book-cta editorial-book-btn inline-flex h-11 items-center justify-center border border-[#293C56] px-7 text-sm font-medium text-[#293C56] transition-colors duration-500 hover:bg-[#293C56] hover:text-[#F5ECDC]"
            >
              Book a consultation
            </Link>
            <Link href="/treatments" className="editorial-link text-sm font-medium">
              Explore treatments
            </Link>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-7">
          <div
            ref={plateRef}
            className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-4 lg:max-w-lg xl:max-w-xl"
            data-cursor-label="Explore"
          >
            <picture>
              <source type="image/avif" srcSet={heroImage.avifSrcSet} sizes={heroImage.sizes} />
              <source type="image/webp" srcSet={heroImage.webpSrcSet} sizes={heroImage.sizes} />
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                className="h-auto w-full mix-blend-multiply"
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
          <p className="mt-4 text-center text-[13px] text-muted-foreground lg:text-right lg:pr-8">
            Belsyre Court, 57 Woodstock Road, Oxford
          </p>
        </div>
      </div>

      <div className="relative z-[1] mt-10 flex justify-center pb-2 lg:mt-6" aria-hidden>
        <div className="scroll-cue text-center">
          <span className="text-[13px] text-muted-foreground">Scroll to explore</span>
          <span className="scroll-cue__line mx-auto w-28" />
        </div>
      </div>
    </section>
  );
}
