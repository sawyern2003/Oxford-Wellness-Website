import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import {
  TREATMENT_CATEGORIES,
  treatmentsHubIntro,
} from "@/data/treatmentCategories";

export default function Services() {
  useBreadcrumbSchema([{ name: "Treatments", path: "/treatments" }]);
  useSEO({
    title: "Treatments | The Oxford Wellness Doctor",
    description:
      "Women's health, intimate health, longevity, skin and body care with Dr Inga Taganova at Belsyre Court, Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/treatments",
  });

  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-[62vh] w-full overflow-hidden">
        <img
          src={TREATMENT_CATEGORIES[0].heroImage}
          alt={TREATMENT_CATEGORIES[0].heroAlt}
          width={TREATMENT_CATEGORIES[0].heroWidth}
          height={TREATMENT_CATEGORIES[0].heroHeight}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-black/55 via-black/25 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 flex min-h-[62vh] items-end">
          <div className="container-page pb-12 pt-32 md:pb-16 md:pt-40">
            <div className="max-w-xl text-white">
              <h1 className="mb-4 text-4xl text-white md:text-5xl">Treatments</h1>
              <p className="max-w-[42ch] text-[15px] leading-relaxed text-white/90">
                {treatmentsHubIntro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Keep legacy hash anchors for older links */}
      <div className="sr-only" aria-hidden="true">
        <span id="womens-health" />
        <span id="skin" />
        <span id="body" />
        <span id="weight" />
      </div>

      <section className="py-14 md:py-20">
        <div className="container-page">
          <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
            {TREATMENT_CATEGORIES.map((category, index) => (
              <Link
                key={category.slug}
                href={`/treatments/${category.slug}`}
                className="group block"
              >
                <div
                  className="relative w-full overflow-hidden bg-muted"
                  style={{ aspectRatio: "4 / 5", minHeight: 280 }}
                >
                  <img
                    src={category.heroImage}
                    alt={category.heroAlt}
                    width={600}
                    height={800}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 space-y-2">
                  <h2 className="text-2xl text-foreground transition-colors group-hover:text-primary md:text-3xl">
                    {category.name}
                  </h2>
                  <p className="max-w-[40ch] text-[15px] leading-relaxed text-muted-foreground">
                    {category.intro.split(". ").slice(0, 1)[0]}.
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/50 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Not sure where to start?</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Browse by{" "}
            <Link href="/concerns" className="text-primary underline decoration-primary/30 underline-offset-4 hover:text-secondary">
              concern
            </Link>
            , or book a consultation with Dr Inga Taganova, GP.
          </p>
          <Link href="/book" className="mt-6 inline-block">
            <Button className="h-11 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Book consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
