import { useMemo, useState } from "react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import {
  ConditionRow,
  ConsultationInvitation,
  BookLink,
  ConditionGuide,
  paintings,
  textLink,
} from "@/components/conditions/ConditionGuide";
import { GuideSearch } from "@/components/treatments/FieldGuide";
import {
  CONDITION_GROUPS,
  conditionPath,
  getJumpConditions,
  type ConditionGroupId,
} from "@/data/conditions";
import { searchConditions } from "./search";

const crumbs = [{ name: "Conditions", path: "/conditions" }];

export default function ConditionsDirectory() {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState<ConditionGroupId | "all">("all");

  useSEO({
    title: "Conditions | The Oxford Wellness Doctor",
    description:
      "Browse common skin, body, midlife and intimate conditions. Doctor-led consultations with Dr Inga Taganova, GP, in Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/conditions",
  });
  useBreadcrumbSchema(crumbs);

  const query = search.trim();
  const matches = useMemo(() => searchConditions(query), [query]);
  const groups = CONDITION_GROUPS.map((group) => ({
    ...group,
    items: matches.filter(({ condition }) => condition.group === group.id),
  }));
  const selected = groups.find((group) => group.id === activeGroup);
  const visible = selected?.items ?? matches;
  const shortcuts = getJumpConditions().filter((item) => !selected || item.group === selected.id);

  function reset() {
    setSearch("");
    setActiveGroup("all");
    document.getElementById("condition-search")?.focus();
  }

  return (
    <div className="field-guide home-paper">
      <ConditionGuide
        crumbs={crumbs}
        group={
          selected?.id ??
          (query ? visible[0]?.condition.group : groups.find((group) => group.items.length)?.id) ??
          CONDITION_GROUPS[0].id
        }
        title={<>Conditions <em>&amp; symptoms</em></>}
        intro="Start with a change you’ve noticed. Each guide explains common signs and what you can discuss with Dr Inga Taganova, GP."
        links={<>
          <BookLink />
          <Link href="/treatments" className="clinic-link">Browse treatments</Link>
        </>}
      >
        <GuideSearch id="condition-search" resultsId="condition-results" label="What have you noticed?"
          placeholder="Try “night sweats”" query={search} onChange={setSearch} />
        {!query && shortcuts.length > 0 && (
          <details className="mt-4 text-sm text-primary">
            <summary className="cursor-pointer py-1.5 font-medium hover:underline">Common concerns</summary>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-3">
              {shortcuts.map((item) => (
                <Link key={item.slug} href={conditionPath(item)} className={textLink}>{item.name}</Link>
              ))}
            </div>
          </details>
        )}
        <div role="group" aria-label="Filter by area" className="guide-filters">
            {[{ id: "all" as const, title: "All", items: matches }, ...groups].map((group) => (
              <button
                key={group.id}
                type="button"
                aria-pressed={activeGroup === group.id}
                onClick={() => setActiveGroup(group.id)}
              >
                {group.title} <sup>{group.items.length}</sup>
              </button>
            ))}
        </div>
        <div id="condition-results" tabIndex={-1} className="guide-results">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
            <p role="status" aria-atomic="true" className={selected || query ? "min-w-0 break-words text-muted-foreground" : "sr-only"}>
              {visible.length} {visible.length === 1 ? "condition" : "conditions"}
              {selected && ` in ${selected.title}`}{query && ` matching “${query}”`}
            </p>
            {(selected || query) && <button onClick={reset} className={`${textLink} py-2`}>Clear all</button>}
          </div>
        {!visible.length ? (
          <section className="max-w-xl py-9">
            <h2 className="text-4xl text-primary">No matching concerns</h2>
            <p className="mt-4 text-base leading-relaxed">
              {matches.length ? (
                <button onClick={() => setActiveGroup("all")} className={textLink}>
                  Show matches in other areas
                </button>
              ) : (
                <>Try a shorter search, such as “sleep” or “skin”, or <button onClick={reset} className={textLink}>browse all conditions</button>.</>
              )}
            </p>
          </section>
        ) : (
          <div>
            {(query && !selected
              ? [{ id: "search", title: "Search results", intro: "", items: visible }]
              : selected ? [selected] : groups
            ).map(({ id, title, intro, items }) => (
              <section key={id} data-plate={items.length ? paintings[items[0].condition.group] : undefined} className="guide-group">
                <h2 className="guide-heading">{title}</h2>
                {intro && <p className="guide-description">{intro}</p>}
                <ul className="guide-entries mt-5">
                  {items.map(({ condition, description }) => (
                    <ConditionRow key={condition.slug} condition={condition} description={description} />
                  ))}
                </ul>
                <div className="guide-links mt-3 justify-between">
                  {intro && (
                    <Link href={`/conditions/${id}`} className={textLink}>
                      Explore {title.toLowerCase()} concerns
                    </Link>
                  )}
                  <a href="#condition-search" className={textLink}>Back to search</a>
                </div>
              </section>
            ))}
          </div>
        )}
        </div>
      </ConditionGuide>
      <ConsultationInvitation />
    </div>
  );
}
