import { useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Linkedin } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import BioDisclosure from "@/components/about/BioDisclosure";
import PaperImage from "@/components/media/PaperImage";
import { BOOKING_HREF } from "@/lib/booking";
import { SHOW_PAIN_DOCTOR } from "@/lib/brand";
import "./clinic-folio.css";
import richardWatercolour from "@/assets/dr-richard-sawyer-watercolour.jpg";
import nicholas from "@/assets/nicholas-sawyer-watercolour.jpg";
import hosted from "@/assets/hosted-aesthetics-2026.jpg";

const ingaInterests = ["Menopause care", "Intimate health", "Skin", "Healthy ageing"];

const richardInterests = ["Chronic pain", "Back and spinal pain", "Nerve pain", "Complex pain"];

function Interests({ items }: { items: string[] }) {
  return (
    <ul className="flex max-w-[40rem] flex-wrap gap-x-8 gap-y-2">
      {items.map((label) => (
        <li key={label} className="text-[15px] text-primary">
          {label}
        </li>
      ))}
    </ul>
  );
}

function HostedCarousel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [front, setFront] = useState(0);
  const [busy, setBusy] = useState(false);

  function flick() {
    if (busy) return;
    setBusy(true);
    videoRef.current?.pause();
    setFront((value) => (value === 0 ? 1 : 0));
    window.setTimeout(() => setBusy(false), 560);
  }

  function pose(index: number) {
    if (index === front) {
      return "z-20 translate-x-0 translate-y-0 rotate-0 scale-100";
    }
    return "z-10 translate-x-5 translate-y-3 rotate-[5deg] scale-[0.96]";
  }

  const control =
    "grid size-11 place-items-center border-b border-primary/35 text-primary transition-colors hover:border-primary";

  return (
    <div
      className="mx-auto w-full max-w-[22rem] lg:mx-0"
      role="region"
      aria-roledescription="carousel"
      aria-label="Hosted Aesthetics, Malta 2026"
    >
      <div className="pr-8 pb-6">
        <div className="relative aspect-[9/16] w-full">
          {[0, 1].map((index) => {
            const isFront = index === front;
            return (
              <div
                key={index}
                className={`absolute inset-0 overflow-hidden border-[6px] border-card bg-foreground shadow-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${pose(index)} ${isFront ? "" : "pointer-events-none"}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of 2`}
                aria-hidden={!isFront}
                inert={!isFront}
              >
                {index === 0 ? (
                  <video
                    ref={videoRef}
                    controls
                    playsInline
                    preload="metadata"
                    poster="/hosted-malta-2026-poster.jpg"
                    aria-label="Dr Inga and Nicholas at Hosted Aesthetics, Malta"
                    className="aspect-[9/16] h-full w-full object-contain focus-visible:outline-none"
                  >
                    <source src="/hosted-malta-2026.mp4" type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={hosted}
                    alt="Dr Inga Taganova and Nicholas Sawyer at the Hosted Aesthetics evening in Malta"
                    width={682}
                    height={1024}
                    draggable={false}
                    className="aspect-[9/16] h-full w-full select-none object-cover object-[center_18%]"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 pr-8">
        <p className="text-sm text-muted-foreground">Hosted Aesthetics, Malta 2026</p>
        <div className="flex items-center gap-2">
          <button type="button" className={control} onClick={flick} aria-label="Previous">
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button type="button" className={control} onClick={flick} aria-label="Next">
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

const prose = "text-[15px] md:text-base leading-[1.75] text-muted-foreground";
const lead = "font-serif text-[1.6rem] leading-[1.3] text-primary md:text-[1.85rem]";
const kicker = "text-sm font-medium text-muted-foreground";

export default function About() {
  useBreadcrumbSchema([{ name: "About the practice", path: "/about" }]);
  useSEO({
    title: "About the Practice | The Oxford Wellness Doctor",
    description:
      "An independent, family-run medical practice in Oxford, bringing together women's health, aesthetic medicine, healthy ageing and specialist pain care.",
    canonical: "https://www.theoxfordwellnessdoctor.com/about",
  });

  return (
    <div className="home-paper clinic-folio folio-team">
      <section className="container-page" aria-labelledby="about-inga-heading">
        <div className="folio-founder">
          <header>
            <h1 id="about-inga-heading">
              Dr Inga <em>Taganova</em>
            </h1>
            <p className="mt-3 text-sm font-medium">Founder &amp; General Practitioner</p>
          </header>
          <img
            src="/images/home/inga-watercolour-760.webp"
            alt="Watercolour portrait of Dr Inga Taganova at her desk"
            width={760}
            height={1142}
            fetchPriority="high"
            className="folio-plate"
          />
          <div>
            <blockquote className="font-serif italic">
              &ldquo;My approach has always been to look beyond individual symptoms and understand how everything fits
              together.&rdquo;
            </blockquote>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-sm font-medium md:justify-start">
              <Link href={BOOKING_HREF} className="js-book-cta clinic-action">
                Book with Dr Inga
              </Link>
              <Link href="/treatments" className="clinic-link">
                Explore treatments
              </Link>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              MRCGP · Trained in Obstetrics &amp; Gynaecology · GMC No. 4727817
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[44rem] space-y-5 md:mt-20">
          <p className={lead}>
            Dr Inga Taganova is a GP with a background in gynaecology, with over 30 years of medical experience
            and a longstanding interest in women&apos;s health.
          </p>
          <p className={prose}>
            She founded The Oxford Wellness Doctor to bring together medical expertise, aesthetic medicine and a
            thoughtful approach to wellbeing, helping patients feel their best, inside and out.
          </p>
          <p className={prose}>
            She continues to practise as a GP alongside the clinic and sees every patient personally. Her approach
            recognises that how we look, how we feel and our overall health are closely connected.
          </p>

          <BioDisclosure title="Clinical interests" openOnDesktop className="border-t border-primary/20 pt-5">
            <Interests items={ingaInterests} />
          </BioDisclosure>
        </div>
      </section>

      <section aria-labelledby="about-richard-heading">
        <div className="container-wide grid items-start gap-6 lg:grid-cols-12 lg:gap-x-12">
          <PaperImage
            src={richardWatercolour}
            alt="Watercolour portrait of Dr Richard Sawyer at his desk"
            width={1024}
            height={853}
            loading="lazy"
            className="folio-plate mx-auto w-full max-w-[32rem] lg:sticky lg:top-32 lg:order-2 lg:col-span-6 lg:col-start-7 lg:max-w-none"
          />
          <div className="lg:order-1 lg:col-span-6">
            <p className={kicker}>Specialist pain care</p>
            <h2 id="about-richard-heading" className="mt-3">
              Dr Richard <em>Sawyer</em>
            </h2>
            <div className="mt-2 flex items-center gap-3">
              <p className="text-sm font-medium text-primary">Consultant in Anaesthesia &amp; Pain Medicine</p>
              <a
                href="https://www.linkedin.com/in/richard-sawyer-1a42a119"
                target="_blank"
                rel="noreferrer"
                aria-label="Dr Richard Sawyer on LinkedIn"
                className="inline-flex size-10 shrink-0 items-center justify-center text-primary hover:text-secondary"
              >
                <Linkedin aria-hidden size={18} strokeWidth={1.75} />
              </a>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              MB BCh · FRCA · FIPP · FFPMRCA · LLM · GMC No. 03640384
            </p>

            <div className="mt-6 max-w-[36rem] space-y-5">
              <p className={lead}>
                Consultant at Oxford University Hospitals with over 30 years in pain medicine. He has worked as a
                consultant since 2002, including as Clinical Lead in Plymouth, and joined Oxford in 2013.
              </p>
              <p className={prose}>
                He qualified MB BCh at the University of the Witwatersrand and is a Fellow of both the Royal College of
                Anaesthetists and the Faculty of Pain Medicine. He also holds the Fellowship of Interventional Pain
                Practice and an LLM in Medical Law, and has been a member of the International Association for the Study
                of Pain for over 30 years.
              </p>
              <p className={prose}>
                He provides specialist assessment and management of persistent pain through The Oxford Pain Doctor, with
                consultations at Belsyre Court.
              </p>
            </div>

            <div className="mt-8 flex flex-col items-start gap-5">
              <BioDisclosure title="Clinical interests" openOnDesktop>
                <Interests items={richardInterests} />
              </BioDisclosure>
              {SHOW_PAIN_DOCTOR ? (
                <Link
                  href="/oxford-pain-doctor"
                  className="text-sm font-medium text-primary underline-offset-4 hover:text-secondary hover:underline"
                >
                  Explore The Oxford Pain Doctor →
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-nicholas-heading">
        <div className="container-wide grid items-center gap-6 lg:grid-cols-12 lg:gap-x-12">
          <PaperImage
            src={nicholas}
            alt="Watercolour portrait of Nicholas Sawyer"
            width={1024}
            height={853}
            loading="lazy"
            className="folio-plate mx-auto w-full max-w-[32rem] lg:col-span-6 lg:max-w-none"
          />
          <div className="lg:col-span-5 lg:col-start-8">
            <p className={kicker}>Strategy &amp; development</p>
            <h2 id="about-nicholas-heading" className="mt-3">
              Nicholas <em>Sawyer</em>
            </h2>
            <div className="mt-2 flex items-center gap-3">
              <p className="text-sm font-medium text-primary">Director, strategy &amp; development</p>
              <a
                href="https://www.linkedin.com/in/nicholassawyer"
                target="_blank"
                rel="noreferrer"
                aria-label="Nicholas Sawyer on LinkedIn"
                className="inline-flex size-10 shrink-0 items-center justify-center text-primary hover:text-secondary"
              >
                <Linkedin aria-hidden size={18} strokeWidth={1.75} />
              </a>
            </div>

            <p className={`mt-6 max-w-[34rem] ${lead}`}>
              He leads the clinic&apos;s development, patient experience and technology. His role is non-clinical.
            </p>

            <BioDisclosure title="Background" className="mt-8">
              <p className={`max-w-[34rem] ${prose}`}>
                Nicholas is currently studying for a Master&apos;s in Management at London Business School and holds a
                BSc from the London School of Economics. His professional experience includes investment banking at UBS
                and Lincoln International, as well as experience at the Bank of England.
              </p>
            </BioDisclosure>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-family-heading">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-6">
            <h2 id="about-family-heading" className="max-w-[15ch]">
              A family business, <em>built together.</em>
            </h2>
            <div className={`mt-6 max-w-[36rem] space-y-5 ${prose}`}>
              <p>
                At The Oxford Wellness Doctor, we share a curiosity about new ideas and a commitment to continually
                developing our approach to health and wellbeing.
              </p>
              <p>
                We regularly explore developments in women&apos;s health, aesthetics and wellness, attending events such
                as{" "}
                <a
                  href="https://hostedaesthetics.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="clinic-link text-primary"
                >
                  Hosted Aesthetics
                </a>{" "}
                to exchange ideas with other clinicians and discover new techniques and innovations.
              </p>
              <p>
                In 2026, Dr Inga and Nicholas were selected from a high volume of applications to attend Hosted
                Aesthetics in Malta.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <HostedCarousel />
          </div>
        </div>
      </section>

      <section className="container-page text-center" aria-labelledby="about-oxford-heading">
        <img
          src="/images/visit/oxford.webp"
          alt="Watercolour of the Oxford skyline"
          width={1024}
          height={576}
          loading="lazy"
          className="folio-plate mx-auto -mb-[5%] w-full max-w-3xl"
        />
        <p className={kicker}>Our Oxford practice</p>
        <h2 id="about-oxford-heading" className="mt-4">
          Belsyre Court, <em>Woodstock Road.</em>
        </h2>
        <address className={`mt-6 not-italic ${prose}`}>57 Woodstock Road, Oxford OX2 6HJ</address>
        <Link
          href="/contact#parking"
          className="mt-2 inline-block text-sm font-medium text-primary underline-offset-4 hover:text-secondary hover:underline"
        >
          Directions and parking →
        </Link>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-primary">
          <Link href={BOOKING_HREF} className="js-book-cta clinic-action">
            Book a consultation
          </Link>
          <Link href="/treatments" className="clinic-link">
            Explore treatments
          </Link>
        </div>
      </section>
    </div>
  );
}
