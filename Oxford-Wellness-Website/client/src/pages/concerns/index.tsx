import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import {
  concernsHubIntro,
  concernsMegaMenu,
  concernCatalogCards,
} from "@/data/concerns";
import PortraitCarousel from "@/components/treatments/PortraitCarousel";
import type { CatalogCard } from "@/data/treatmentCategories";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function ConcernsHub() {
  useSEO({
    title: "Concerns | The Oxford Wellness Doctor",
    description:
      "Common midlife, skin, intimate and body concerns, with doctor-led consultations at The Oxford Wellness Doctor in Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/concerns",
  });
  useBreadcrumbSchema([{ name: "Concerns", path: "/concerns" }]);

  const allCards = concernCatalogCards();
  const byHref = new Map(allCards.map((c) => [c.href, c]));

  const groupCarousels = concernsMegaMenu.map((group) => {
    const cards: CatalogCard[] = group.items
      .map((item) => byHref.get(item.href))
      .filter((c): c is CatalogCard => Boolean(c));
    // De-duplicate within a group while keeping order
    const seen = new Set<string>();
    const unique = cards.filter((c) => {
      if (seen.has(c.href)) return false;
      seen.add(c.href);
      return true;
    });
    return { title: group.title, cards: unique };
  });

  return (
    <div className="min-h-screen bg-background pt-28">
      <header className="container-page pb-6 md:pb-10">
        <h1 className="mb-5 text-4xl text-foreground md:text-5xl">Concerns</h1>
        <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
          {concernsHubIntro}
        </p>
      </header>

      {groupCarousels.map((group) => (
        <PortraitCarousel key={group.title} title={group.title} cards={group.cards} />
      ))}

      <section className="border-t border-border/50 py-14 md:py-20">
        <div className="container-page max-w-xl">
          <h2 className="text-2xl text-foreground md:text-3xl">Book a consultation</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Not sure which concern fits? Start with a conversation with Dr Inga Taganova, GP.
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
