import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import {
  conditionOneLiner,
  conditionPath,
  getCondition,
  getGroupTitle,
  getRelatedConditions,
  type ConditionPageData,
} from "@/data/conditions";
import { findCatalogCardByHref } from "@/data/treatmentCategories";
import { DetailDisclosure } from "@/components/treatments/DetailContent";
import { BookLink, ConsultationInvitation, ConditionGuide, textLink } from "./ConditionGuide";

type ConditionPageProps = {
  condition: ConditionPageData;
};

export default function ConditionPage({ condition }: ConditionPageProps) {
  const groupTitle = getGroupTitle(condition.group);
  const path = conditionPath(condition);
  const relatedConditions = getRelatedConditions(condition);
  const crumbs = [
    { name: "Conditions", path: "/conditions" },
    { name: groupTitle, path: `/conditions/${condition.group}` },
    { name: condition.name, path },
  ];

  useSEO({
    title: condition.title,
    description: condition.metaDescription,
    canonical: `https://www.theoxfordwellnessdoctor.com${path}`,
  });
  useBreadcrumbSchema(crumbs);

  return (
    <article className="field-guide home-paper">
      <ConditionGuide
        crumbs={crumbs}
        group={condition.group}
        title={condition.name}
        intro={condition.intro}
        links={<Link href="/conditions#condition-search" className={textLink}>Search all conditions</Link>}
      >
        <div className="guide-links mt-6">
          <BookLink />
          <a href="#consultation" className={`${textLink} text-sm`}>What to expect</a>
        </div>

        <section className="guide-chapter">
          <h2 className="guide-heading">{condition.signsHeading}</h2>
          <ul className="list-disc space-y-3 pl-5 marker:text-primary">
            {condition.signs.map((sign) => (
              <li key={sign} className="pl-2">{sign}</li>
            ))}
          </ul>
        </section>

        <section id="consultation" className="guide-chapter">
          <h2 className="guide-heading">{condition.consultationHeading}</h2>
          <div className="space-y-5">
            {condition.consultationBody.map((para) => <p key={para}>{para}</p>)}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm">
              <Link href="/contact" className={textLink}>Ask which appointment to book</Link>
              <Link href="/pricing" className={textLink}>View fees</Link>
            </div>
          </div>
        </section>

        {condition.faqs.length > 0 && (
          <section className="guide-chapter">
            <h2 className="guide-heading">Common <em>questions</em></h2>
            <div className="divide-y divide-primary/20 border-y border-primary/20">
              {condition.faqs.map((faq) => (
                <DetailDisclosure key={faq.q} title={faq.q}>
                  <p>{faq.a}</p>
                </DetailDisclosure>
              ))}
            </div>
          </section>
        )}
        {condition.related.length > 0 && (
          <section className="guide-chapter">
            <div>
              <h2 className="guide-heading">{condition.relatedHeading}</h2>
              <p className="mt-4 text-muted-foreground">
                You don’t need to choose a treatment before your appointment. Dr Inga will discuss
                which options might suit you.
              </p>
            </div>
            <ul className="divide-y divide-primary/20 border-y border-primary/20">
              {condition.related.map(({ href, label }) => {
                const option = findCatalogCardByHref(href);
                return (
                  <li key={href}>
                    <Link href={href} className="group flex items-center justify-between gap-5 py-5">
                      <div>
                        <h3 className="text-2xl text-primary decoration-1 underline-offset-4 group-hover:underline sm:text-[1.75rem]">{label}</h3>
                        {option && <p className="mt-2 text-[15px] text-muted-foreground">{option.description}</p>}
                        {option?.fromPrice && <p className="mt-2 text-sm font-medium text-primary">{option.fromPrice}</p>}
                      </div>
                      <ArrowRight size={21} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </ConditionGuide>

      {relatedConditions.length > 0 && (
        <section className="container-page py-12 md:py-16">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <h2 className="guide-heading">Related <em>conditions</em></h2>
            <Link href="/conditions" className={`${textLink} text-sm`}>Search all conditions</Link>
          </div>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {relatedConditions.map(({ label, href }) => {
              const related = getCondition(href.split("/").pop() ?? "");
              return (
                <li key={href} className="border-t border-primary/20">
                  <Link href={href} className="guide-entry">
                    <div>
                      <h3 className="guide-name">{label}</h3>
                      {related && <p className="guide-description">{conditionOneLiner(related)}</p>}
                    </div>
                    <ArrowRight aria-hidden size={20} strokeWidth={1.4} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <ConsultationInvitation />
    </article>
  );
}
