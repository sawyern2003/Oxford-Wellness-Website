import { useEffect, useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { PAIN_BOOK_HREF } from "@/lib/brand";
import { resolvePainBooking, type PainBookingKind } from "@/lib/booking";
import { useClinikoIframeHeight } from "@/lib/clinikoEmbed";

function resolvePainKind(search: string): PainBookingKind {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const type = params.get("type");
  if (type === "comprehensive" || type === "follow-up") return type;
  return "consultation";
}

export default function PainBook() {
  const iframeHeight = useClinikoIframeHeight(720);
  const [kind, setKind] = useState<PainBookingKind>("consultation");

  useEffect(() => {
    setKind(resolvePainKind(window.location.search));
  }, []);

  const resolved = resolvePainBooking(kind);

  useBreadcrumbSchema([
    { name: "The Oxford Pain Doctor", path: "/oxford-pain-doctor" },
    { name: "Book", path: PAIN_BOOK_HREF },
  ]);
  useSEO({
    title: `Book ${resolved.heading} | The Oxford Pain Doctor`,
    description:
      "Book a Chronic Pain Consultation with Dr Richard Sawyer at The Oxford Pain Doctor, Belsyre Court, Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/oxford-pain-doctor/book",
  });

  return (
    <div className="pt-28 min-h-screen bg-background">
      <div className="container mx-auto px-6 py-10 md:py-12 max-w-5xl">
        <p className="text-[11px] font-medium tracking-normal text-muted-foreground mb-4">
          Appointments
        </p>
        <h1 className="font-sans font-semibold text-3xl md:text-4xl text-foreground tracking-tight mb-3">
          Book {resolved.heading}
        </h1>
        <p className="text-[15px] text-foreground/75 max-w-2xl mb-6">
          In-person appointments with Dr Richard Sawyer at Belsyre Court. The diary below is filtered to
          the selected appointment type.
        </p>

        <p className="mb-4">
          <a
            href={resolved.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="js-book-cta text-sm font-medium text-primary underline underline-offset-4"
          >
            Open booking in a new tab
          </a>
        </p>

        <div className="overflow-hidden rounded-3xl border border-border bg-muted/30">
          <iframe
            src={resolved.embedUrl}
            title={`Book ${resolved.heading} with Dr Richard Sawyer`}
            className="w-full border-0"
            style={{ height: `${iframeHeight}px`, minHeight: "720px" }}
            allow="payment *; clipboard-write"
            referrerPolicy="no-referrer-when-downgrade"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
