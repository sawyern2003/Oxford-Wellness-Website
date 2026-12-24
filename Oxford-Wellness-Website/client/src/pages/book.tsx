import { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { getConsultationBookingUrl } from "@/data/bookingUrls";
import { useClinikoIframeHeight } from "@/lib/clinikoEmbed";
import { firstAppointments, resolvePricingBooking } from "@/lib/pricing";
import "./clinic-folio.css";

const textLink =
  "inline-flex min-h-11 items-center gap-1 font-medium underline decoration-primary/35 underline-offset-4 hover:decoration-primary focus-visible:outline-offset-4";

function bookingInstructions(booking: ReturnType<typeof resolvePricingBooking>) {
  if (booking.kind === "generic") {
    return "For a first visit, choose a consultation. For follow-ups and treatments, use the full calendar below.";
  }
  if (booking.bookingUrl === getConsultationBookingUrl("menopause")) {
    return "Choose this appointment for either perimenopause or menopause.";
  }
  // Some treatment links deliberately open a consultation rather than the treatment.
  if (booking.kind === "treatment") {
    if (booking.bookingUrl === getConsultationBookingUrl("aesthetic-skin")) {
      return "Start with an aesthetic and skin consultation. Choose a time below.";
    }
  }
  return "Choose an available time, then enter your details and confirm your appointment.";
}

export default function Book() {
  const search = useSearch();
  const [ready, setReady] = useState(false);
  // /book is prerendered without a query. Wait for hydration before inserting
  // the iframe, then resolve each SPA query change directly, without a stale URL.
  useEffect(() => setReady(true), []);
  const resolved = resolvePricingBooking(ready ? search : "");
  const iframeHeight = useClinikoIframeHeight(720);

  useBreadcrumbSchema([{ name: "Book", path: "/book" }]);
  useSEO({
    title: "Book a Consultation | The Oxford Wellness Doctor",
    description: "Book an online consultation with Dr Inga Taganova at The Oxford Wellness Doctor in Oxford.",
    canonical: "https://www.theoxfordwellnessdoctor.com/book",
  });

  const isGeneric = resolved.kind === "generic";

  return (
    <div className="home-paper clinic-folio folio-book">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <header className="relative">
          <img
            src="/images/home/plate-olive-blossom-720.webp"
            alt=""
            width={720}
            height={649}
            className="folio-plate folio-sprig"
          />
          <div aria-live="polite">
            <h1 className="w-3/4 [overflow-wrap:anywhere] md:w-4/5">{resolved.heading}</h1>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground md:w-4/5 md:text-base">
              {resolved.price && <strong className="mr-3 font-semibold text-primary">{resolved.price}</strong>}
              {bookingInstructions(resolved)}
            </p>
          </div>
        </header>

        {isGeneric && (
          <nav aria-label="First consultations" className="mt-7 divide-y divide-primary/15 border-y border-primary/30">
            {firstAppointments.map((appointment) => (
              <Link
                key={appointment.id}
                href={appointment.bookingUrl}
                className="js-book-cta group flex items-center gap-3 py-4 focus-visible:outline-offset-4 sm:gap-6"
              >
                <span className="flex-1 font-serif text-[1.35rem] font-medium leading-tight decoration-primary/40 underline-offset-4 group-hover:underline sm:text-[1.7rem]">
                  {appointment.name}
                </span>
                <span className="text-base font-medium tabular-nums">{appointment.price}</span>
                <ArrowRight
                  aria-hidden="true"
                  size={19}
                  className="mr-1 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                />
              </Link>
            ))}
          </nav>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm">
          {isGeneric ? (
            <a href="#calendar" className={textLink}>
              Full calendar <ArrowDown aria-hidden size={16} />
            </a>
          ) : (
            <Link href="/book" className={`js-book-cta ${textLink}`}>
              See all appointments
            </Link>
          )}
          <Link href="/pricing" className={textLink}>
            Compare prices
          </Link>
          <a href="tel:+447739309380" className={`js-call-cta ${textLink}`}>
            Call 07739 309380 for help
          </a>
        </div>

        <div id="calendar" className="mb-4 mt-9 flex scroll-mt-28 flex-wrap items-baseline justify-between gap-x-4">
          <h2>
            {isGeneric ? (
              <>
                All <em>appointments</em>
              </>
            ) : (
              <>
                Choose <em>a time</em>
              </>
            )}
          </h2>
          <a
            href={resolved.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`js-book-cta text-sm ${textLink}`}
          >
            Open booking in a new tab
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
        <div className="-mx-5 min-h-[720px] border-y border-primary/20 bg-card sm:mx-0">
          {ready ? (
            <iframe
              src={resolved.embedUrl}
              title="Book with The Oxford Wellness Doctor"
              className="block w-full border-0"
              style={{ height: `${iframeHeight}px`, minHeight: "720px" }}
              allow="payment *; clipboard-write"
              referrerPolicy="no-referrer-when-downgrade"
              loading="lazy"
            />
          ) : (
            <p role="status" className="p-6 text-sm text-muted-foreground">
              Loading the calendar…
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
