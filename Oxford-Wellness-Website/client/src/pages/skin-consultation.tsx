import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "wouter";
import { Check, MessageCircle, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ssrJsonLdScripts, useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useCookieBannerOpen } from "@/hooks/useCookieBannerOpen";
import { createFAQPageSchema } from "@/hooks/useJsonLdSchema";
import { useSEO } from "@/hooks/useSEO";
import { serviceLine } from "@/data/assessmentNextSteps";
import { getConsultationBookingUrl } from "@/data/bookingUrls";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import leadPortrait from "@assets/dr-inga-taganova-portrait.jpg";
import consultationPhoto from "@assets/dr-taganova-patient-consultation-oxford-clinic.webp";
import regenerativePhoto from "@/assets/regenerative-medicine-profhilo-skin-booster-oxford.webp";
import morpheusPhoto from "@/assets/treatments/skin-morpheus8.jpg";
import belsyreExterior from "@/assets/belsyre-court-exterior.jpg";
import belsyreInterior from "@/assets/belsyre-court-interior.jpg";

/** Deep-link to Aesthetic & Skin Consultation when Cliniko id exists in bookingUrls. */
const BOOK_HREF = getConsultationBookingUrl("aesthetic-skin");
const WHATSAPP_HREF = whatsappHref(
  "Hi, I'd like to book the £75 Aesthetic and Skin Consultation",
);
const PHONE_HREF = "tel:+447739309380";
const CANONICAL = "https://www.theoxfordwellnessdoctor.com/skin-consultation";
const OG_IMAGE = "https://www.theoxfordwellnessdoctor.com/images/opengraph.png";

/**
 * Genuine patient reviews published on this site / in the repo: none found.
 * Do not invent reviews. When real copy exists, add it below.
 */
const REAL_REVIEWS: { quote: string; attribution: string; source: string }[] = [];

/** Hero treatment strip: catalogue ids only (prices from catalogue.ts / pricing). */
const HERO_TREATMENT_IDS = ["morpheus-full-face", "profhilo", "forma-face"] as const;

type ReasonMedia =
  | { kind: "photo"; src: string; alt: string; width: number; height: number }
  | { kind: "block" };

const REASONS: {
  title: string;
  paragraphs: string[];
  media: ReasonMedia;
}[] = [
  {
    title: "A GP who sees every skin patient herself",
    paragraphs: [
      "Your consultation is with Dr Inga Taganova.",
      "She assesses your skin in person and carries out treatments herself when they are suitable.",
      "You are not passed between practitioners for the medical plan.",
    ],
    media: {
      kind: "photo",
      src: consultationPhoto,
      alt: "Dr Inga Taganova in consultation at The Oxford Wellness Doctor",
      width: 1200,
      height: 800,
    },
  },
  {
    title: "A proper consultation before any treatment",
    paragraphs: [
      "Forty-five minutes gives time to look at your skin, your goals and what is realistic.",
      "Nothing is booked until suitability is clear and you are happy with the plan.",
      "That first step is the Aesthetic and Skin Consultation at £75.",
    ],
    media: { kind: "block" },
  },
  {
    title: "Treatments for firmness, quality and ageing",
    paragraphs: [
      "Depending on what you need, options can include Morpheus8, Profhilo and Forma.",
      "Each is discussed with published clinic fees and what recovery involves.",
      "The aim is natural-looking skin care grounded in clinical judgement.",
    ],
    media: {
      kind: "photo",
      src: morpheusPhoto,
      alt: "Skin treatment care at The Oxford Wellness Doctor in Oxford",
      width: 1200,
      height: 900,
    },
  },
  {
    title: "You leave with a clear recommended next step",
    paragraphs: [
      "After 45 minutes you should know what is worth considering and what can wait.",
      "That may be a treatment appointment, a course plan, or simply time to think it over.",
      "The recommendation is written in plain language so you can decide calmly.",
    ],
    media: {
      kind: "photo",
      src: regenerativePhoto,
      alt: "Skin quality and regenerative treatments at The Oxford Wellness Doctor",
      width: 1200,
      height: 900,
    },
  },
  {
    title: "In person, private and unhurried, in North Oxford",
    paragraphs: [
      "Appointments are face to face at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ.",
      "The clinic is private and quiet. You meet Dr Inga in person.",
      "North Oxford is easy to reach, with time set aside just for you.",
    ],
    media: {
      kind: "photo",
      src: belsyreExterior,
      alt: "Belsyre Court clinic exterior on Woodstock Road, Oxford",
      width: 1200,
      height: 800,
    },
  },
  {
    title: "No obligation and no package selling",
    paragraphs: [
      "The consultation stands on its own at £75 for 45 minutes.",
      "Nothing further is assumed. You are free to stop there, think it over, or book later.",
      "There are no packages pushed in the room.",
    ],
    media: {
      kind: "photo",
      src: belsyreInterior,
      alt: "Private consultation room at Belsyre Court, Oxford",
      width: 1200,
      height: 800,
    },
  },
];

const OFFER_INCLUDES = [
  "A skin assessment with Dr Inga",
  "Time to discuss your goals and concerns",
  "Suitability for Morpheus8, Profhilo or Forma where relevant",
  "Plain facts on what recovery involves for each option",
  "A written skin plan with recommended next steps and priced options",
  "In person at Belsyre Court, North Oxford",
];

const RECOVERY_AT_A_GLANCE = [
  {
    name: "Morpheus8",
    detail: "Redness for a few days is common after treatment.",
  },
  {
    name: "Profhilo",
    detail: "Small bumps at injection sites can last up to a day or two.",
  },
  {
    name: "Forma",
    detail: "Little or no downtime for most people.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is 45 minutes enough?",
    a: "Forty-five minutes is for a focused skin consultation: assessment, goals, suitability and a written plan. If you already know you need a longer women's health discussion, the 60-minute menopause and perimenopause consultation is the better place to start.",
  },
  {
    q: "What does the £75 cover?",
    a: "A skin assessment, a discussion of your goals, whether Morpheus8, Profhilo or Forma may be suitable, what recovery involves for each in plain terms, and a written skin plan with recommended next steps and priced options to take home.",
  },
  {
    q: "Who is it for?",
    a: "Women who want doctor-led skin and ageing care in Oxford, including firmness, texture, quality and related concerns, and who prefer a proper consultation before treatment.",
  },
  {
    q: "What happens next?",
    a: "You leave with a recommended next step. That may be a treatment appointment, a course plan, or time to think it over. There is no obligation to book anything further.",
  },
  {
    q: "Do I need a referral?",
    a: "No. You can book the Aesthetic and Skin Consultation directly.",
  },
  {
    q: "Can I bring someone?",
    a: "Yes. You are welcome to bring a partner, friend or relative if that helps you feel more at ease.",
  },
  {
    q: "Where are you?",
    a: "The Oxford Wellness Doctor is at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ.",
  },
];

const TRUST_ROW = [
  "GP with a background in gynaecology",
  "In person in North Oxford",
  "GMC registered (No. 4727817)",
  "45 minutes, £75",
];

function BookCta({
  id,
  className,
  label = "Book your skin consultation, £75",
  fullWidth = false,
}: {
  id: string;
  className?: string;
  label?: string;
  fullWidth?: boolean;
}) {
  return (
    <a
      id={id}
      href={BOOK_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(fullWidth && "block w-full", className)}
    >
      <Button
        className={cn(
          "h-12 rounded-md bg-[#293C56] px-7 text-[15px] font-medium text-[#F5ECDC] hover:bg-[#293C56]/90",
          fullWidth ? "w-full" : "w-full sm:w-auto",
        )}
      >
        {label}
      </Button>
    </a>
  );
}

function ReasonMedia({
  reason,
  index,
  priority,
}: {
  reason: (typeof REASONS)[number];
  index: number;
  priority?: boolean;
}) {
  if (reason.media.kind === "photo") {
    return (
      <div className="media-rounded bg-[#F5ECDC]">
        <img
          src={reason.media.src}
          alt={reason.media.alt}
          width={reason.media.width}
          height={reason.media.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="aspect-[4/3] h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="media-rounded flex aspect-[4/3] items-center justify-center bg-[#293C56] text-[#F5ECDC]"
      aria-hidden="true"
    >
      <span className="font-[family-name:var(--listicle-display)] text-7xl font-medium tabular-nums md:text-8xl">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

function StickyBookBar() {
  const cookieBannerOpen = useCookieBannerOpen();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (cookieBannerOpen || !show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[45] border-t border-[#293C56]/15 bg-white/95 p-3 backdrop-blur md:hidden safe-area-pb">
      <BookCta id="skin-book-sticky" fullWidth label="Book, £75" />
    </div>
  );
}

export default function SkinConsultation() {
  useSEO({
    title: "Skin Consultation £75 | The Oxford Wellness Doctor",
    description:
      "A 45-minute Aesthetic and Skin Consultation with Dr Inga Taganova, a GP with a background in gynaecology, at Belsyre Court in Oxford. £75. Book online.",
    canonical: CANONICAL,
  });
  useBreadcrumbSchema([{ name: "Skin Consultation", path: "/skin-consultation" }]);

  const heroTreatments = HERO_TREATMENT_IDS.map((id) => serviceLine(id)).filter(
    (line): line is NonNullable<typeof line> => !!line,
  );

  const faqSchema = createFAQPageSchema(FAQS);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "@id": "https://www.theoxfordwellnessdoctor.com/#business",
        name: "The Oxford Wellness Doctor",
        url: "https://www.theoxfordwellnessdoctor.com",
        telephone: "+447739309380",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Belsyre Court, 57 Woodstock Road",
          addressLocality: "Oxford",
          addressRegion: "Oxfordshire",
          postalCode: "OX2 6HJ",
          addressCountry: "GB",
        },
      },
      {
        "@type": "Service",
        name: "Aesthetic and Skin Consultation",
        description:
          "A 45-minute Aesthetic and Skin Consultation with Dr Inga Taganova, a GP with a background in gynaecology, at Belsyre Court in Oxford.",
        provider: { "@id": "https://www.theoxfordwellnessdoctor.com/#business" },
        areaServed: { "@type": "City", name: "Oxford" },
        offers: {
          "@type": "Offer",
          price: "75.00",
          priceCurrency: "GBP",
          availability: "https://schema.org/InStock",
          url: CANONICAL,
        },
      },
    ],
  };

  if (typeof document === "undefined") {
    for (const entry of [
      { id: "skin-faq-schema", json: JSON.stringify(faqSchema) },
      { id: "skin-service-schema", json: JSON.stringify(serviceSchema) },
    ]) {
      ssrJsonLdScripts.current = ssrJsonLdScripts.current.filter((s) => s.id !== entry.id);
      ssrJsonLdScripts.current.push(entry);
    }
  }

  useEffect(() => {
    const setMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta("og:image", OG_IMAGE);
    setMeta("og:type", "website");
    setMeta("og:url", CANONICAL);

    for (const entry of [
      { id: "skin-faq-schema", json: JSON.stringify(faqSchema) },
      { id: "skin-service-schema", json: JSON.stringify(serviceSchema) },
    ]) {
      let script = document.getElementById(entry.id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = entry.id;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = entry.json;
    }
    return () => {
      document.getElementById("skin-faq-schema")?.remove();
      document.getElementById("skin-service-schema")?.remove();
    };
  }, []);

  return (
    <div
      className="home-paper first-appointment min-h-screen pb-20 text-primary md:pb-0"
      style={
        {
          ["--listicle-sans" as string]: "var(--font-sans)",
          ["--listicle-display" as string]: "var(--font-sans)",
          fontFamily: "var(--listicle-sans)",
        } as CSSProperties
      }
    >
      <header className="sticky top-0 z-40 border-b border-[#293C56]/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="The Oxford Wellness Doctor" className="shrink-0">
            <img
              src="/brand/lockup-compact.svg"
              alt="The Oxford Wellness Doctor"
              width={177}
              height={40}
              className="h-8 w-auto"
              decoding="async"
            />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PHONE_HREF}
              className="inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-[#293C56] hover:bg-[#F5ECDC]/60"
              aria-label="Call 07739 309380"
            >
              <Phone size={16} aria-hidden="true" />
              <span className="hidden sm:inline">07739 309380</span>
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-[#293C56] hover:bg-[#F5ECDC]/60"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <section className="container-page first-appointment-opening">
        <div>
        <h1 className="home-display">
          Aesthetic &amp; skin<br /><em>consultation</em>
        </h1>
        <p className="mb-5 text-base font-medium">45 minutes · £75 · Belsyre Court, North Oxford</p>
        <p className="mb-6 max-w-[44ch] leading-relaxed">
          Discuss changes in your skin with Dr Inga Taganova, GP. She’ll examine your skin,
          explain your options and help you decide whether a treatment is right for you.
        </p>

        {REAL_REVIEWS.length > 0 ? (
          <p className="mb-5 text-sm text-[#3a4556]">
            What patients say: {REAL_REVIEWS[0].quote.slice(0, 90)}…
          </p>
        ) : null}

        <BookCta id="skin-book-hero" className="mb-5" />
        </div>
        <img className="paper-study mx-auto w-full max-w-[32rem] mix-blend-multiply"
          src="/images/visit/lounge.webp" width="1024" height="768" alt="The seating area at Belsyre Court" />

        <ul className="col-span-full grid gap-3 border-t border-primary/20 pt-6 sm:grid-cols-2">
          {TRUST_ROW.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[13px] leading-snug text-[#3a4556]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7EA4CD]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {heroTreatments.length > 0 ? (
          <div className="col-span-full">
            <p className="mb-4 font-serif text-3xl italic">Treatments often discussed</p>
            <ul className="grid gap-3 sm:grid-cols-3">
              {heroTreatments.map((line) => (
                <li key={line.catalogueId} className="text-[14px] leading-snug text-[#1a2433]">
                  <span className="font-medium">{line.name}</span>
                  <span className="mt-0.5 block text-[13px] text-[#3a4556]">{line.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="border-t border-[#293C56]/10 bg-[#FAF7F1]" aria-labelledby="skin-reasons-heading">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 id="skin-reasons-heading" className="sr-only">
            Six reasons
          </h2>
          <ol className="space-y-14 sm:space-y-20">
            {REASONS.map((reason, index) => {
              const n = String(index + 1).padStart(2, "0");
              const imageLeft = index % 2 === 0;
              return (
                <li key={reason.title}>
                  <div
                    className={cn(
                      "grid items-center gap-6 md:grid-cols-2 md:gap-10",
                      !imageLeft && "md:[&>*:first-child]:order-2",
                    )}
                  >
                    <ReasonMedia reason={reason} index={index} priority={index === 0} />
                    <div>
                      <p
                        className="mb-2 text-sm font-medium tabular-nums text-[#7EA4CD]"
                        aria-hidden="true"
                      >
                        {n}
                      </p>
                      <h3
                        className="mb-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-[#1a2433] sm:text-3xl"
                        style={{ fontFamily: "var(--listicle-display)" }}
                      >
                        <span className="sr-only">{n}. </span>
                        {reason.title}
                      </h3>
                      <div className="space-y-3 text-[16px] leading-relaxed text-[#3a4556]">
                        {reason.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {index === 2 || index === 5 ? (
                    <div className="mt-10 flex justify-center md:mt-12">
                      <BookCta id={`skin-book-after-${index + 1}`} />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="skin-offer-heading">
        <div className="rounded-xl border border-[#293C56]/15 bg-white p-6 shadow-sm sm:p-8 md:mx-auto md:max-w-xl">
          <h2
            id="skin-offer-heading"
            className="mb-2 text-2xl font-medium tracking-[-0.02em] text-[#1a2433] sm:text-3xl"
            style={{ fontFamily: "var(--listicle-display)" }}
          >
            Aesthetic and Skin Consultation
          </h2>
          <p className="mb-5 text-[15px] text-[#3a4556]">
            45 minutes · £75 · In person in North Oxford
          </p>
          <ul className="mb-6 space-y-2.5">
            {OFFER_INCLUDES.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-[#1a2433]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7EA4CD]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <BookCta id="skin-book-offer" fullWidth className="mb-4" />
          <ul className="space-y-1.5 text-[13px] text-[#3a4556]">
            <li>Secure online booking</li>
            <li>In person in North Oxford</li>
          </ul>
        </div>
      </section>

      <section
        className="border-t border-[#293C56]/10 bg-[#FAF7F1] py-12 sm:py-14"
        aria-labelledby="skin-recovery-heading"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2
            id="skin-recovery-heading"
            className="mb-3 text-2xl font-medium tracking-[-0.02em] text-[#1a2433] sm:text-3xl"
            style={{ fontFamily: "var(--listicle-display)" }}
          >
            Recovery at a glance
          </h2>
          <p className="mb-8 max-w-2xl text-[15px] leading-relaxed text-[#3a4556]">
            Plain, widely accepted notes on typical downtime. Your own plan is confirmed in
            consultation.
          </p>
          <ul className="grid gap-4 md:grid-cols-3">
            {RECOVERY_AT_A_GLANCE.map((item) => (
              <li
                key={item.name}
                className="rounded-xl border border-[#293C56]/12 bg-white p-5"
              >
                <p className="mb-2 font-medium text-[#1a2433]">{item.name}</p>
                <p className="text-[14px] leading-relaxed text-[#3a4556]">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/*
        TODO(reviews): add genuine patient reviews already published on this site or in the
        repo, verbatim. Current count: 0. Never invent testimonials.
      */}
      {REAL_REVIEWS.length > 0 ? (
        <section className="border-t border-[#293C56]/10 bg-[#FAF7F1] py-12 sm:py-16" aria-labelledby="skin-reviews-heading">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2
              id="skin-reviews-heading"
              className="mb-8 text-2xl font-medium tracking-[-0.02em] text-[#1a2433]"
              style={{ fontFamily: "var(--listicle-display)" }}
            >
              What patients say
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {REAL_REVIEWS.map((review) => (
                <figure key={review.attribution} className="rounded-lg bg-white p-5">
                  <blockquote className="mb-3 text-[15px] leading-relaxed text-[#3a4556]">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="text-sm font-medium text-[#1a2433]">
                    {review.attribution}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="skin-about-heading">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12">
          <div className="media-rounded bg-[#F5ECDC]">
            <img
              src={leadPortrait}
              alt="Dr Inga Taganova, GP"
              width={768}
              height={1024}
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] h-full w-full object-cover object-center"
            />
          </div>
          <div>
            <h2
              id="skin-about-heading"
              className="mb-4 text-2xl font-medium tracking-[-0.02em] text-[#1a2433] sm:text-3xl"
              style={{ fontFamily: "var(--listicle-display)" }}
            >
              About Dr Inga
            </h2>
            <p className="mb-3 text-[16px] leading-relaxed text-[#3a4556]">
              Dr Inga Taganova sees every patient herself at Belsyre Court in North Oxford, with a
              longstanding interest in women's health and skin care.
            </p>
            <p className="text-[14px] text-[#3a4556]">
              MRCGP · Trained in Obstetrics and Gynaecology · GMC No. 4727817
            </p>
          </div>
        </div>
      </section>

      <section
        className="border-y border-[#293C56]/10 bg-[#F5ECDC]/55 py-10 sm:py-12"
        aria-labelledby="skin-enough-heading"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2
            id="skin-enough-heading"
            className="mb-3 text-xl font-medium tracking-[-0.02em] text-[#1a2433] sm:text-2xl"
            style={{ fontFamily: "var(--listicle-display)" }}
          >
            Is 45 minutes enough?
          </h2>
          <p className="text-[16px] leading-relaxed text-[#3a4556]">
            Forty-five minutes is for a focused look at your skin and a clear next step. If you have
            a lot of wider women's health concerns to discuss as well, say so when you book so the
            right appointment type can be suggested.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="skin-faq-heading">
        <h2
          id="skin-faq-heading"
          className="mb-6 text-2xl font-medium tracking-[-0.02em] text-[#1a2433] sm:text-3xl"
          style={{ fontFamily: "var(--listicle-display)" }}
        >
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.q} value={`faq-${index}`}>
              <AccordionTrigger className="text-left text-[16px] font-medium text-[#1a2433] hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-[#3a4556]">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="border-t border-[#293C56]/10 bg-[#293C56] py-12 sm:py-14">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <h2
            className="mb-3 text-2xl font-medium tracking-[-0.02em] text-[#F5ECDC] sm:text-3xl"
            style={{ fontFamily: "var(--listicle-display)" }}
          >
            Ready to book?
          </h2>
          <p className="mb-6 text-[15px] leading-relaxed text-[#F5ECDC]/85">
            45 minutes. £75. With Dr Inga Taganova, in person in North Oxford.
          </p>
          <a id="skin-book-footer" href={BOOK_HREF} target="_blank" rel="noopener noreferrer">
            <Button className="h-12 rounded-md bg-[#F5ECDC] px-7 text-[15px] font-medium text-[#293C56] hover:bg-[#F5ECDC]/90">
              Book your skin consultation, £75
            </Button>
          </a>
        </div>
      </section>

      <footer className="border-t border-[#293C56]/10 bg-white py-8">
        <div className="mx-auto max-w-5xl space-y-2 px-4 text-[13px] leading-relaxed text-[#3a4556] sm:px-6">
          <p className="font-medium text-[#1a2433]">The Oxford Wellness Doctor</p>
          <p>Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ</p>
          <p>Dr Inga Taganova, GMC No. 4727817</p>
          <p>
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#293C56]">
              Privacy
            </Link>
            <span aria-hidden="true"> · </span>
            <Link href="/" className="underline underline-offset-2 hover:text-[#293C56]">
              Full website
            </Link>
          </p>
        </div>
      </footer>

      <StickyBookBar />
    </div>
  );
}
