import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { treatmentWhatsAppMessage, whatsappHref } from "@/lib/whatsapp";
import { itemsForPath, publicPrice } from "@/data/catalogue";
import {
  findCatalogCardByHref,
  findCategoryForHref,
} from "@/data/treatmentCategories";
import RelatedTreatments from "./RelatedTreatments";
import ConcernsThisMayHelp from "./ConcernsThisMayHelp";

export interface TreatmentLandingPageData {
  slug: string;
  h1: string;
  title: string;
  metaDescription: string;
  canonical: string;

  priceLabel: string;
  priceValue: string;

  whoIsFor: {
    heading: string;
    items: string[];
  };

  howItWorks: {
    heading: string;
    intro?: string;
    steps: string[];
    sessionsInfo?: string;
  };

  downtime: {
    heading: string;
    description: string;
  };

  trust: {
    heading: string;
    items: string[];
  };

  faqs: {
    q: string;
    a: string;
  }[];

  pricing: {
    name: string;
    price: string;
  }[];

  consultation?: {
    name: string;
    price: string;
  } | null;

  procedureSchema: {
    name: string;
    description: string;
    bodyLocation?: string;
  };
}

function FAQAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border">
      {faqs.map((faq, i) => (
        <div key={faq.q}>
          <button
            type="button"
            data-testid={`faq-${i}`}
            className="group flex w-full items-start justify-between gap-4 py-4 text-left"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            aria-expanded={openIdx === i}
          >
            <span className="pr-4 text-[15px] font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
              {faq.q}
            </span>
            {openIdx === i ? (
              <ChevronUp size={16} className="mt-1 shrink-0 text-muted-foreground" />
            ) : (
              <ChevronDown size={16} className="mt-1 shrink-0 text-muted-foreground" />
            )}
          </button>
          <motion.div
            initial={false}
            animate={{ height: openIdx === i ? "auto" : 0, opacity: openIdx === i ? 1 : 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-4 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export default function TreatmentLandingPage({ data }: { data: TreatmentLandingPageData }) {
  const bookingUrl = `/book?treatment=${data.slug}`;
  const treatmentName = data.procedureSchema.name.replace(/\s+Oxford$/i, "").trim() || data.h1;
  const whatsappUrl = whatsappHref(treatmentWhatsAppMessage(treatmentName));
  const path = data.canonical.replace("https://www.theoxfordwellnessdoctor.com", "");
  const catalogCard = findCatalogCardByHref(path);
  const category = findCategoryForHref(path);
  const cataloguePrices = itemsForPath(path);
  const intro =
    data.howItWorks.intro?.trim() ||
    data.procedureSchema.description.trim() ||
    data.metaDescription;

  const priceRows =
    cataloguePrices.length > 0
      ? cataloguePrices.map((item) => ({ name: item.name, price: publicPrice(item) }))
      : [
          ...(data.consultation
            ? [{ name: data.consultation.name, price: data.consultation.price }]
            : []),
          ...data.pricing,
        ];

  const heroPrice =
    cataloguePrices[0] != null
      ? publicPrice(cataloguePrices[0])
      : data.priceValue;
  const heroPriceLabel =
    cataloguePrices[0]?.duration ||
    data.priceLabel ||
    (cataloguePrices[0] ? cataloguePrices[0].name : "");

  useSEO({
    title: data.title,
    description: data.metaDescription,
    canonical: data.canonical,
  });

  useEffect(() => {
    const BASE = "https://www.theoxfordwellnessdoctor.com";
    const isTreatmentSub = path.startsWith("/treatments/");
    const breadcrumbItems = isTreatmentSub
      ? [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: "Treatments", item: `${BASE}/treatments` },
          ...(category
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: category.name,
                  item: `${BASE}/treatments/${category.slug}`,
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: data.procedureSchema.name,
                  item: data.canonical,
                },
              ]
            : [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: data.procedureSchema.name,
                  item: data.canonical,
                },
              ]),
        ]
      : [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: data.procedureSchema.name, item: data.canonical },
        ];

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalProcedure",
          name: data.procedureSchema.name,
          description: data.procedureSchema.description,
          procedureType: "TherapeuticProcedure",
          status: "ActiveNotRecruiting",
          bodyLocation: data.procedureSchema.bodyLocation || "Face",
          preparation:
            "Initial consultation with Dr. Inga Taganova at The Oxford Wellness Doctor, Belsyre Court, 57 Woodstock Rd, Oxford OX2 6HJ.",
          followUp: "Two-week follow-up assessment included. Aftercare instructions provided.",
          performer: {
            "@type": "Physician",
            name: "Dr Inga Taganova",
            identifier: { "@type": "PropertyValue", name: "GMC Number", value: "4727817" },
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: data.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbItems,
        },
      ],
    };

    let script = document.getElementById("treatment-landing-schema") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "treatment-landing-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
    return () => {
      document.getElementById("treatment-landing-schema")?.remove();
    };
  }, [data, path, category]);

  return (
    <div className="min-h-screen bg-background pt-28">
      {/* Editorial hero */}
      <header className="container-page pb-12 md:pb-16">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li>
              <Link href="/treatments" className="hover:text-primary">
                Treatments
              </Link>
            </li>
            {category ? (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/treatments/${category.slug}`} className="hover:text-primary">
                    {category.name}
                  </Link>
                </li>
              </>
            ) : null}
            <li aria-hidden="true">/</li>
            <li className="text-foreground">{treatmentName}</li>
          </ol>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h1 className="mb-5 text-4xl text-foreground md:text-5xl">{data.h1}</h1>
            <p className="mb-6 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
              {intro}
            </p>

            <div className="mb-8 border-t border-border pt-5">
              <p className="text-2xl text-primary md:text-3xl">{heroPrice}</p>
              {heroPriceLabel ? (
                <p className="mt-1 text-sm text-muted-foreground">{heroPriceLabel}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={bookingUrl}
                id="book-cta-hero"
                className="js-book-cta"
                data-treatment={data.slug}
              >
                <Button className="h-11 w-full rounded-full bg-secondary px-7 text-sm font-medium text-secondary-foreground hover:bg-secondary/90 sm:w-auto">
                  Book a consultation
                </Button>
              </a>
              <a
                href={whatsappUrl}
                id="whatsapp-cta-hero"
                className="js-whatsapp-cta text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                data-treatment={data.slug}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp the clinic
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden bg-muted" style={{ aspectRatio: "4 / 5", minHeight: 280 }}>
              {catalogCard?.image ? (
                <img
                  src={catalogCard.image}
                  alt={catalogCard.imageAlt || treatmentName}
                  width={catalogCard.imageWidth}
                  height={catalogCard.imageHeight}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                  decoding="async"
                />
              ) : (
                <div className="h-full w-full bg-muted" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* What it helps with */}
      <section className="border-t border-border/60 bg-muted/40 py-14 md:py-16">
        <div className="container-page max-w-3xl">
          <h2 className="mb-6 text-2xl text-foreground md:text-3xl">{data.whoIsFor.heading}</h2>
          <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {data.whoIsFor.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-primary/40" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What happens at the appointment */}
      <section className="py-14 md:py-16">
        <div className="container-page max-w-3xl">
          <h2 className="mb-5 text-2xl text-foreground md:text-3xl">
            {data.howItWorks.heading}
          </h2>
          {data.howItWorks.intro ? (
            <p className="mb-6 text-[15px] leading-relaxed text-muted-foreground">
              {data.howItWorks.intro}
            </p>
          ) : null}
          <ol className="space-y-4">
            {data.howItWorks.steps.map((step, i) => (
              <li key={step} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                <span className="mt-0.5 font-medium tabular-nums text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          {data.howItWorks.sessionsInfo ? (
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
              {data.howItWorks.sessionsInfo}
            </p>
          ) : null}
          {data.downtime.description ? (
            <p className="mt-8 border-t border-border pt-6 text-[15px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">{data.downtime.heading}. </span>
              {data.downtime.description}
            </p>
          ) : null}
        </div>
      </section>

      {/* Pricing */}
      {priceRows.length > 0 ? (
        <section className="border-y border-border/60 bg-muted/40 py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Pricing</h2>
            <div className="border-t border-border">
              {priceRows.map((item) => (
                <div
                  key={item.name + item.price}
                  className="flex items-baseline justify-between gap-4 border-b border-border py-3.5"
                >
                  <p className="text-[15px] text-foreground">{item.name}</p>
                  <p className="whitespace-nowrap text-[15px] tabular-nums text-foreground">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Fees are confirmed before treatment. A consultation is booked separately when needed.
            </p>
            <Link
              href="/pricing"
              className="mt-3 inline-block text-sm text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              View all pricing
            </Link>
          </div>
        </section>
      ) : null}

      {/* FAQs */}
      {data.faqs.length > 0 ? (
        <section className="py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Common questions</h2>
            <FAQAccordion faqs={data.faqs} />
          </div>
        </section>
      ) : null}

      {/* Restrained booking close */}
      <section className="border-t border-border/60 bg-muted/40 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Book with Dr Inga</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Doctor-led care at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={bookingUrl}
              id="book-cta-footer"
              className="js-book-cta"
              data-treatment={data.slug}
            >
              <Button className="h-11 w-full rounded-full bg-secondary px-7 text-sm font-medium text-secondary-foreground hover:bg-secondary/90 sm:w-auto">
                Book a consultation
              </Button>
            </a>
            <a
              href={whatsappUrl}
              id="whatsapp-cta-footer"
              className="js-whatsapp-cta text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              data-treatment={data.slug}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="tel:+447739309380"
              id="call-cta-footer"
              className="js-call-cta text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              data-treatment={data.slug}
            >
              07739 309380
            </a>
          </div>
        </div>
      </section>

      <ConcernsThisMayHelp path={path} />
      <RelatedTreatments currentSlug={data.slug} />
    </div>
  );
}
