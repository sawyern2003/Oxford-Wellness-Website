import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import DirectoryCard from "@/components/directory/DirectoryCard";
import NotFound from "@/pages/not-found";
import { getTreatmentCategory, TREATMENT_CATEGORIES } from "@/data/treatmentCategories";

const CATEGORY_SLUGS = new Set(TREATMENT_CATEGORIES.map((c) => c.slug));

export default function TreatmentCategoryPage({ slug: slugProp }: { slug?: string }) {
  const [, params] = useRoute("/treatments/:slug");
  const slug = slugProp ?? params?.slug ?? "";
  const category = CATEGORY_SLUGS.has(slug) ? getTreatmentCategory(slug) : undefined;

  useSEO({
    title: category?.title ?? "Treatments | The Oxford Wellness Doctor",
    description:
      category?.metaDescription ??
      "Doctor-led treatments at The Oxford Wellness Doctor in Oxford.",
    canonical: category
      ? `https://www.theoxfordwellnessdoctor.com/treatments/${category.slug}`
      : "https://www.theoxfordwellnessdoctor.com/treatments",
  });
  useBreadcrumbSchema(
    category
      ? [
          { name: "Treatments", path: "/treatments" },
          { name: category.name, path: `/treatments/${category.slug}` },
        ]
      : [{ name: "Treatments", path: "/treatments" }],
  );

  if (!category) {
    return <NotFound />;
  }

  const rows = category.rows.filter((row) => row.cards.length > 0);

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
              <Link href="/treatments" className="hover:text-primary">
                Treatments
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">{category.name}</li>
          </ol>
        </nav>

        <h1 className="mb-5 text-4xl text-foreground md:text-5xl">{category.name}</h1>
        <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
          {category.intro}
        </p>
      </header>

      <div className="container-page space-y-16 pb-16 md:space-y-20 md:pb-24">
        {rows.map((row, index) => {
          const label = String(index + 1).padStart(2, "0");
          return (
            <section key={row.id}>
              {rows.length > 1 ? (
                <div className="mb-8 border-b border-border/50 pb-5">
                  <p className="mb-2 text-sm text-muted-foreground">{label}</p>
                  <h2 className="text-2xl text-foreground md:text-3xl">{row.title}</h2>
                </div>
              ) : null}
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {row.cards.map((card) => (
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
        })}
      </div>

      <section className="border-t border-border/50 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Book a consultation</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Appointments with Dr Inga Taganova, GP, at Belsyre Court in Oxford.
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
