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
import AssessmentNextSteps from "@/components/AssessmentNextSteps";
import { ssrJsonLdScripts, useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useCookieBannerOpen } from "@/hooks/useCookieBannerOpen";
import { createFAQPageSchema } from "@/hooks/useJsonLdSchema";
import { useSEO } from "@/hooks/useSEO";
import { ASSESSMENT_ROUTES, type ConcernKey } from "@/data/assessmentNextSteps";
import {
  CLINIKO_APPOINTMENT_TYPES,
  clinikoBookingsUrl,
} from "@/data/bookingUrls";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import leadPortrait from "@assets/dr-inga-taganova-portrait.jpg";
import consultationPhoto from "@assets/dr-taganova-patient-consultation-oxford-clinic.webp";
import womensWellness from "@/assets/womens-wellness-menopause-clinic-oxford.webp";
import deskPhoto from "@/assets/dr-inga-taganova-desk.jpg";
import belsyreExterior from "@/assets/belsyre-court-exterior.jpg";
import belsyreInterior from "@/assets/belsyre-court-interior.jpg";

type AssessmentMode = "in-person" | "video";

/** Optional concern= is a lightweight UTM-style hint only; nothing is stored. */
function bookHref(mode: AssessmentMode = "in-person", concern?: ConcernKey | null): string {
  const appointmentTypeId =
    mode === "video"
      ? CLINIKO_APPOINTMENT_TYPES.womensHealthAssessmentVideo
      : CLINIKO_APPOINTMENT_TYPES.womensHealthAssessmentInPerson;
  const url = new URL(
    clinikoBookingsUrl({ appointmentTypeIds: appointmentTypeId }),
  );
  if (concern) {
    url.searchParams.set("utm_content", `concern-${concern}`);
    url.searchParams.set("concern", concern);
  }
  return url.toString();
}

const WHATSAPP_HREF = whatsappHref(
  "Hi, I'd like to book the £99 Women's Health Assessment",
);
const PHONE_HREF = "tel:+447739309380";
const CANONICAL = "https://www.theoxfordwellnessdoctor.com/womens-health-assessment";
const OG_IMAGE = "https://www.theoxfordwellnessdoctor.com/images/opengraph.png";

/**
 * Genuine patient reviews published on this site / in the repo: none found
 * (replit.md mentions a historic Google Reviews strip that is not in the current
 * codebase). Do not invent reviews. When real copy exists, add it below.
 */
const REAL_REVIEWS: { quote: string; attribution: string; source: string }[] = [];

type ReasonMedia =
  | { kind: "photo"; src: string; alt: string; width: number; height: number }
  | { kind: "block" };

const REASONS: {
  title: string;
  paragraphs: string[];
  media: ReasonMedia;
}[] = [
  {
    title: "A GP who focuses on women's health",
    paragraphs: [
      "Your appointment is with Dr Inga Taganova.",
      "She sees every patient herself. You are not passed between practitioners.",
      "That matters when the picture is mixed and you want one clear medical opinion.",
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
    title: "A proper first step when you are not sure what is going on",
    paragraphs: [
      "Many women arrive with a handful of changes and no clear label for them.",
      "Twenty minutes gives you a structured place to begin.",
      "You do not need to commit to a longer consultation before you know what you need.",
    ],
    media: { kind: "block" },
  },
  {
    title: "Room for the concerns that often sit together",
    paragraphs: [
      "Bring what matters most: perimenopause, menopause, intimate health, skin and ageing, energy or sleep.",
      "Dr Inga listens first, then helps you make sense of what you have shared.",
      "The aim is a grounded picture, not a sales pitch.",
    ],
    media: {
      kind: "photo",
      src: womensWellness,
      alt: "Women's health care at The Oxford Wellness Doctor in Oxford",
      width: 1200,
      height: 900,
    },
  },
  {
    title: "You leave with a clear recommended next step",
    paragraphs: [
      "After 20 minutes you should know what to do next.",
      "That may be a full 60-minute consultation, a treatment appointment, or a return to your NHS GP.",
      "The recommendation is written in plain language so you can act on it.",
    ],
    media: {
      kind: "photo",
      src: deskPhoto,
      alt: "Clinic desk at The Oxford Wellness Doctor",
      width: 1200,
      height: 900,
    },
  },
  {
    title: "By video or in person in North Oxford",
    paragraphs: [
      "Choose a secure video call or an in-person appointment at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ.",
      "Either way, you get the same 20 minutes with Dr Inga: private, unhurried, and focused on your concerns.",
      "If she feels you would benefit from being seen in person, she will tell you.",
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
      "The assessment stands on its own at £99 for 20 minutes.",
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
  "A conversation about your symptoms and history with Dr Inga",
  "A discussion of options, including hormone treatment where relevant",
  "Advice on whether blood tests would help (arranged separately if needed)",
  "A clear written next step in plain language",
  "By video or in person",
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is 20 minutes enough?",
    a: "The £99 assessment is a focused 20-minute first step for your main concerns and a clear next step. It does not include a physical examination or blood tests. If you already know you have a lot to discuss, the full 60-minute menopause and women's health consultation (£275) is the better place to start.",
  },
  {
    q: "What does the £99 cover?",
    a: "Twenty minutes with Dr Inga to talk through your symptoms and history, discuss options including hormone treatment where relevant, advise whether blood tests would help (those are arranged separately if needed), and leave you with a clear written next step. An examination is not included in this appointment. Available by video or in person at the same price.",
  },
  {
    q: "Can I have my assessment by video?",
    a: "Yes. The assessment is available by secure video call or in person at Belsyre Court, at the same price. If Dr Inga feels you would benefit from being seen in person, she will tell you.",
  },
  {
    q: "Who is it for?",
    a: "Women who want a calm, doctor-led first appointment for women's health concerns, including perimenopause, menopause, intimate health, skin and ageing, energy or sleep, and who are not yet sure what they need.",
  },
  {
    q: "What happens next?",
    a: "You leave with a recommended next step. That may be a full 60-minute consultation, a treatment appointment, or a return to your NHS GP. There is no obligation to book anything further.",
  },
  {
    q: "Do I need a referral?",
    a: "No. You can book the Women's Health Assessment directly.",
  },
  {
    q: "Can I bring someone?",
    a: "Yes. You are welcome to bring a partner, friend or relative if that helps you feel more at ease.",
  },
  {
    q: "Where are you?",
    a: "The Oxford Wellness Doctor is at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ. Video assessments use a secure video call; in-person assessments are at the clinic.",
  },
];

const TRUST_ROW = [
  "GP with a background in gynaecology",
  "By video or in person in North Oxford",
  "GMC registered (No. 4727817)",
  "20 minutes, £99",
];

function BookCta({
  id,
  className,
  label = "Book in person, £99",
  fullWidth = false,
  concern = null,
  showVideoLink = true,
}: {
  id: string;
  className?: string;
  label?: string;
  fullWidth?: boolean;
  concern?: ConcernKey | null;
  showVideoLink?: boolean;
}) {
  return (
    <div className={cn(fullWidth && "w-full", className)}>
      <a
        id={id}
        href={bookHref("in-person", concern)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(fullWidth && "block w-full")}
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
      {showVideoLink ? (
        <p className={cn("mt-2 text-[13px] text-[#3a4556]", fullWidth && "text-center")}>
          Prefer video?{" "}
          <a
            id={`${id}-video`}
            href={bookHref("video", concern)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#293C56] underline underline-offset-4"
          >
            Book by video, £99
          </a>
        </p>
      ) : null}
    </div>
  );
}

function ConcernChips({
  value,
  onChange,
}: {
  value: ConcernKey | null;
  onChange: (next: ConcernKey | null) => void;
}) {
  return (
    <div className="mb-5">
      <p className="mb-2 text-[13px] font-medium text-[#3a4556]">Main concern (optional)</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Main concern">
        {ASSESSMENT_ROUTES.map((route) => {
          const selected = value === route.key;
          return (
            <button
              key={route.key}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? null : route.key)}
              className={cn(
                "rounded-md border px-3 py-2 text-left text-[13px] font-medium leading-snug transition-colors",
                selected
                  ? "border-[#293C56] bg-[#293C56] text-[#F5ECDC]"
                  : "border-[#293C56]/20 bg-white text-[#293C56] hover:border-[#293C56]/45",
              )}
            >
              {route.chipLabel}
            </button>
          );
        })}
      </div>
    </div>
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
      <span className="font-[family-name:var(--listicle-display)] text-7xl font-semibold tabular-nums md:text-8xl">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

function StickyBookBar({ concern }: { concern: ConcernKey | null }) {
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
      <BookCta id="wha-book-sticky" fullWidth label="Book in person, £99" concern={concern} />
    </div>
  );
}

export default function WomensHealthAssessment() {
  const [concern, setConcern] = useState<ConcernKey | null>(null);

  useSEO({
    title: "Women's Health Assessment £99 | The Oxford Wellness Doctor",
    description:
      "A 20-minute Women's Health Assessment with Dr Inga Taganova, a GP with a background in gynaecology. By video or in person in North Oxford. £99. Book online.",
    canonical: CANONICAL,
  });
  useBreadcrumbSchema([
    { name: "Women's Health Assessment", path: "/womens-health-assessment" },
  ]);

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
        name: "Women's Health Assessment",
        description:
          "A 20-minute Women's Health Assessment with Dr Inga Taganova, a GP with a background in gynaecology. By video or in person in North Oxford.",
        provider: { "@id": "https://www.theoxfordwellnessdoctor.com/#business" },
        areaServed: { "@type": "City", name: "Oxford" },
        offers: {
          "@type": "Offer",
          price: "99.00",
          priceCurrency: "GBP",
          availability: "https://schema.org/InStock",
          url: CANONICAL,
        },
      },
    ],
  };

  if (typeof document === "undefined") {
    for (const entry of [
      { id: "wha-faq-schema", json: JSON.stringify(faqSchema) },
      { id: "wha-service-schema", json: JSON.stringify(serviceSchema) },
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
      { id: "wha-faq-schema", json: JSON.stringify(faqSchema) },
      { id: "wha-service-schema", json: JSON.stringify(serviceSchema) },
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
      document.getElementById("wha-faq-schema")?.remove();
      document.getElementById("wha-service-schema")?.remove();
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-white text-[#1a2433] pb-20 md:pb-0"
      style={
        {
          // Readable listicle fonts via CSS variables (swappable site-wide later).
          ["--listicle-sans" as string]: "var(--font-sans)",
          ["--listicle-display" as string]: "var(--font-sans)",
          fontFamily: "var(--listicle-sans)",
        } as CSSProperties
      }
    >
      {/* Standalone chrome: logo + phone / WhatsApp only */}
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

      {/* 1. Above the fold */}
      <section className="mx-auto max-w-5xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12">
        <h1
          className="mb-4 max-w-[16ch] text-[2.15rem] font-medium leading-[1.1] tracking-[-0.02em] text-[#1a2433] sm:text-5xl md:text-[3.35rem]"
          style={{ fontFamily: "var(--listicle-display)" }}
        >
          6 reasons Oxford women are starting with a 20-minute GP assessment
        </h1>
        <p className="mb-5 max-w-[40ch] text-[17px] leading-relaxed text-[#3a4556] sm:text-lg">
          A calm first appointment with Dr Inga Taganova, a GP with a background in gynaecology,
          when you want clarity on what is going on and what to do next. By video or in person in
          North Oxford. £99 for 20 minutes.
        </p>

        {/* Social proof only when genuine reviews exist */}
        {REAL_REVIEWS.length > 0 ? (
          <p className="mb-5 text-sm text-[#3a4556]">
            What patients say: {REAL_REVIEWS[0].quote.slice(0, 90)}…
          </p>
        ) : null}

        <ConcernChips value={concern} onChange={setConcern} />

        <BookCta id="wha-book-hero" className="mb-5" concern={concern} />

        <ul className="grid gap-2 sm:grid-cols-2">
          {TRUST_ROW.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[13px] leading-snug text-[#3a4556]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7EA4CD]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2–3. Six reasons + mid CTAs */}
      <section className="border-t border-[#293C56]/10 bg-[#FAF7F1]" aria-labelledby="reasons-heading">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 id="reasons-heading" className="sr-only">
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
                        className="mb-2 text-sm font-semibold tabular-nums text-[#7EA4CD]"
                        aria-hidden="true"
                      >
                        {n}
                      </p>
                      <h3
                        className="mb-4 text-2xl font-medium leading-snug tracking-tight text-[#1a2433] sm:text-3xl"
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
                      <BookCta id={`wha-book-after-${index + 1}`} concern={concern} />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* What happens after: three priced routes from catalogue.ts */}
      <AssessmentNextSteps variant="full" highlight={concern} />

      {/* 4. Offer box */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="offer-heading">
        <div className="rounded-xl border border-[#293C56]/15 bg-white p-6 shadow-sm sm:p-8 md:mx-auto md:max-w-xl">
          <h2
            id="offer-heading"
            className="mb-2 text-2xl font-medium tracking-tight text-[#1a2433] sm:text-3xl"
            style={{ fontFamily: "var(--listicle-display)" }}
          >
            Women's Health Assessment
          </h2>
          <p className="mb-5 text-[15px] text-[#3a4556]">
            20 minutes · £99 · By video or in person
          </p>
          <ul className="mb-4 space-y-2.5">
            {OFFER_INCLUDES.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-[#1a2433]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7EA4CD]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mb-6 text-[13px] leading-relaxed text-[#3a4556]">
            £99 is a focused 20-minute first step. The full 60-minute menopause and women's health
            consultation is £275 if you already know you need more time.
          </p>
          <ConcernChips value={concern} onChange={setConcern} />
          <BookCta id="wha-book-offer" fullWidth className="mb-4" concern={concern} />
          <ul className="space-y-1.5 text-[13px] text-[#3a4556]">
            <li>Secure online booking</li>
            <li>By video or in person in North Oxford</li>
          </ul>
        </div>
      </section>

      {/*
        TODO(reviews): add genuine patient reviews already published on this site or in the
        repo, verbatim, with name/initial as given. Current count: 0. Sources checked:
        client pages, data modules, replit.md (historic Google strip not present in code).
        Never invent testimonials.
      */}
      {REAL_REVIEWS.length > 0 ? (
        <section className="border-t border-[#293C56]/10 bg-[#FAF7F1] py-12 sm:py-16" aria-labelledby="reviews-heading">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2
              id="reviews-heading"
              className="mb-8 text-2xl font-medium tracking-tight text-[#1a2433]"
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

      {/* 6. About Dr Inga */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="about-heading">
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
              id="about-heading"
              className="mb-4 text-2xl font-medium tracking-tight text-[#1a2433] sm:text-3xl"
              style={{ fontFamily: "var(--listicle-display)" }}
            >
              About Dr Inga
            </h2>
            <p className="mb-3 text-[16px] leading-relaxed text-[#3a4556]">
              Dr Inga Taganova sees every patient herself, by video or in person at Belsyre Court in
              North Oxford, with a longstanding interest in women's health.
            </p>
            <p className="text-[14px] text-[#3a4556]">
              MRCGP · Trained in Obstetrics and Gynaecology · GMC No. 4727817
            </p>
          </div>
        </div>
      </section>

      {/* 7. Honest 20 minutes note */}
      <section className="border-y border-[#293C56]/10 bg-[#F5ECDC]/55 py-10 sm:py-12" aria-labelledby="enough-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2
            id="enough-heading"
            className="mb-3 text-xl font-medium tracking-tight text-[#1a2433] sm:text-2xl"
            style={{ fontFamily: "var(--listicle-display)" }}
          >
            Is 20 minutes enough?
          </h2>
          <p className="text-[16px] leading-relaxed text-[#3a4556]">
            The £99 assessment is a focused 20-minute first step: a conversation about your symptoms
            and history, a discussion of options including hormone treatment where relevant, advice
            on whether blood tests would help (arranged separately if needed), and a clear written
            next step. It does not include an examination or blood tests in the room. If you have a
            lot to discuss, the full 60-minute menopause and women's health consultation (£275) is
            the better place to start.
          </p>
        </div>
      </section>

      {/* 8. FAQ accordion */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="mb-6 text-2xl font-medium tracking-tight text-[#1a2433] sm:text-3xl"
          style={{ fontFamily: "var(--listicle-display)" }}
        >
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.q} value={`faq-${index}`}>
              <AccordionTrigger className="text-left text-[16px] font-semibold text-[#1a2433] hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-[#3a4556]">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        {/* Answers also present in FAQPage JSON-LD for crawlers. */}
      </section>

      {/* Final CTA */}
      <section className="border-t border-[#293C56]/10 bg-[#293C56] py-12 sm:py-14">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <h2
            className="mb-3 text-2xl font-medium tracking-tight text-[#F5ECDC] sm:text-3xl"
            style={{ fontFamily: "var(--listicle-display)" }}
          >
            Ready to book?
          </h2>
          <p className="mb-6 text-[15px] leading-relaxed text-[#F5ECDC]/85">
            20 minutes. £99. With Dr Inga Taganova. By video or in person in North Oxford.
          </p>
          <a
            id="wha-book-footer"
            href={bookHref("in-person", concern)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="h-12 rounded-md bg-[#F5ECDC] px-7 text-[15px] font-medium text-[#293C56] hover:bg-[#F5ECDC]/90">
              Book in person, £99
            </Button>
          </a>
          <p className="mt-3 text-[13px] text-[#F5ECDC]/85">
            Prefer video?{" "}
            <a
              id="wha-book-footer-video"
              href={bookHref("video", concern)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#F5ECDC] underline underline-offset-4"
            >
              Book by video, £99
            </a>
          </p>
        </div>
      </section>

      {/* Minimal footer */}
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

      <StickyBookBar concern={concern} />
    </div>
  );
}
