import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import DirectoryCard from "@/components/directory/DirectoryCard";
import DirectoryFilters from "@/components/directory/DirectoryFilters";
import {
  CONDITION_GROUPS,
  conditionCatalogCards,
  conditionOneLiner,
  conditionPath,
  conditions,
  conditionsHubIntro,
  getJumpConditions,
  type ConditionPageData,
} from "@/data/conditions";

function matchesSearch(condition: ConditionPageData, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    condition.name.toLowerCase().includes(q) ||
    condition.intro.toLowerCase().includes(q) ||
    condition.signs.some((s) => s.toLowerCase().includes(q))
  );
}

export default function ConditionsDirectory() {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState<string>("all");

  useSEO({
    title: "Conditions | The Oxford Wellness Doctor",
    description:
      "Browse common midlife, intimate, skin and body conditions. Doctor-led consultations with Dr Inga Taganova, GP, in Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/conditions",
  });
  useBreadcrumbSchema([{ name: "Conditions", path: "/conditions" }]);

  const artBySlug = useMemo(() => {
    const map = new Map(
      conditionCatalogCards().map((card) => [card.href, card] as const),
    );
    return map;
  }, []);

  const filtered = useMemo(
    () => conditions.filter((c) => matchesSearch(c, search.trim())),
    [search],
  );

  const filterOptions = useMemo(() => {
    const allCount = filtered.length;
    return [
      { id: "all", label: "All", count: allCount },
      ...CONDITION_GROUPS.map((group) => ({
        id: group.id,
        label: group.title,
        count: filtered.filter((c) => c.group === group.id).length,
      })),
    ];
  }, [filtered]);

  const visibleGroups = useMemo(() => {
    const groups =
      activeGroup === "all"
        ? CONDITION_GROUPS
        : CONDITION_GROUPS.filter((g) => g.id === activeGroup);

    return groups
      .map((group, index) => {
        const cards = filtered.filter((c) => c.group === group.id);
        return { group, cards, sectionNumber: index + 1 };
      })
      .filter((section) => section.cards.length > 0);
  }, [activeGroup, filtered]);

  const jumpConditions = useMemo(() => {
    const visibleSlugs = new Set(
      filtered
        .filter((c) => activeGroup === "all" || c.group === activeGroup)
        .map((c) => c.slug),
    );
    return getJumpConditions().filter((c) => visibleSlugs.has(c.slug));
  }, [filtered, activeGroup]);

  return (
    <div className="min-h-screen bg-background pt-28">
      <header className="container-page pb-8 md:pb-10">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">Conditions</li>
          </ol>
        </nav>

        <h1 className="mb-5 text-4xl text-foreground md:text-5xl">Conditions</h1>
        <p className="mb-8 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
          {conditionsHubIntro}
        </p>

        <DirectoryFilters
          options={filterOptions}
          activeId={activeGroup}
          onChange={setActiveGroup}
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search conditions"
        />

        {jumpConditions.length ? (
          <div className="mt-8 border-t border-border/60 pt-6">
            <p className="mb-3 text-sm text-muted-foreground">Common starting points</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {jumpConditions.map((condition) => (
                <li key={condition.slug}>
                  <Link
                    href={conditionPath(condition)}
                    className="text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary/40"
                  >
                    {condition.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </header>

      <div className="space-y-16 pb-16 md:space-y-20 md:pb-20">
        {visibleGroups.length === 0 ? (
          <p className="container-page text-[15px] text-muted-foreground">
            No conditions match that search. Try a different word, or{" "}
            <Link href="/book" className="text-primary underline underline-offset-4">
              book a consultation
            </Link>
            .
          </p>
        ) : (
          visibleGroups.map(({ group, cards, sectionNumber }) => (
            <section key={group.id} className="container-page">
              <div className="mb-8 max-w-2xl">
                <p className="mb-2 text-sm text-muted-foreground">
                  Section {String(sectionNumber).padStart(2, "0")}
                </p>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h2 className="text-3xl text-foreground md:text-4xl">{group.title}</h2>
                  <Link
                    href={`/conditions/${group.id}`}
                    className="text-sm font-medium text-primary hover:underline underline-offset-4"
                  >
                    View {group.title.toLowerCase()} hub
                  </Link>
                </div>
                <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
                  {group.intro}
                </p>
              </div>

              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((condition) => {
                  const art = artBySlug.get(conditionPath(condition));
                  return (
                    <DirectoryCard
                      key={condition.slug}
                      card={{
                        name: condition.name,
                        href: conditionPath(condition),
                        description: conditionOneLiner(condition),
                        image: art?.image ?? condition.cardImage,
                        imageAlt: art?.imageAlt ?? condition.cardAlt,
                        imageWidth: art?.imageWidth ?? condition.cardWidth,
                        imageHeight: art?.imageHeight ?? condition.cardHeight,
                        ctaLabel: "Read more",
                      }}
                    />
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>

      <section className="border-t border-border/50 bg-muted/40 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Not sure which fits?</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Start with a conversation with Dr Inga Taganova, GP. You do not need a treatment name to
            book.
          </p>
          <Link href="/book" className="mt-6 inline-block">
            <Button className="h-11 rounded-full bg-secondary px-7 text-sm font-medium text-secondary-foreground hover:bg-secondary/90">
              Book a consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
