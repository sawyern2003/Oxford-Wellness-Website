import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import {
  conditionCatalogCards,
  conditionOneLiner,
  conditionPath,
  getCondition,
  getGroupTitle,
  getRelatedConditions,
  type ConditionPageData,
} from "@/data/conditions";
import type { CatalogCard } from "@/data/treatmentCategories";
import { TREATMENT_CATEGORIES } from "@/data/treatmentCategories";
import PortraitCarousel from "@/components/treatments/PortraitCarousel";
import DirectoryCard from "@/components/directory/DirectoryCard";

type ConditionPageProps = {
  condition: ConditionPageData;
};

function relatedTreatmentCards(condition: ConditionPageData): CatalogCard[] {
  const allCards = TREATMENT_CATEGORIES.flatMap((c) => c.rows.flatMap((r) => r.cards));
  const usedImages = new Set<string>();

  return condition.related.map((link) => {
    const match = allCards.find((card) => card.href === link.href);
    const base: CatalogCard = match
      ? { ...match, name: link.label }
      : {
          name: link.label,
          href: link.href,
          description: "Doctor-led care at The Oxford Wellness Doctor.",
          image: null,
          imageAlt: "",
          imageWidth: 600,
          imageHeight: 800,
        };

    if (base.image && usedImages.has(base.image)) {
      return { ...base, image: null, imageAlt: "" };
    }
    if (base.image) usedImages.add(base.image);
    return base;
  });
}

export default function ConditionPage({ condition }: ConditionPageProps) {
  const groupTitle = getGroupTitle(condition.group);
  const path = conditionPath(condition);
  const relatedTreatments = relatedTreatmentCards(condition);
  const artByHref = new Map(conditionCatalogCards().map((c) => [c.href, c]));
  const relatedConditions = getRelatedConditions(condition)
    .slice(0, 6)
    .map((link) => {
      const slug = link.href.split("/").pop() ?? "";
      const full = getCondition(slug);
      const art = artByHref.get(link.href);
      return {
        name: link.label,
        href: link.href,
        description: full ? conditionOneLiner(full) : `Also in ${groupTitle.toLowerCase()}.`,
        image: art?.image ?? full?.cardImage,
        imageAlt: art?.imageAlt ?? full?.cardAlt,
        imageWidth: art?.imageWidth ?? full?.cardWidth,
        imageHeight: art?.imageHeight ?? full?.cardHeight,
        ctaLabel: "Read more",
      };
    });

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
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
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
        <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground whitespace-pre-line">
          {condition.intro}
        </p>
      </header>

      <section className="border-y border-border/40 bg-card/40 py-12 md:py-16">
        <div className="container-page max-w-2xl">
          <h2 className="mb-6 text-2xl text-foreground md:text-3xl">{condition.signsHeading}</h2>
          <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {condition.signs.map((sign) => (
              <li key={sign} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" aria-hidden="true" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-page max-w-2xl">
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
        <PortraitCarousel title="Explore treatment options" cards={relatedTreatments} />
      ) : null}

      {relatedConditions.length ? (
        <section className="border-t border-border/40 py-12 md:py-16">
          <div className="container-page">
            <h2 className="mb-8 text-2xl text-foreground md:text-3xl">Related conditions</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedConditions.map((card) => (
                <DirectoryCard key={card.href} card={card} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {condition.faqs.length ? (
        <section className="border-t border-border/40 py-12 md:py-16">
          <div className="container-page max-w-2xl">
            <h2 className="mb-8 text-2xl text-foreground md:text-3xl">Questions</h2>
            <div className="space-y-8">
              {condition.faqs.slice(0, 3).map((faq) => (
                <div key={faq.q}>
                  <h3 className="mb-2 text-lg text-foreground">{faq.q}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-border/50 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Book a consultation</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Speak with Dr Inga Taganova, GP, at Belsyre Court in Oxford.
          </p>
          <Link href="/book" className="mt-6 inline-block">
            <Button className="h-11 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Book a consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
