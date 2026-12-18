import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { getTreatmentGlance, type AtAGlanceItem, type AtAGlanceIcon } from "@/data/treatmentGlance";
import { itemsForPath, publicPrice } from "@/data/catalogue";
import { treatmentWhatsAppMessage, whatsappHref } from "@/lib/whatsapp";
import {
  findCatalogCardByHref,
  findCategoryForHref,
} from "@/data/treatmentCategories";
import RelatedTreatments from "./RelatedTreatments";
import ConcernsThisMayHelp from "./ConcernsThisMayHelp";

export interface PricingItem {
  name: string;
  price: string;
}

export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { col1: string; col2: string; col3?: string }[];
  tableHeaders?: string[];
  note?: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export type { AtAGlanceItem, AtAGlanceIcon };

export interface TreatmentPageData {
  title: string;
  metaDescription: string;
  canonical: string;
  h1: string;
  intro: string;
  treatmentName?: string;
  summary?: string;
  highlights?: string[];
  atAGlance?: AtAGlanceItem[];
  sections: ContentSection[];
  pricing: PricingItem[];
  faqs: FAQItem[];
  procedureSchema: {
    name: string;
    description: string;
    bodyLocation?: string;
  };
  relatedLinks?: { label: string; href: string }[];
}

const PROMO_SECTION = /why choose|why doctor|why a gmc|why the oxford/i;
const BOOKING_FAQ = /how do i book/i;
const PRICE_FAQ = /how much|cost|price|fee/i;

function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border">
      {faqs.map((faq, i) => (
        <div key={i}>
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

function extractHighlights(sections: ContentSection[]): string[] {
  const section = sections.find(
    (s) => s.bullets?.length && /what|treat|benefit|concern|area|who is|symptom/i.test(s.heading),
  );
  return section?.bullets?.slice(0, 6) ?? [];
}

function extractProcedureSteps(sections: ContentSection[]): string[] {
  const section = sections.find((s) =>
    /procedure|what to expect|treatment process|the treatment|how .* (is|are) |management|diagnos/i.test(
      s.heading,
    ),
  );
  if (!section) return [];

  const steps: string[] = [];
  if (section.paragraphs?.[0]) steps.push(section.paragraphs[0]);
  if (section.paragraphs?.[1]) steps.push(section.paragraphs[1]);
  if (steps.length < 2 && section.bullets?.length) {
    steps.push(...section.bullets.slice(0, 3 - steps.length));
  }
  return steps.slice(0, 3);
}

function filterFaqs(faqs: FAQItem[]): FAQItem[] {
  return faqs.filter((f) => !BOOKING_FAQ.test(f.q) && !PRICE_FAQ.test(f.q)).slice(0, 6);
}

function filterSections(sections: ContentSection[]): ContentSection[] {
  return sections.filter((s) => !PROMO_SECTION.test(s.heading));
}

function relatedSlugFromPath(path: string): string {
  return path.replace(/^\//, "").replace(/^treatments\//, "");
}

export default function TreatmentPageTemplate({ data }: { data: TreatmentPageData }) {
  const glance = getTreatmentGlance(data.canonical);
  const detailPath = data.canonical.replace("https://www.theoxfordwellnessdoctor.com", "");
  const category = findCategoryForHref(detailPath);
  const catalogCard = findCatalogCardByHref(detailPath);
  const cataloguePrices = itemsForPath(detailPath);
  const priceRows = cataloguePrices.length
    ? cataloguePrices.map((item) => ({ name: item.name, price: publicPrice(item) }))
    : data.pricing.length
      ? data.pricing
      : [{ name: data.treatmentName ?? data.h1, price: "Price on consultation" }];
  const bookingHref = cataloguePrices[0]?.bookingUrl ?? "/book";
  const treatmentName = data.treatmentName ?? glance?.treatmentName ?? data.h1.split(" in Oxford")[0];
  const summary = data.summary ?? glance?.summary ?? data.intro;
  const highlights = (data.highlights ?? glance?.highlights ?? extractHighlights(data.sections)).slice(0, 6);
  const procedureSteps = extractProcedureSteps(data.sections);
  const displayFaqs = filterFaqs(data.faqs);
  const detailSections = filterSections(data.sections);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const whatsappUrl = whatsappHref(treatmentWhatsAppMessage(treatmentName));
  const heroPrice = priceRows[0]?.price ?? "Price on consultation";
  const heroPriceLabel = cataloguePrices[0]?.duration ?? priceRows[0]?.name ?? "";

  useSEO({
    title: data.title,
    description: data.metaDescription,
    canonical: data.canonical,
  });

  useEffect(() => {
    const BASE = "https://www.theoxfordwellnessdoctor.com";
    const path = data.canonical.replace(BASE, "");
    const isTreatmentSub = path.startsWith("/treatments/");
    const breadcrumbItems = isTreatmentSub
      ? [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: "Treatments", item: `${BASE}/treatments` },
          { "@type": "ListItem", position: 3, name: data.procedureSchema.name, item: data.canonical },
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

    let script = document.getElementById("treatment-schema") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "treatment-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
    return () => {
      document.getElementById("treatment-schema")?.remove();
    };
  }, [data]);

  return (
    <div className="min-h-screen bg-background pt-28">
      <header className="container-page pb-16 md:pb-24">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li>
              <Link href="/treatments" className="editorial-link">
                Treatments
              </Link>
            </li>
            {category ? (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/treatments/${category.slug}`} className="editorial-link">
                    {category.name}
                  </Link>
                </li>
              </>
            ) : null}
            <li aria-hidden="true">/</li>
            <li className="text-foreground">{treatmentName}</li>
          </ol>
        </nav>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={catalogCard?.image ? "lg:col-span-5" : "lg:col-span-8"}>
            <h1
              className="mb-6 text-foreground"
              style={{ fontSize: "clamp(2.35rem, 4vw, 3.75rem)", lineHeight: 1.1 }}
            >
              {treatmentName}
            </h1>
            <p className="mb-8 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
              {summary}
            </p>

            <div className="mb-8 hairline-y pt-5">
              <p
                className="text-primary"
                style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.75rem, 2.4vw, 2.5rem)" }}
              >
                {heroPrice}
              </p>
              {heroPriceLabel ? (
                <p className="mt-1 text-sm text-muted-foreground">{heroPriceLabel}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href={bookingHref}>
                <Button className="h-11 w-full rounded-[3px] bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto">
                  Book a consultation
                </Button>
              </Link>
              <a
                href={whatsappUrl}
                className="js-whatsapp-cta editorial-link text-sm font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp the clinic
              </a>
            </div>
          </div>

          {catalogCard?.image ? (
            <div className="lg:col-span-7">
              <div
                className="media-rounded overflow-hidden bg-muted"
                style={{ aspectRatio: "4 / 5", minHeight: 280 }}
              >
                <img
                  src={catalogCard.image}
                  alt={catalogCard.imageAlt || treatmentName}
                  width={catalogCard.imageWidth}
                  height={catalogCard.imageHeight}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          ) : null}
        </div>
      </header>

      {(highlights.length > 0 || procedureSteps.length > 0) && (
        <section className="border-t border-border/60 bg-muted/40 py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <div className="grid gap-12 md:grid-cols-2 md:gap-14">
              {highlights.length > 0 && (
                <div>
                  <h2 className="mb-5 text-2xl text-foreground">What it helps with</h2>
                  <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                    {highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-primary/40" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {procedureSteps.length > 0 && (
                <div>
                  <h2 className="mb-5 text-2xl text-foreground">What to expect</h2>
                  <ol className="space-y-4">
                    {procedureSteps.map((step, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-0.5 font-medium tabular-nums text-primary">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {priceRows.length > 0 && (
        <section className="py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Pricing</h2>
            <div className="border-t border-border">
              {priceRows.map((item) => (
                <div
                  key={item.name}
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
      )}

      {displayFaqs.length > 0 && (
        <section className="border-y border-border/60 bg-muted/40 py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Common questions</h2>
            <FAQAccordion faqs={displayFaqs} />
          </div>
        </section>
      )}

      {detailSections.length > 0 && (
        <section className="py-10 md:py-12">
          <div className="container-page max-w-3xl">
            <button
              type="button"
              onClick={() => setDetailsOpen(!detailsOpen)}
              className="group flex w-full items-center justify-between border-b border-border py-3 text-left"
            >
              <span className="text-lg text-foreground">More about this treatment</span>
              {detailsOpen ? (
                <ChevronUp size={18} className="text-muted-foreground" />
              ) : (
                <ChevronDown size={18} className="text-muted-foreground" />
              )}
            </button>
            <AnimatePresence>
              {detailsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-8 pt-8">
                    {detailSections.map((section, i) => (
                      <div key={i}>
                        <h3 className="mb-3 text-xl text-foreground">{section.heading}</h3>
                        {section.paragraphs?.map((p, j) => (
                          <p key={j} className="mb-3 text-[15px] leading-relaxed text-muted-foreground">
                            {p}
                          </p>
                        ))}
                        {section.bullets && (
                          <ul className="mt-2 space-y-2">
                            {section.bullets.map((b, j) => (
                              <li
                                key={j}
                                className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground"
                              >
                                <span
                                  className="mt-2.5 h-px w-4 shrink-0 bg-primary/40"
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {section.table && (
                          <div className="mt-4 overflow-x-auto">
                            <table className="w-full border-collapse text-sm">
                              {section.tableHeaders && (
                                <thead>
                                  <tr className="border-b border-border">
                                    {section.tableHeaders.map((h, j) => (
                                      <th
                                        key={j}
                                        className="px-0 py-2 pr-4 text-left text-xs font-medium text-foreground"
                                      >
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                              )}
                              <tbody>
                                {section.table.map((row, j) => (
                                  <tr key={j} className="border-b border-border/70">
                                    <td className="py-2.5 pr-4 text-muted-foreground">{row.col1}</td>
                                    <td className="py-2.5 pr-4 text-muted-foreground">{row.col2}</td>
                                    {row.col3 && (
                                      <td className="py-2.5 text-muted-foreground">{row.col3}</td>
                                    )}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                        {section.note && (
                          <p className="mt-3 border-l border-primary/30 pl-3 text-sm text-muted-foreground">
                            {section.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      )}

      <section className="border-t border-border/60 bg-primary py-16 md:py-24 text-primary-foreground">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-primary-foreground md:text-3xl">Book with Dr Inga</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/75">
            Doctor-led care at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href={bookingHref}>
              <Button className="h-11 w-full rounded-[3px] bg-[#F5ECDC] px-7 text-sm font-medium text-primary hover:bg-[#F5ECDC]/90 sm:w-auto border-0">
                Book a consultation
              </Button>
            </Link>
            <a
              href={whatsappUrl}
              className="js-whatsapp-cta text-sm font-medium text-[#F5ECDC] underline decoration-[#F5ECDC]/40 underline-offset-4 hover:decoration-[#F5ECDC]"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="tel:+447739309380"
              className="js-call-cta text-sm font-medium text-[#F5ECDC] underline decoration-[#F5ECDC]/40 underline-offset-4 hover:decoration-[#F5ECDC]"
            >
              07739 309380
            </a>
          </div>
        </div>
      </section>

      <ConcernsThisMayHelp path={detailPath.startsWith("/") ? detailPath : `/${detailPath}`} />
      <RelatedTreatments currentSlug={relatedSlugFromPath(detailPath)} />
    </div>
  );
}
