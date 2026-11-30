import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import type { TreatmentCategory } from "@/data/treatmentCategories";
import PortraitCarousel from "@/components/treatments/PortraitCarousel";

type CategoryLandingProps = {
  category: TreatmentCategory;
};

export default function CategoryLanding({ category }: CategoryLandingProps) {
  useSEO({
    title: category.title,
    description: category.metaDescription,
    canonical: `https://www.theoxfordwellnessdoctor.com/treatments/${category.slug}`,
  });
  useBreadcrumbSchema([
    { name: "Treatments", path: "/treatments" },
    { name: category.name, path: `/treatments/${category.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-[70vh] w-full overflow-hidden">
        <img
          src={category.heroImage}
          alt={category.heroAlt}
          width={category.heroWidth}
          height={category.heroHeight}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-black/55 via-black/25 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 flex min-h-[70vh] items-end">
          <div className="container-page pb-12 pt-32 md:pb-16 md:pt-40">
            <div className="max-w-xl text-white">
              <h1 className="mb-4 text-4xl text-white md:text-5xl">{category.name}</h1>
              <p className="max-w-[42ch] text-[15px] leading-relaxed text-white/90">
                {category.intro}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-background">
        {category.rows.map((row) => (
          <PortraitCarousel key={row.id} title={row.title} cards={row.cards} />
        ))}

        <section className="border-t border-border/50 py-14 md:py-20">
          <div className="container-page max-w-xl">
            <h2 className="text-2xl text-foreground md:text-3xl">Book a consultation</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Appointments with Dr Inga Taganova, GP, at Belsyre Court in Oxford.
            </p>
            <Link href="/book" className="mt-6 inline-block">
              <Button className="h-11 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Book consultation
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
