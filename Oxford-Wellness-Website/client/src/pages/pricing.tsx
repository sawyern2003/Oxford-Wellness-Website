import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import FadeIn from "@/components/animations/FadeIn";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import {
  CATEGORY_BOOKING_HREF,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  itemsInCategory,
  publicPrice,
} from "@/data/catalogue";

export default function Pricing() {
  useBreadcrumbSchema([{ name: "Prices & Booking", path: "/pricing" }]);
  useSEO({
    title: "Prices & Booking | The Oxford Wellness Doctor",
    description:
      "Consultations and treatment fees at The Oxford Wellness Doctor, Belsyre Court, Oxford. A small number of treatments are shown as price on consultation.",
    canonical: "https://www.theoxfordwellnessdoctor.com/pricing",
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container-page pt-28 pb-12">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="mb-4 font-serif italic text-[15px] text-brand-accent-text">
              Fees
            </p>
            <h1
              className="mb-4 text-foreground tracking-tight"
              style={{ fontSize: "clamp(2.35rem, 4vw, 3.75rem)", lineHeight: 1.1 }}
            >
              Prices &amp; Booking
            </h1>
            <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Clear fees for consultations and treatments at Belsyre Court, Oxford. Suitability is
              confirmed in clinic; final fees are agreed before treatment.
            </p>
          </div>
        </FadeIn>
      </div>

      <div className="container-page max-w-3xl pb-24">
        <div className="space-y-14">
          {CATEGORY_ORDER.map((category) => {
            const items = itemsInCategory(category);
            if (!items.length) return null;
            return (
              <section key={category} id={category}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="text-2xl text-foreground tracking-tight">
                    {CATEGORY_LABELS[category]}
                  </h2>
                  <Link href={CATEGORY_BOOKING_HREF[category] ?? items[0].bookingUrl}>
                    <Button className="h-9 rounded-[3px] bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                      Book
                    </Button>
                  </Link>
                </div>
                <div className="border-t border-border">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-baseline justify-between gap-4 border-b border-border py-3.5"
                    >
                      <div className="min-w-0">
                        {item.detailUrl && item.detailUrl !== "/pricing" ? (
                          <Link
                            href={item.detailUrl}
                            className="text-[15px] text-foreground transition-colors hover:text-primary"
                          >
                            {item.name}
                          </Link>
                        ) : (
                          <span className="text-[15px] text-foreground">{item.name}</span>
                        )}
                        {item.areaOrVolume ? (
                          <p className="mt-0.5 text-xs text-muted-foreground">{item.areaOrVolume}</p>
                        ) : null}
                      </div>
                      <span
                        className="ml-4 whitespace-nowrap tabular-nums text-foreground"
                        style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem" }}
                      >
                        {publicPrice(item)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <h2 className="mb-3 text-2xl text-foreground tracking-tight">Booking</h2>
          <p className="mb-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            Choose the consultation that matches your enquiry. The calendar is the clinic’s Cliniko
            booking page.
          </p>
          <Link href="/book">
            <Button className="h-11 rounded-[3px] bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Book a consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
