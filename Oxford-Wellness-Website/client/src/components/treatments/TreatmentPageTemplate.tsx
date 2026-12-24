import { getTreatmentGlance, type AtAGlanceItem, type AtAGlanceIcon } from "@/data/treatmentGlance";
import { DetailDisclosure, DetailList, DetailSection } from "./DetailContent";
import TreatmentDetail from "./TreatmentDetail";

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

function ClinicalCopy({ section }: { section: ContentSection }) {
  return (
    <>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.bullets && <DetailList items={section.bullets} />}
      {section.table && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm leading-relaxed">
            <caption className="sr-only">{section.heading}</caption>
            {section.tableHeaders && (
              <thead>
                <tr className="border-b border-primary/25 text-primary">
                  {section.tableHeaders.map((header) => (
                    <th key={header} scope="col" className="py-3 pr-4 font-medium">{header}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-primary/15">
              {section.table.map((row) => (
                <tr key={row.col1} className="align-top">
                  <th scope="row" className="py-3 pr-4 font-medium">{row.col1}</th>
                  <td className="py-3 pr-4">{row.col2}</td>
                  {row.col3 != null && <td className="py-3">{row.col3}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.note && <p className="text-sm leading-relaxed text-muted-foreground">{section.note}</p>}
    </>
  );
}

export default function TreatmentPageTemplate({ data }: { data: TreatmentPageData }) {
  const glance = getTreatmentGlance(data.canonical);
  const treatmentName = data.treatmentName ?? glance?.treatmentName ?? data.h1.split(" in Oxford")[0];
  const summary = data.summary ?? glance?.summary;
  const atAGlance = data.atAGlance ?? glance?.atAGlance ?? [];
  const highlights = data.highlights ?? glance?.highlights;
  const overview = !highlights?.length ? data.sections.find((section) => section.bullets?.length) : undefined;
  const appointment = data.sections.find((section) => /what to expect at your consultation/i.test(section.heading));
  const remaining = data.sections.filter((section) => section !== overview && section !== appointment);

  return (
    <TreatmentDetail data={data} treatmentName={treatmentName} summary={summary}>
      {atAGlance.length > 0 && (
        <DetailSection heading="At a glance">
          <dl className="grid gap-5 sm:grid-cols-2">
            {atAGlance.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-medium text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </DetailSection>
      )}
      <DetailSection heading={overview?.heading ?? "What we can help with"}>
        {data.intro !== summary && <p>{data.intro}</p>}
        {overview && <ClinicalCopy section={overview} />}
        {highlights?.length ? <DetailList items={highlights} /> : null}
      </DetailSection>
      {appointment && appointment !== overview && (
        <DetailSection heading={appointment.heading}>
          <ClinicalCopy section={appointment} />
        </DetailSection>
      )}
      {remaining.length > 0 && (
        <DetailSection heading="More about your care">
          <div className="divide-y divide-primary/15">
            {remaining.map((section) => (
              <DetailDisclosure key={section.heading} title={section.heading}>
                <ClinicalCopy section={section} />
              </DetailDisclosure>
            ))}
          </div>
        </DetailSection>
      )}
    </TreatmentDetail>
  );
}
