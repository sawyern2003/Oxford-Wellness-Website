import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import type { ConcernPageData } from "@/data/concerns";
import type { CatalogCard } from "@/data/treatmentCategories";
import PortraitCarousel from "@/components/treatments/PortraitCarousel";
import { TREATMENT_CATEGORIES } from "@/data/treatmentCategories";

type ConcernPageProps = {
  concern: ConcernPageData;
};

function relatedCardsFor(concern: ConcernPageData): CatalogCard[] {
  const allCards = TREATMENT_CATEGORIES.flatMap((c) => c.rows.flatMap((r) => r.cards));
  const usedImages = new Set<string>();
  return concern.related.map((link) => {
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

export default function ConcernPage({ concern }: ConcernPageProps) {
  useSEO({
    title: concern.title,
    description: concern.metaDescription,
    canonical: `https://www.theoxfordwellnessdoctor.com/concerns/${concern.slug}`,
  });
  useBreadcrumbSchema([
    { name: "Concerns", path: "/concerns" },
    { name: concern.name, path: `/concerns/${concern.slug}` },
  ]);

  const relatedCards = relatedCardsFor(concern);

  return (
    <div className="min-h-screen bg-background pt-28">
      <header className="container-page pb-10 md:pb-14">
        <p className="mb-3 text-sm text-muted-foreground">
          <Link href="/concerns" className="hover:text-primary">
            Concerns
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{concern.name}</span>
        </p>
        <h1 className="mb-5 max-w-2xl text-4xl text-foreground md:text-5xl">{concern.name}</h1>
        <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground whitespace-pre-line">
          {concern.intro}
        </p>
      </header>

      <section className="border-y border-border/40 bg-white/40 py-12 md:py-16">
        <div className="container-page max-w-2xl">
          <h2 className="mb-6 text-2xl text-foreground md:text-3xl">{concern.signsHeading}</h2>
          <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {concern.signs.map((sign) => (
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
            {concern.consultationHeading}
          </h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            {concern.consultationBody.map((para) => (
              <p key={para.slice(0, 48)}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {relatedCards.length ? (
        <PortraitCarousel title={concern.relatedHeading} cards={relatedCards} />
      ) : null}

      <section className="border-t border-border/40 py-12 md:py-16">
        <div className="container-page max-w-2xl">
          <h2 className="mb-8 text-2xl text-foreground md:text-3xl">Questions</h2>
          <div className="space-y-8">
            {concern.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="mb-2 text-lg text-foreground">{faq.q}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/50 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Book a consultation</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Speak with Dr Inga Taganova, GP, at Belsyre Court in Oxford.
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
