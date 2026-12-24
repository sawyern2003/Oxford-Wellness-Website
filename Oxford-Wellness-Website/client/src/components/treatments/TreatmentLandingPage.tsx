import { DetailList, DetailSection } from "./DetailContent";
import TreatmentDetail from "./TreatmentDetail";
import type { FAQItem, PricingItem } from "./TreatmentPageTemplate";

export interface TreatmentLandingPageData {
  slug: string;
  bookingUrl?: string;
  h1: string;
  title: string;
  metaDescription: string;
  canonical: string;
  priceLabel: string;
  priceValue: string;
  whoIsFor: { heading: string; items: string[] };
  howItWorks: {
    heading: string;
    intro?: string;
    steps: string[];
    sessionsInfo?: string;
  };
  downtime: { heading: string; description: string };
  trust: { heading: string; items: string[] };
  faqs: FAQItem[];
  pricing: PricingItem[];
  consultation?: PricingItem | null;
  procedureSchema: {
    name: string;
    description: string;
    bodyLocation?: string;
  };
}

export default function TreatmentLandingPage({
  data,
  image,
  imageAlt,
}: {
  data: TreatmentLandingPageData;
  image?: string;
  imageAlt?: string;
}) {
  const { whoIsFor, howItWorks, downtime, trust } = data;
  const treatmentName = data.procedureSchema.name.replace(/\s+Oxford$/i, "").trim() || data.h1;

  return (
    <TreatmentDetail data={data} treatmentName={treatmentName} image={image} imageAlt={imageAlt}>
      <DetailSection heading={whoIsFor.heading}>
        <DetailList items={whoIsFor.items} />
      </DetailSection>
      <DetailSection heading={howItWorks.heading}>
        {howItWorks.intro && <p>{howItWorks.intro}</p>}
        <ol className="list-decimal space-y-3 pl-5 marker:font-medium marker:text-primary">
          {howItWorks.steps.map((step) => <li key={step} className="pl-2">{step}</li>)}
        </ol>
        {howItWorks.sessionsInfo && <p>{howItWorks.sessionsInfo}</p>}
      </DetailSection>
      <DetailSection heading={downtime.heading}>
        <p>{downtime.description}</p>
      </DetailSection>
      <DetailSection heading={trust.heading}>
        <DetailList items={trust.items} />
      </DetailSection>
    </TreatmentDetail>
  );
}
