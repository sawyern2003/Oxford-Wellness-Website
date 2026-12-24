import type { ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { FieldGuide } from "./FieldGuide";
import { findCatalogCardByHref, findCategoryForHref } from "@/data/treatmentCategories";
import { treatmentWhatsAppMessage, whatsappHref } from "@/lib/whatsapp";
import ConcernsThisMayHelp from "./ConcernsThisMayHelp";
import RelatedTreatments from "./RelatedTreatments";
import { DetailActions, LandingStickyBar } from "./DetailActions";
import { DetailDisclosure, DetailSection } from "./DetailContent";
import { detailFees } from "./detailFees";
import { useTreatmentMetadata } from "./useTreatmentMetadata";
import type { TreatmentLandingPageData } from "./TreatmentLandingPage";
import type { TreatmentPageData } from "./TreatmentPageTemplate";

type Props = {
  data: TreatmentLandingPageData | TreatmentPageData;
  treatmentName: string;
  summary?: string;
  image?: string;
  imageAlt?: string;
  children: ReactNode;
};

export default function TreatmentDetail({ data, treatmentName, summary, image, imageAlt, children }: Props) {
  const [location] = useLocation();
  // Two older canonicals use shorter slugs than their catalogue and diary entries.
  const path = location.startsWith("/treatments/")
    ? location.replace(/\/$/, "")
    : new URL(data.canonical).pathname;
  const slug = path.split("/").pop()!;
  const landing = "slug" in data;
  const category = findCategoryForHref(path);
  const card = findCatalogCardByHref(path);
  const painting = image ?? card?.image;
  const intro = summary || card?.description || data.procedureSchema.description || data.metaDescription;
  const { fees, consultation, example, bookingUrl } = detailFees(path, data);
  const contact = {
    slug: landing ? data.slug : slug,
    bookingUrl: landing ? data.bookingUrl ?? `/book?treatment=${slug}` : bookingUrl ?? "/book",
    whatsappUrl: whatsappHref(treatmentWhatsAppMessage(treatmentName)),
  };
  useTreatmentMetadata(data, category);

  return (
    <article className="home-paper field-guide">
      <FieldGuide
        painting={painting ?? "/images/home/plate-peony-720.webp"}
        alt={imageAlt ?? card?.imageAlt ?? ""}
        title={data.h1.endsWith(" in Oxford") ? (
          <>{data.h1.slice(0, -" in Oxford".length)} <em>in Oxford</em></>
        ) : data.h1}
        links={<>
          <Link className="clinic-link" href="/treatments">All treatments</Link>
          {fees.length > 0 && <a href="#treatment-prices" className="clinic-link">Fees</a>}
          {data.faqs.length > 0 && <a href="#treatment-questions" className="clinic-link">Questions</a>}
        </>}
        navigation={
        <nav aria-label="Breadcrumb" className="guide-crumbs">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 [&_a:hover]:underline [&_a]:underline-offset-4">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/treatments">Treatments</Link></li>
            {category && (
              <>
                <li aria-hidden="true">/</li>
                <li><Link href={`/treatments/${category.slug}`}>{category.name}</Link></li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-primary">{treatmentName}</li>
          </ol>
        </nav>
        }
      >
          <div>
            <p className="guide-intro">{intro}</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <Link href="/about" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                Dr Inga Taganova, GP
              </Link>
              <span>GMC 4727817</span>
            </p>
            {example && (
              <div className="my-6 border-y border-primary/20 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-serif text-3xl font-medium leading-tight">{example.price}</span>
                    <span className="text-sm">{example.name}</span>
                  </p>
                  <a href="#treatment-prices" className="inline-flex items-center gap-1 py-1 text-sm font-medium underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                    View fees <ArrowDown aria-hidden="true" size={14} />
                  </a>
                </div>
                {consultation && (
                  <p className="mt-2 text-sm text-muted-foreground">Separate consultation: {consultation.price}</p>
                )}
              </div>
            )}
            <div className="mt-6">
              <DetailActions position="hero" contact={contact} />
            </div>
          </div>
          {children}
          {fees.length > 0 && (
            <DetailSection
              id="treatment-prices"
              heading="Fees"
              aside={
                <Link href="/pricing" className="mt-3 inline-flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
                  All clinic fees <ArrowRight aria-hidden="true" size={15} />
                </Link>
              }
            >
              <dl className="space-y-4">
                {(consultation ? [consultation, ...fees] : fees).map((row) => (
                  <div className="carte-row" key={row.name}>
                    <dt>{row.name}</dt>
                    <dd className="max-w-[12ch] text-right font-medium tabular-nums text-primary sm:max-w-none">
                      {row.price}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Fees are confirmed before treatment.{consultation && " A consultation is booked separately."}
              </p>
              <a
                className="js-book-cta inline-flex items-center gap-2 py-2 text-sm font-medium text-primary underline underline-offset-4 hover:decoration-primary/40"
                data-treatment={contact.slug}
                href={contact.bookingUrl}
              >
                Check availability <ArrowRight size={16} aria-hidden="true" />
              </a>
            </DetailSection>
          )}
          {data.faqs.length > 0 && (
            <DetailSection heading="Frequently asked questions" id="treatment-questions">
              <div className="divide-y divide-primary/20 border-y border-primary/20">
                {data.faqs.map((faq, index) => (
                  <DetailDisclosure key={faq.q} title={faq.q} testId={`faq-${index}`}>
                    <p>{faq.a}</p>
                  </DetailDisclosure>
                ))}
              </div>
            </DetailSection>
          )}
        <DetailSection heading="Book with Dr Inga Taganova">
          <p>Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ</p>
          <DetailActions position="footer" contact={contact} />
        </DetailSection>
        <ConcernsThisMayHelp path={path} />
        <RelatedTreatments currentSlug={slug} fallback={landing ? undefined : data.relatedLinks} />
      </FieldGuide>
      {landing && <LandingStickyBar contact={contact} />}
    </article>
  );
}
