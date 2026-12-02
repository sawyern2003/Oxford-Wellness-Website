import { useEffect } from "react";
import { Link } from "wouter";
import { MessageCircle } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/button";
import { ssrJsonLdScripts, useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { createFAQPageSchema } from "@/hooks/useJsonLdSchema";
import { useSEO } from "@/hooks/useSEO";
import { CLINIKO_BOOKINGS_BASE } from "@/data/bookingUrls";
import { whatsappHref } from "@/lib/whatsapp";

import leadPortrait from "@assets/dr-inga-taganova-portrait.jpg";
import consultationPhoto from "@assets/dr-taganova-patient-consultation-oxford-clinic.webp";
import womensWellness from "@/assets/womens-wellness-menopause-clinic-oxford.webp";
import teacups from "@/assets/journey-teacups.png";
import notebook from "@/assets/journey-notebook.png";
import belsyreExterior from "@/assets/belsyre-court-exterior.jpg";
import deskPhoto from "@/assets/dr-inga-taganova-desk.jpg";

/**
 * TODO(cliniko): once the £99 Women's Health Assessment appointment type exists
 * in Cliniko, swap CLINIKO_BOOKINGS_BASE for the deep-linked booking URL
 * (including the appointment_type_id query) so Book goes straight to that service.
 */
const BOOK_HREF = CLINIKO_BOOKINGS_BASE;

const WHATSAPP_HREF = whatsappHref(
  "Hi, I'd like to ask about the £99 Women's Health Assessment",
);

const CANONICAL = "https://www.theoxfordwellnessdoctor.com/womens-health-assessment";
const OG_IMAGE = "https://www.theoxfordwellnessdoctor.com/images/opengraph.png";

const REASONS: {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
}[] = [
  {
    title: "Time with a GP who focuses on women's health",
    body: "Your appointment is with Dr Inga Taganova, a GP with a background in gynaecology. She sees every patient herself, so you are not passed between practitioners.",
    image: consultationPhoto,
    imageAlt: "Dr Inga Taganova in consultation at The Oxford Wellness Doctor",
    width: 1200,
    height: 800,
  },
  {
    title: "A calm first step when you are not sure what is going on",
    body: "Many women arrive with a mix of changes and no clear label for them. Twenty minutes gives you a structured place to begin, without committing to a longer consultation before you know what you need.",
    image: teacups,
    imageAlt: "Quiet consultation setting at the clinic",
    width: 1200,
    height: 900,
  },
  {
    title: "Space to describe what you have been noticing",
    body: "Bring the concerns that matter most to you: perimenopause or menopause symptoms, intimate health, skin and ageing, energy, or how these sit together. Dr Inga listens first, then helps you make sense of what you have shared.",
    image: womensWellness,
    imageAlt: "Women's health care at The Oxford Wellness Doctor in Oxford",
    width: 1200,
    height: 900,
  },
  {
    title: "A clear recommended next step",
    body: "You leave with a plain recommendation: a full 60-minute consultation, a treatment that may suit you, or a return to your NHS GP when that is the better path. The aim is clarity, not a sales pitch.",
    image: notebook,
    imageAlt: "Notes and planning during a clinical consultation",
    width: 1200,
    height: 900,
  },
  {
    title: "In person at Belsyre Court, North Oxford",
    body: "Appointments take place at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ. You meet Dr Inga face to face in a private clinic setting close to the centre of Oxford.",
    image: belsyreExterior,
    imageAlt: "Belsyre Court clinic exterior on Woodstock Road, Oxford",
    width: 1200,
    height: 800,
  },
  {
    title: "No obligation to book anything further",
    body: "The assessment stands on its own. You are free to stop there, think it over, or book a further appointment later. Nothing further is assumed.",
    image: deskPhoto,
    imageAlt: "Clinic desk at The Oxford Wellness Doctor",
    width: 1200,
    height: 900,
  },
];

const STEPS = [
  {
    title: "Talk through your main concerns and history",
    body: "You describe what has changed and what you would like help with, in your own words.",
  },
  {
    title: "Dr Inga's initial view",
    body: "She shares a first clinical reading of what you have described and what may be worth exploring next.",
  },
  {
    title: "Your recommended next step",
    body: "Together you settle on a clear next step: a full 60-minute consultation, a treatment, or referral back to your NHS GP.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is 20 minutes enough?",
    a: "Twenty minutes is for your main concerns and a clear next step. If you already know you have a lot to discuss, the full 60-minute consultation (£275) is the better place to start.",
  },
  {
    q: "Who is it for?",
    a: "Women who want a calm, doctor-led first appointment for women's health concerns, including perimenopause, menopause, intimate health, skin and ageing, or energy changes, and who are not yet sure what they need.",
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
    a: "The Oxford Wellness Doctor is at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ.",
  },
];

function BookButton({
  id,
  className,
  children = "Book a Women's Health Assessment",
}: {
  id: string;
  className?: string;
  children?: string;
}) {
  return (
    <a
      id={id}
      href={BOOK_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <Button className="h-11 rounded-full bg-[#293C56] px-7 text-sm font-medium text-[#F5ECDC] hover:bg-[#293C56]/90">
        {children}
      </Button>
    </a>
  );
}

export default function WomensHealthAssessment() {
  useSEO({
    title: "Women's Health Assessment £99 | The Oxford Wellness Doctor",
    description:
      "A 20-minute Women's Health Assessment with Dr Inga Taganova, GP, at Belsyre Court in Oxford. £99. Book online.",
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
          "A 20-minute Women's Health Assessment with Dr Inga Taganova, GP, at Belsyre Court in Oxford.",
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

  // Collect JSON-LD during prerender (effects do not run on the server).
  if (typeof document === "undefined") {
    const entries = [
      { id: "wha-faq-schema", json: JSON.stringify(faqSchema) },
      { id: "wha-service-schema", json: JSON.stringify(serviceSchema) },
    ];
    for (const entry of entries) {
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

    const scripts = [
      { id: "wha-faq-schema", json: JSON.stringify(faqSchema) },
      { id: "wha-service-schema", json: JSON.stringify(serviceSchema) },
    ];
    for (const entry of scripts) {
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
    <div className="min-h-screen bg-background pt-28">
      {/* Hero */}
      <header className="container-page pb-14 md:pb-20">
        <FadeIn>
          <p className="mb-4 text-[11px] font-medium tracking-normal text-muted-foreground">
            The Oxford Wellness Doctor
          </p>
          <h1 className="mb-5 max-w-[18ch] text-4xl text-foreground md:text-5xl md:leading-[1.12]">
            Six reasons women in Oxford start with a Women's Health Assessment
          </h1>
          <p className="mb-3 max-w-[48ch] text-[15px] leading-relaxed text-muted-foreground">
            A short appointment with Dr Inga Taganova, a GP with a background in gynaecology, when
            you want a clear first step.
          </p>
          <p className="mb-8 text-[15px] font-medium text-foreground">
            20 minutes. £99. With Dr Inga Taganova, GP.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookButton id="wha-book-hero" />
            <a
              id="wha-whatsapp-hero"
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-white px-6 text-sm font-medium text-foreground hover:bg-muted/50"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </FadeIn>
      </header>

      {/* Six reasons */}
      <section className="border-t border-border/50 bg-[#F5ECDC]/40 py-14 md:py-20" aria-labelledby="reasons-heading">
        <div className="container-page">
          <h2 id="reasons-heading" className="sr-only">
            Six reasons
          </h2>
          <ol className="space-y-16 md:space-y-20">
            {REASONS.map((reason, index) => {
              const n = String(index + 1).padStart(2, "0");
              const imageLeft = index % 2 === 0;
              return (
                <li key={reason.title}>
                  <FadeIn>
                    <div
                      className={`grid items-center gap-8 md:gap-12 lg:grid-cols-2 ${
                        imageLeft ? "" : "lg:[&>*:first-child]:order-2"
                      }`}
                    >
                      <div className="overflow-hidden bg-[#F5ECDC]">
                        <img
                          src={reason.image}
                          alt={reason.imageAlt}
                          width={reason.width}
                          height={reason.height}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/3] h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="mb-3 text-sm font-medium text-[#7EA4CD] tabular-nums">{n}</p>
                        <h3 className="mb-4 text-2xl text-foreground md:text-3xl">{reason.title}</h3>
                        <p className="max-w-[48ch] text-[15px] leading-relaxed text-muted-foreground">
                          {reason.body}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* What happens */}
      <section className="py-14 md:py-20" aria-labelledby="what-happens-heading">
        <div className="container-page max-w-3xl">
          <FadeIn>
            <h2 id="what-happens-heading" className="mb-8 text-2xl text-foreground md:text-3xl">
              What happens in your 20 minutes
            </h2>
            <ol className="mb-8 space-y-6">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="mt-0.5 shrink-0 font-medium text-[#7EA4CD] tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="mb-1 text-lg text-foreground">{step.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="rounded-none border border-border/70 bg-[#F5ECDC]/55 px-5 py-4 text-[15px] leading-relaxed text-muted-foreground">
              Twenty minutes is for your main concerns. If you have a lot to discuss, the full
              60-minute consultation (£275) is the better place to start.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Compact journey */}
      <section className="border-t border-border/50 py-14 md:py-16" aria-labelledby="journey-heading">
        <div className="container-page">
          <FadeIn>
            <h2 id="journey-heading" className="mb-8 text-2xl text-foreground md:text-3xl">
              Your journey with us
            </h2>
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Start with a conversation",
                  body: "This £99 Women's Health Assessment.",
                },
                {
                  title: "A plan that fits you",
                  body: "A full consultation when you need more time.",
                },
                {
                  title: "Treatments and care when you need them",
                  body: "Only when it is appropriate for you.",
                },
                {
                  title: "Ongoing support as things change",
                  body: "Return when you need to, without obligation.",
                },
              ].map((step, index) => (
                <li key={step.title}>
                  <p className="mb-2 text-sm font-medium text-[#7EA4CD] tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mb-1 text-base text-foreground">{step.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </FadeIn>
        </div>
      </section>

      {/* Offer box */}
      <section className="border-y border-border/50 bg-[#293C56] py-14 md:py-16" aria-labelledby="offer-heading">
        <div className="container-page max-w-xl">
          <FadeIn>
            <h2 id="offer-heading" className="mb-2 text-2xl text-[#F5ECDC] md:text-3xl">
              Women's Health Assessment
            </h2>
            <p className="mb-6 text-[15px] text-[#F5ECDC]/85">
              20 minutes · £99 · In person
            </p>
            <p className="mb-8 text-[15px] leading-relaxed text-[#F5ECDC]/75">
              Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ
            </p>
            <BookButton id="wha-book-offer" className="inline-block">
              Book now
            </BookButton>
          </FadeIn>
        </div>
      </section>

      {/* About Dr Inga */}
      <section className="py-14 md:py-20" aria-labelledby="about-inga-heading">
        <div className="container-page">
          <FadeIn>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="aspect-[3/4] max-w-sm overflow-hidden bg-[#F5ECDC]">
                  <img
                    src={leadPortrait}
                    alt="Dr Inga Taganova, GP"
                    width={768}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="mb-4 text-[11px] font-medium tracking-normal text-muted-foreground">
                  Your doctor
                </p>
                <h2 id="about-inga-heading" className="mb-5 text-2xl text-foreground md:text-3xl">
                  About Dr Inga
                </h2>
                <p className="mb-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  Dr Inga Taganova is a GP with a background in gynaecology, with more than two
                  decades of medical experience and a longstanding interest in women's health.
                </p>
                <p className="mb-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  From skin and intimate health to menopause and longevity, she takes time to
                  understand what has changed, then builds a plan grounded in clinical judgement.
                </p>
                <p className="mb-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  She sees every patient herself. Consultations take place at Belsyre Court in
                  Oxford. MRCGP · Trained in Obstetrics and Gynaecology · GMC No. 4727817.
                </p>
                <Link href="/about">
                  <Button
                    variant="outline"
                    className="h-11 rounded-full border-border bg-white px-7 text-sm"
                  >
                    Read more about Dr Inga
                  </Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/*
        TODO(reviews): reuse only genuine patient reviews already published on this site,
        unchanged. None are present in the current codebase, so this section stays hidden
        until real copy is available. Do not invent testimonials.
      */}
      {false ? (
        <section className="border-t border-border/50 py-14" aria-labelledby="reviews-heading">
          <div className="container-page">
            <h2 id="reviews-heading">What patients say</h2>
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      <section className="border-t border-border/50 bg-[#F5ECDC]/35 py-14 md:py-20" aria-labelledby="faq-heading">
        <div className="container-page max-w-3xl">
          <FadeIn>
            <h2 id="faq-heading" className="mb-8 text-2xl text-foreground md:text-3xl">
              Frequently asked questions
            </h2>
            <div className="space-y-8">
              {FAQS.map((faq) => (
                <div key={faq.q}>
                  <h3 className="mb-2 text-lg text-foreground">{faq.q}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20" aria-labelledby="final-cta-heading">
        <div className="container-page max-w-xl">
          <FadeIn>
            <h2 id="final-cta-heading" className="mb-3 text-2xl text-foreground md:text-3xl">
              Ready to book?
            </h2>
            <p className="mb-8 text-[15px] leading-relaxed text-muted-foreground">
              20 minutes. £99. With Dr Inga Taganova, GP, at Belsyre Court in Oxford.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <BookButton id="wha-book-footer" />
              <a
                id="wha-whatsapp-footer"
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-white px-6 text-sm font-medium text-foreground hover:bg-muted/50"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
