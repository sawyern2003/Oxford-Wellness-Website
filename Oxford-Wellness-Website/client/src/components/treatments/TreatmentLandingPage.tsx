import { useEffect } from "react";
import { Link } from "wouter";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCookieBannerOpen } from "@/hooks/useCookieBannerOpen";
import { useSEO } from "@/hooks/useSEO";
import { treatmentWhatsAppMessage, whatsappHref } from "@/lib/whatsapp";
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
  };

  procedureSchema: {
    name: string;
    description: string;
    bodyLocation?: string;
  };
}

interface StickyBarProps {
  slug: string;
  bookingUrl: string;
  whatsappUrl: string;
}

function StickyBar({ slug, bookingUrl, whatsappUrl }: StickyBarProps) {
  const cookieBannerOpen = useCookieBannerOpen();
  if (cookieBannerOpen) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg z-[45] safe-area-pb">
      <div className="px-4 py-3 flex items-center gap-2">
        <a
          href={bookingUrl}
          id="book-cta-sticky"
          className="js-book-cta flex-1"
          data-treatment={slug}
        >
          <Button className="w-full bg-primary text-white hover:bg-primary/90 rounded-full h-10 text-sm font-medium">
            Book consultation
          </Button>
        </a>
        <a
          href="tel:+447739309380"
          id="call-cta-sticky"
          className="js-call-cta"
          data-treatment={slug}
        >
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-full flex-shrink-0">
            <Phone size={18} />
          </Button>
        </a>
        <a
          href={whatsappUrl}
          id="whatsapp-cta-sticky"
          className="js-whatsapp-cta"
          data-treatment={slug}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-full flex-shrink-0">
            <MessageCircle size={18} />
          </Button>
        </a>
      </div>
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
  const intro =
    data.howItWorks.intro?.trim() ||
    data.procedureSchema.description.trim() ||
    data.metaDescription;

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
    <>
      <div className="min-h-screen bg-background pt-28 pb-24 md:pb-8">
        <header className="container-page pb-10 md:pb-14">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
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

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <div>
              <h1 className="mb-5 text-4xl text-foreground md:text-5xl">{data.h1}</h1>
              <p className="mb-6 max-w-[54ch] text-[15px] leading-relaxed text-muted-foreground">
                {intro}
              </p>
              <p className="mb-2 text-2xl font-medium text-primary md:text-3xl">{data.priceValue}</p>
              {data.priceLabel ? (
                <p className="mb-6 text-sm text-muted-foreground">{data.priceLabel}</p>
              ) : (
                <div className="mb-6" />
              )}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={bookingUrl} id="book-cta-hero" className="js-book-cta" data-treatment={data.slug}>
                  <Button className="h-11 w-full rounded-full bg-primary px-7 text-sm font-medium text-white hover:bg-primary/90 sm:w-auto">
                    Book consultation
                  </Button>
                </a>
                <a href="tel:+447739309380" id="call-cta-hero" className="js-call-cta" data-treatment={data.slug}>
                  <Button variant="outline" className="h-11 w-full rounded-full px-6 text-sm font-medium sm:w-auto">
                    <Phone size={16} className="mr-2" />
                    Call 07739 309380
                  </Button>
                </a>
                <a
                  href={whatsappUrl}
                  id="whatsapp-cta-hero"
                  className="js-whatsapp-cta"
                  data-treatment={data.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="h-11 w-full rounded-full px-6 text-sm font-medium sm:w-auto">
                    <MessageCircle size={16} className="mr-2" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            <div
              className="overflow-hidden bg-[#F5ECDC]"
              style={{ aspectRatio: "4 / 5", minHeight: 280 }}
            >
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
                <div className="h-full w-full bg-[#F5ECDC]" aria-hidden="true" />
              )}
            </div>
          </div>
        </header>

        <section className="border-t border-border/50 bg-[#F5ECDC]/55 py-12 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">{data.whoIsFor.heading}</h2>
            <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
              {data.whoIsFor.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-5 text-2xl text-foreground md:text-3xl">{data.howItWorks.heading}</h2>
            {data.howItWorks.intro ? (
              <p className="mb-6 text-[15px] leading-relaxed text-muted-foreground">
                {data.howItWorks.intro}
              </p>
            ) : null}
            <ol className="space-y-4">
              {data.howItWorks.steps.map((step, i) => (
                <li key={step} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <span className="mt-0.5 font-medium text-primary tabular-nums">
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
          </div>
        </section>

        <section className="border-y border-border/40 bg-[#F5ECDC]/35 py-12 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-4 text-2xl text-foreground md:text-3xl">{data.downtime.heading}</h2>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{data.downtime.description}</p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">{data.trust.heading}</h2>
            <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
              {data.trust.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border/40 bg-[#F5ECDC]/35 py-12 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Pricing</h2>
            <div className="border-t border-border/60">
              {data.consultation ? (
                <div className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3">
                  <p className="text-[15px] text-foreground">{data.consultation.name}</p>
                  <p className="whitespace-nowrap text-[15px] font-medium tabular-nums text-foreground">
                    {data.consultation.price}
                  </p>
                </div>
              ) : null}
              {data.pricing.map((item) => (
                <div
                  key={item.name + item.price}
                  className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3"
                >
                  <p className="text-[15px] text-foreground">{item.name}</p>
                  <p className="whitespace-nowrap text-[15px] tabular-nums text-foreground">{item.price}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Fees are confirmed before treatment. A consultation is booked separately.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-8 text-2xl text-foreground md:text-3xl">Frequently asked questions</h2>
            <div className="space-y-8">
              {data.faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="mb-2 text-lg text-foreground">{faq.q}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/50 bg-[#F5ECDC]/40 py-14 md:py-20">
          <div className="container-page max-w-xl">
            <h2 className="text-2xl text-foreground md:text-3xl">Ready to book your consultation?</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Book online, call, or message us on WhatsApp. Located at Belsyre Court, 57 Woodstock Road,
              Oxford OX2 6HJ.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={bookingUrl} id="book-cta-footer" className="js-book-cta" data-treatment={data.slug}>
                <Button className="h-11 w-full rounded-full bg-primary px-7 text-sm font-medium text-white hover:bg-primary/90 sm:w-auto">
                  Book consultation
                </Button>
              </a>
              <a href="tel:+447739309380" id="call-cta-footer" className="js-call-cta" data-treatment={data.slug}>
                <Button variant="outline" className="h-11 w-full rounded-full px-6 text-sm font-medium sm:w-auto">
                  <Phone size={16} className="mr-2" />
                  Call 07739 309380
                </Button>
              </a>
              <a
                href={whatsappUrl}
                id="whatsapp-cta-footer"
                className="js-whatsapp-cta"
                data-treatment={data.slug}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="h-11 w-full rounded-full px-6 text-sm font-medium sm:w-auto">
                  <MessageCircle size={16} className="mr-2" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </section>
      </div>

      <ConcernsThisMayHelp path={path} />
      <RelatedTreatments currentSlug={data.slug} />
      <StickyBar slug={data.slug} bookingUrl={bookingUrl} whatsappUrl={whatsappUrl} />
    </>
  );
}
