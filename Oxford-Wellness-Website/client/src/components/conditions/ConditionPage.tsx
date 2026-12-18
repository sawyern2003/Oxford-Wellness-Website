import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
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
import { CONSULTATION_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/whatsapp";

type ConditionPageProps = {
  condition: ConditionPageData;
};

function FAQAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border">
      {faqs.map((faq, i) => (
        <div key={faq.q}>
          <button
            type="button"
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

export default function ConditionPage({ condition }: ConditionPageProps) {
  const groupTitle = getGroupTitle(condition.group);
  const path = conditionPath(condition);
  const relatedTreatments = condition.related;
  const relatedConditions = getRelatedConditions(condition).slice(0, 6);
  const whatsappUrl = whatsappHref(CONSULTATION_WHATSAPP_MESSAGE);

  useSEO({
    title: condition.title,
    description: condition.metaDescription,
    canonical: `https://www.theoxfordwellnessdoctor.com${path}`,
  });
  useBreadcrumbSchema([
    { name: "Conditions", path: "/conditions" },
    { name: groupTitle, path: `/conditions/${condition.group}` },
    { name: condition.name, path },
  ]);

  return (
    <div className="min-h-screen bg-background pt-28">
      <header className="container-page pb-10 md:pb-14">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li>
              <Link href="/conditions" className="hover:text-primary">
                Conditions
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/conditions/${condition.group}`} className="hover:text-primary">
                {groupTitle}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">{condition.name}</li>
          </ol>
        </nav>

        <h1 className="mb-5 max-w-2xl text-4xl text-foreground md:text-5xl">{condition.name}</h1>
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground whitespace-pre-line">
          {condition.intro}
        </p>
      </header>

      <section className="border-t border-border/60 bg-muted/40 py-14 md:py-16">
        <div className="container-page max-w-3xl">
          <h2 className="mb-6 text-2xl text-foreground md:text-3xl">{condition.signsHeading}</h2>
          <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {condition.signs.map((sign) => (
              <li key={sign} className="flex gap-3">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-primary/40" aria-hidden="true" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 md:py-16">
        <div className="container-page max-w-3xl">
          <h2 className="mb-5 text-2xl text-foreground md:text-3xl">
            {condition.consultationHeading}
          </h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            {condition.consultationBody.map((para) => (
              <p key={para.slice(0, 48)}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {relatedTreatments.length ? (
        <section className="border-y border-border/60 bg-muted/40 py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Treatment options</h2>
            <ul className="divide-y divide-border border-t border-border">
              {relatedTreatments.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-baseline justify-between gap-4 py-4 text-[15px] text-foreground transition-colors hover:text-primary"
                  >
                    <span>{link.label}</span>
                    <span className="shrink-0 text-muted-foreground" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {relatedConditions.length ? (
        <section className="py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Related conditions</h2>
            <ul className="divide-y divide-border border-t border-border">
              {relatedConditions.map((link) => {
                const slug = link.href.split("/").pop() ?? "";
                const full = getCondition(slug);
                const note = full ? conditionOneLiner(full) : null;
                return (
                  <li key={link.href}>
                    <Link href={link.href} className="group block py-4">
                      <span className="text-[15px] text-foreground transition-colors group-hover:text-primary">
                        {link.label}
                      </span>
                      {note ? (
                        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground line-clamp-2">
                          {note}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {condition.faqs.length ? (
        <section className="border-t border-border/60 bg-muted/40 py-14 md:py-16">
          <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl text-foreground md:text-3xl">Common questions</h2>
            <FAQAccordion faqs={condition.faqs.slice(0, 5)} />
          </div>
        </section>
      ) : null}

      <section className="border-t border-border/60 bg-muted/40 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Book with Dr Inga</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Speak with Dr Inga Taganova, GP, at Belsyre Court in Oxford.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/book">
              <Button className="h-11 w-full rounded-full bg-secondary px-7 text-sm font-medium text-secondary-foreground hover:bg-secondary/90 sm:w-auto">
                Book a consultation
              </Button>
            </Link>
            <a
              href={whatsappUrl}
              className="js-whatsapp-cta text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
