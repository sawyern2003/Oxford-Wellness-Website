import { Link } from "wouter";
import { MoveRight } from "lucide-react";
import { firstVisits } from "@/data/firstVisits";
import { CONSULTATION_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/whatsapp";

export default function ClosingInvitation() {
  return (
    <section className="visit-invitation container-page text-primary" aria-labelledby="appointment-heading">
      <div>
        <h2 id="appointment-heading" className="home-display">An appointment<br /><em>with Dr Inga</em></h2>
        <p className="mt-6 max-w-[35ch] leading-relaxed">
          Belsyre Court, 57 Woodstock Road<br />Oxford OX2 6HJ
        </p>
        <Link className="visit-link" href="/contact#parking">Directions &amp; parking <MoveRight strokeWidth={1.2} aria-hidden /></Link>
      </div>
      <div>
        <ul>
          {firstVisits.map(visit => (
            <li key={visit.href}>
              <Link href={visit.href} data-testid={visit.testId}
                className="group flex items-center justify-between gap-3 border-b border-primary/25 py-5">
                <span>
                  <span className="block font-serif text-[clamp(1.5rem,2.3vw,2.2rem)] leading-tight">{visit.name}</span>
                  <span className="mt-1.5 block text-sm">{visit.minutes ? `${visit.minutes} minutes · ${visit.fee}` : "Enquire about fees and availability"}</span>
                </span>
                <MoveRight strokeWidth={1.2} aria-hidden className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/book" className="visit-link js-book-cta">All appointments <MoveRight strokeWidth={1.2} aria-hidden /></Link>
        <p className="mt-8 text-sm leading-7">Unsure which to book? Call{" "}
          <a className="clinic-link js-call-cta whitespace-nowrap" href="tel:+447739309380">07739 309380</a>{" "}
          or <a href={whatsappHref(CONSULTATION_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer"
            className="clinic-link js-whatsapp-cta whitespace-nowrap">ask on WhatsApp</a>.
        </p>
      </div>
    </section>
  );
}
