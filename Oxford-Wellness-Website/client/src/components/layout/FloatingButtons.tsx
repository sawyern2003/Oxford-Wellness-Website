import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useCookieBannerOpen } from "@/hooks/useCookieBannerOpen";
import { isPainRoute, PAIN_BOOK_HREF } from "@/lib/brand";

/**
 * Quiet desktop Book chip after scroll.
 * Treatment pages already carry hero + closing booking CTAs, so this stays
 * desktop-only and never adds a second mobile sticky bar.
 */
export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);
  const [location] = useLocation();
  const cookieBannerOpen = useCookieBannerOpen();
  const pain = isPainRoute(location);
  const bookHref = pain ? PAIN_BOOK_HREF : "/book";

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (cookieBannerOpen || !visible) return null;

  return (
    <a
      href={bookHref}
      aria-label="Book a consultation"
      className="js-book-cta fixed bottom-6 right-6 z-50 hidden items-center rounded-[3px] bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-none transition-colors duration-500 hover:bg-primary/90 md:inline-flex"
    >
      Book
    </a>
  );
}
