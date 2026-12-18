import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import DirectoryCard from "@/components/directory/DirectoryCard";
import NotFound from "@/pages/not-found";
import {
  CONDITION_GROUPS,
  conditionCatalogCards,
  conditionOneLiner,
  conditionPath,
  getConditionsByGroup,
  type ConditionGroupId,
} from "@/data/conditions";

const GROUP_IDS = new Set(CONDITION_GROUPS.map((g) => g.id));

export default function ConditionGroupHub({ group: groupProp }: { group?: string }) {
  const [, params] = useRoute("/conditions/:group");
  const groupId = (groupProp ?? params?.group ?? "") as ConditionGroupId;
  const isValid = GROUP_IDS.has(groupId);
  const group = CONDITION_GROUPS.find((g) => g.id === groupId);
  const items = isValid ? getConditionsByGroup(groupId) : [];
  const artByHref = new Map(conditionCatalogCards().map((c) => [c.href, c]));

  useSEO({
    title: group
      ? `${group.documentTitle} | The Oxford Wellness Doctor`
      : "Conditions | The Oxford Wellness Doctor",
    description: group?.intro ?? "Browse conditions at The Oxford Wellness Doctor.",
    canonical: `https://www.theoxfordwellnessdoctor.com/conditions/${groupId || ""}`,
  });
  useBreadcrumbSchema(
    group
      ? [
          { name: "Conditions", path: "/conditions" },
          { name: group.title, path: `/conditions/${groupId}` },
        ]
      : [{ name: "Conditions", path: "/conditions" }],
  );

  if (!isValid || !group) {
    return <NotFound />;
  }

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
            <li className="text-foreground">{group.title}</li>
          </ol>
        </nav>

        <h1 className="mb-5 text-4xl text-foreground md:text-5xl">{group.title}</h1>
        <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
          {group.intro}
        </p>
      </header>

      <section className="container-page pb-16 md:pb-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((condition) => {
            const art = artByHref.get(conditionPath(condition));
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

      <section className="border-t border-border/50 bg-muted/40 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Book a consultation</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Prefer to talk it through first? Book with Dr Inga Taganova, GP.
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
