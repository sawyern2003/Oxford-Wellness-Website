import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { useCookieBannerOpen } from "@/hooks/useCookieBannerOpen";
import { cn } from "@/lib/utils";

export type Contact = {
  slug: string;
  bookingUrl: string;
  whatsappUrl: string;
};

export function DetailActions({
  contact,
  position,
  stickyBookLabel,
}: {
  contact: Contact;
  position: "hero" | "footer" | "sticky";
  stickyBookLabel?: string;
}) {
  const { slug, bookingUrl, whatsappUrl } = contact;
  const sticky = position === "sticky";
  const contactStyle = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-primary focus-visible:outline-offset-4",
    sticky ? "w-11 hover:bg-primary/5" : "hover:underline hover:underline-offset-4",
  );

  return (
    <div className={cn("flex items-center", sticky ? "gap-2 px-4 py-2" : "flex-wrap gap-x-5 gap-y-2")}>
      <a
        href={bookingUrl}
        id={`book-cta-${position}`}
        className={cn(
          "js-book-cta guide-book",
          sticky ? "min-w-0 flex-1" : "w-full sm:w-auto",
        )}
        data-treatment={slug}
        aria-label={sticky ? stickyBookLabel : undefined}
      >
        {sticky ? "Book" : "Book an appointment"}
        <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
      </a>
      <a
        href={whatsappUrl}
        id={`whatsapp-cta-${position}`}
        className={cn("js-whatsapp-cta", contactStyle)}
        data-treatment={slug}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message the clinic on WhatsApp"
      >
        <MessageCircle size={17} strokeWidth={1.6} aria-hidden="true" />
        {!sticky && "WhatsApp"}
      </a>
      <a
        href="tel:+447739309380"
        id={`call-cta-${position}`}
        className={cn("js-call-cta", contactStyle)}
        data-treatment={slug}
        aria-label="Call the clinic on 07739 309380"
      >
        <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
        {!sticky && "07739 309380"}
      </a>
    </div>
  );
}

/** Only on the landing routes excluded from the app's mobile FloatingButtons. */
export function LandingStickyBar({
  contact,
  stickyBookLabel,
}: {
  contact: Contact;
  stickyBookLabel?: string;
}) {
  const cookieBannerOpen = useCookieBannerOpen();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const button = document.getElementById("book-cta-hero");
    if (!button || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(button);
    return () => observer.disconnect();
  }, [contact.slug]);

  if (cookieBannerOpen || !pastHero) return null;
  return (
    <div className="safe-area-pb fixed inset-x-0 bottom-0 z-[45] border-t border-primary/15 bg-background md:hidden">
      <DetailActions contact={contact} position="sticky" stickyBookLabel={stickyBookLabel} />
    </div>
  );
}
