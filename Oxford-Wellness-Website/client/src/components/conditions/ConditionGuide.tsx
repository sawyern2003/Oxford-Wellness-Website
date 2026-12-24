import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { FieldGuide, GuideBook } from "@/components/treatments/FieldGuide";
import {
  conditionOneLiner,
  conditionPath,
  type ConditionGroupId,
  type ConditionPageData,
} from "@/data/conditions";

export const paintings: Record<ConditionGroupId, string> = {
  midlife: "/images/home/plate-olive-blossom-720.webp",
  "intimate-health": "/images/home/plate-rose-720.webp",
  skin: "/images/home/plate-peony-720.webp",
  body: "/images/home/plate-hydrangea-720.webp",
};

export const textLink =
  "font-medium text-primary underline decoration-primary/40 underline-offset-[5px] transition-colors hover:decoration-primary";

type ConditionGuideProps = {
  crumbs: { name: string; path: string }[];
  group: ConditionGroupId;
  title: ReactNode;
  intro: string;
  links?: ReactNode;
  children: ReactNode;
};

export function ConditionGuide({ crumbs, group, title, intro, links, children }: ConditionGuideProps) {
  return (
    <FieldGuide
      directory={crumbs.length < 3}
      title={title}
      painting={paintings[group]}
      links={links}
      navigation={
        <nav aria-label="Breadcrumb" className="guide-crumbs">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            {[{ name: "Home", path: "/" }, ...crumbs].map(({ name, path }, index) => (
              <li key={path} className="flex items-baseline gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {index === crumbs.length ? (
                  <span aria-current="page" className="text-primary">{name}</span>
                ) : (
                  <Link href={path} className="underline-offset-4 hover:underline">{name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      }
    >
      <p className="guide-intro">{intro}</p>
      {children}
    </FieldGuide>
  );
}

export function BookLink() {
  return <GuideBook>Book a consultation</GuideBook>;
}

export function ConsultationInvitation() {
  return (
    <section className="container-page mt-20 md:mt-32">
      <div className="flex flex-col items-center gap-6 md:flex-row md:gap-16">
        <img src="/images/home/belsyre-exterior-1024.webp" alt="" width={1024} loading="lazy"
          className="w-3/4 max-h-72 object-contain mix-blend-multiply md:w-[42%] md:max-h-96" />
        <div className="max-w-lg">
          <h2 className="guide-heading">Unsure <em>what to book?</em></h2>
          <p className="mt-5 text-base leading-relaxed">
            You can start by describing what’s changed. Ask the clinic which appointment to
            choose, or book a consultation with Dr Inga Taganova, GP, at Belsyre Court in Oxford.
          </p>
          <div className="guide-links mt-6">
            <BookLink />
            <Link href="/contact" className="clinic-link">Ask the clinic for guidance</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ConditionRow({
  condition,
  description = conditionOneLiner(condition),
}: {
  condition: ConditionPageData;
  description?: string;
}) {
  const href = conditionPath(condition);
  return (
    <li>
      <Link href={href} className="guide-entry">
        <div>
          <h3 className="guide-name">{condition.name}</h3>
          <p className="guide-description">{description}</p>
        </div>
        <ArrowRight aria-hidden="true" size={21} strokeWidth={1.4} />
      </Link>
    </li>
  );
}
