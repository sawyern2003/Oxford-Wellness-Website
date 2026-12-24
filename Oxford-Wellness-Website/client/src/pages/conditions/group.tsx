import { Link, useRoute } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import {
  BookLink,
  ConditionRow,
  ConsultationInvitation,
  ConditionGuide,
  textLink,
} from "@/components/conditions/ConditionGuide";
import NotFound from "@/pages/not-found";
import { CONDITION_GROUPS, getConditionsByGroup } from "@/data/conditions";

const firstSteps = {
  midlife: { label: "Women’s health consultations", href: "/womens-health-oxford" },
  "intimate-health": { label: "Intimate health consultations", href: "/sexual-wellness-oxford" },
  skin: { label: "Skin consultations", href: "/skin-consultation" },
  body: { label: "Ask which appointment to book", href: "/contact" },
};

export default function ConditionGroupHub({ group: groupProp }: { group?: string }) {
  const [, params] = useRoute("/conditions/:group");
  const groupId = groupProp ?? params?.group ?? "";
  const group = CONDITION_GROUPS.find((g) => g.id === groupId);
  const crumbs = [{ name: "Conditions", path: "/conditions" }];
  if (group) crumbs.push({ name: group.title, path: `/conditions/${group.id}` });

  useSEO({
    title: group
      ? `${group.documentTitle} | The Oxford Wellness Doctor`
      : "Conditions | The Oxford Wellness Doctor",
    description: group?.intro ?? "Browse conditions at The Oxford Wellness Doctor.",
    canonical: `https://www.theoxfordwellnessdoctor.com/conditions/${groupId || ""}`,
  });
  useBreadcrumbSchema(crumbs);

  if (!group) {
    return <NotFound />;
  }

  const items = getConditionsByGroup(group.id);
  const firstStep = firstSteps[group.id];

  return (
    <div className="field-guide home-paper">
      <ConditionGuide
        crumbs={crumbs}
        group={group.id}
        title={<>{group.title} <em>concerns</em></>}
        intro={group.intro}
        links={<Link href="/conditions#condition-search" className={textLink}>Search all conditions</Link>}
      >
        <div className="guide-links mt-6">
          <BookLink />
          <Link href={firstStep.href} className={`${textLink} text-sm`}>{firstStep.label}</Link>
        </div>
        <section className="guide-group">
          <h2 className="guide-heading">
            What have you <em>noticed?</em>
          </h2>
          <p className="guide-description">
            Choose a concern to read about common signs and what to expect at a consultation.
          </p>
          <ul className="guide-entries mt-5">
            {items.map((condition) => <ConditionRow key={condition.slug} condition={condition} />)}
          </ul>
        </section>
      </ConditionGuide>
      <ConsultationInvitation />
    </div>
  );
}
