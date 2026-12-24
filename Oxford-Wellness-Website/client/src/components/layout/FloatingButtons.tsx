import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useCookieBannerOpen } from "@/hooks/useCookieBannerOpen";
import { isPainRoute, PAIN_BOOK_HREF } from "@/lib/brand";
import { CONSULTATION_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/whatsapp";
import { TREATMENT_CATEGORY_PATHS } from "@/data/treatmentCategories";

// Detail pages supply contextual booking links in their own mobile bar.
function hasTreatmentStickyBar(path: string) {
  return (path.startsWith("/treatments/") && !TREATMENT_CATEGORY_PATHS.includes(path))
    || ["/menopause-clinic-oxford", "/sexual-wellness-oxford", "/womens-health-oxford"].includes(path);
}

export default function FloatingButtons() {
  const [location] = useLocation();
  if (!location || location === "/" || hasTreatmentStickyBar(location)) return null;
  return <MobileActions pain={isPainRoute(location)} />;
}

function MobileActions({ pain }: { pain: boolean }) {
  const [visible, setVisible] = useState(false);
  const cookieBannerOpen = useCookieBannerOpen();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (cookieBannerOpen || !visible) return null;

  return (
    <>
      <div className="h-[calc(3.75rem+env(safe-area-inset-bottom))] md:hidden" aria-hidden />
      <nav
        aria-label="Appointment options"
        className="practice-mobile fixed inset-x-0 bottom-0 z-[45] bg-background pb-[env(safe-area-inset-bottom)] text-primary md:hidden"
      >
        <div className="grid grid-cols-[1.25fr_1fr_1.25fr] items-center border-t border-primary/20 px-4 py-2 text-center text-[13px] font-medium tracking-wide">
          <Link
            href={pain ? PAIN_BOOK_HREF : "/book"}
            className="js-book-cta grid min-h-11 place-items-center bg-primary text-background hover:bg-foreground"
          >
            Book
          </Link>
          <a className="js-call-cta grid min-h-11 place-items-center hover:underline" href="tel:+447739309380">
            Call
          </a>
          <a
            className="js-whatsapp-cta grid min-h-11 place-items-center hover:underline"
            href={whatsappHref(CONSULTATION_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </nav>
    </>
  );
}
