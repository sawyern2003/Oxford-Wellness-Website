import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import DirectoryCard from "@/components/directory/DirectoryCard";
import DirectoryFilters from "@/components/directory/DirectoryFilters";
import {
  TREATMENT_CATEGORIES,
  treatmentsHubIntro,
  type CatalogCard,
  type TreatmentCategory,
} from "@/data/treatmentCategories";

type FlatCard = CatalogCard & { categorySlug: string; categoryName: string };

function flattenCategory(category: TreatmentCategory): FlatCard[] {
  return category.rows.flatMap((row) =>
    row.cards.map((card) => ({
      ...card,
      categorySlug: category.slug,
      categoryName: category.name,
    })),
  );
}

function matchesSearch(card: FlatCard, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    card.name.toLowerCase().includes(q) ||
    card.description.toLowerCase().includes(q) ||
    card.categoryName.toLowerCase().includes(q)
  );
}

export default function TreatmentsDirectory() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useSEO({
    title: "Treatments | The Oxford Wellness Doctor",
    description:
      "Browse doctor-led treatments and consultations for women's health, intimate health, skin, body and longevity in Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/treatments",
  });
  useBreadcrumbSchema([{ name: "Treatments", path: "/treatments" }]);

  const allCards = useMemo(
    () => TREATMENT_CATEGORIES.flatMap(flattenCategory),
    [],
  );

  const filtered = useMemo(() => {
    return allCards.filter((card) => {
      if (activeCategory !== "all" && card.categorySlug !== activeCategory) return false;
      return matchesSearch(card, search.trim());
    });
  }, [allCards, activeCategory, search]);

  const filterOptions = useMemo(() => {
    const byCat = TREATMENT_CATEGORIES.map((category) => {
      const count = allCards.filter(
        (card) =>
          card.categorySlug === category.slug && matchesSearch(card, search.trim()),
      ).length;
      return { id: category.slug, label: category.name, count };
    });
    const allCount = allCards.filter((card) => matchesSearch(card, search.trim())).length;
    return [{ id: "all", label: "All", count: allCount }, ...byCat];
  }, [allCards, search]);

  const sections = useMemo(() => {
    return TREATMENT_CATEGORIES.map((category) => {
      const cards = filtered.filter((card) => card.categorySlug === category.slug);
      return { category, cards };
    })
      .filter((section) => section.cards.length > 0)
      .map((section, index) => ({ ...section, index: index + 1 }));
  }, [filtered]);

  return (
    <div className="min-h-screen bg-background pt-28">
      <header className="container-page pb-8 md:pb-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">Treatments</li>
          </ol>
        </nav>

        <h1 className="mb-5 text-4xl text-foreground md:text-5xl">Treatments</h1>
        <p className="mb-8 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
          {treatmentsHubIntro}
        </p>

        <DirectoryFilters
          options={filterOptions}
          activeId={activeCategory}
          onChange={setActiveCategory}
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search for a treatment"
        />
      </header>

      {/* Keep legacy hash anchors for older links */}
      <div className="sr-only" aria-hidden="true">
        <span id="womens-health" />
        <span id="skin" />
        <span id="body" />
        <span id="weight" />
      </div>

      <div className="container-page space-y-16 pb-16 md:space-y-20 md:pb-24">
        {sections.length === 0 ? (
          <p className="text-[15px] text-muted-foreground">
            No treatments match that search. Try a different word, or{" "}
            <Link href="/book" className="text-primary underline underline-offset-4">
              book a consultation
            </Link>
            .
          </p>
        ) : (
          sections.map((section) => {
            const label = String(section.index).padStart(2, "0");
            return (
              <section key={section.category.slug} id={section.category.slug}>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border/50 pb-5">
                  <div className="max-w-2xl">
                    <p className="mb-2 text-sm text-muted-foreground">{label}</p>
                    <h2 className="mb-2 text-3xl text-foreground md:text-4xl">
                      {section.category.name}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      {section.category.intro}
                    </p>
                  </div>
                  <Link
                    href={`/treatments/${section.category.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    View category ({section.cards.length}) →
                  </Link>
                </div>

                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                  {section.cards.map((card) => (
                    <DirectoryCard
                      key={card.href + card.name}
                      card={{
                        name: card.name,
                        href: card.href,
                        description: card.description,
                        image: card.image,
                        imageAlt: card.imageAlt,
                        imageWidth: card.imageWidth,
                        imageHeight: card.imageHeight,
                        ctaLabel: "View treatment",
                      }}
                    />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      <section className="border-t border-border/50 bg-[#F5ECDC]/35 py-14 md:py-20">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl text-foreground md:text-3xl">
              Not sure which treatment is right for you?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Start with a consultation with Dr Inga Taganova, GP, at Belsyre Court in Oxford.
            </p>
          </div>
          <Link href="/book" className="shrink-0">
            <Button className="h-11 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Book a consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
