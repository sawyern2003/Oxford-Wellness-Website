import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { isPainRoute, PAIN_BOOK_HREF, PAIN_CONTACT_HREF } from "@/lib/brand";
import { TreatmentMenuMobile, TreatmentMenuPanel } from "@/components/layout/TreatmentMenu";

/**
 * Editorial centre nav — live routes only on this branch.
 * Concerns arrives with the treatments/concerns PR; omit until then.
 */
const wellnessCentreLinks = [
  { name: "Treatments", href: "/treatments", mega: "treatments" as const },
  { name: "Menopause", href: "/menopause-clinic-oxford" },
  { name: "About Dr Inga", href: "/about" },
  { name: "Prices & booking", href: "/pricing" },
  { name: "Gift vouchers", href: "/gift-vouchers" },
  { name: "Journal", href: "/blog" },
];

const painNavLinks = [
  { name: "About", href: "/oxford-pain-doctor/about" },
  { name: "How we help", href: "/oxford-pain-doctor/how-we-help" },
  { name: "Library", href: "/oxford-pain-doctor/library" },
  { name: "Contact", href: PAIN_CONTACT_HREF },
  { name: "Wellness", href: "/" },
];

/** Compact lockup aspect ≈ 2000×453 → ~4.415:1 */
const LOGO_DESKTOP = { w: 212, h: 48 };

/** Hysteresis: enter cream above enter, leave cream below leave. */
const SCROLL_ENTER_CREAM_PX = 64;
const SCROLL_LEAVE_CREAM_PX = 48;

const motion =
  "transition-[background-color,color,border-color,box-shadow,opacity] duration-300 ease-out motion-reduce:duration-0 motion-reduce:transition-none";

function focusRing(onNavy: boolean) {
  return cn(
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2",
    onNavy ? "focus-visible:ring-offset-[#293C56]" : "focus-visible:ring-offset-[#F5ECDC]",
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  // Default false so prerender / first paint stays navy at the top of the page.
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const helpCloseTimer = useRef<number | null>(null);
  const pain = isPainRoute(location);
  const treatmentsActive =
    !pain &&
    (location.startsWith("/treatments") ||
      location.startsWith("/personalised-treatment-plans") ||
      location.startsWith("/womens-health") ||
      location.startsWith("/menopause-clinic") ||
      location.startsWith("/perimenopause") ||
      location.startsWith("/sexual-wellness") ||
      location.startsWith("/longevity-medicine") ||
      location.startsWith("/postpartum-recovery") ||
      location.startsWith("/skin-clinic") ||
      location.startsWith("/menopause-skin"));
  const homeHref = pain ? "/oxford-pain-doctor" : "/";
  const brand = pain ? "The Oxford Pain Doctor" : "The Oxford Wellness Doctor";
  const bookHref = pain ? PAIN_BOOK_HREF : "/book";

  // Mobile open menu stays cream with navy chrome. Scrolled → cream header.
  const light = isOpen || scrolled;
  const onNavy = !light;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > SCROLL_ENTER_CREAM_PX) return true;
        if (prev && y < SCROLL_LEAVE_CREAM_PX) return false;
        return prev;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setHelpOpen(false);
  }, [location]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const clearHelpClose = () => {
    if (helpCloseTimer.current !== null) {
      window.clearTimeout(helpCloseTimer.current);
      helpCloseTimer.current = null;
    }
  };

  const openHelp = () => {
    clearHelpClose();
    setHelpOpen(true);
  };

  const scheduleHelpClose = () => {
    clearHelpClose();
    helpCloseTimer.current = window.setTimeout(() => setHelpOpen(false), 220);
  };

  useEffect(() => () => clearHelpClose(), []);

  useEffect(() => {
    if (!helpOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHelpOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setHelpOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [helpOpen]);

  const closeMenus = (href?: string) => {
    setHelpOpen(false);
    setIsOpen(false);
    const hash = href?.split("#")[1];
    if (!hash || window.location.pathname !== "/treatments") return;
    window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView();
    }, 0);
  };

  const isActive = (href: string) => {
    if (href === "/" || href === "/oxford-pain-doctor") return location === href;
    return location.startsWith(href);
  };

  const navLinkClass = (active: boolean) =>
    cn(
      "text-sm whitespace-nowrap shrink-0 border-b border-transparent",
      motion,
      focusRing(onNavy),
      onNavy
        ? active
          ? "text-[#F5ECDC] font-medium border-[#7EA4CD]"
          : "text-[#F5ECDC]/90 hover:text-[#F5ECDC] hover:border-[#7EA4CD]"
        : active
          ? "text-[#293C56] font-medium border-[#7EA4CD]"
          : "text-[#293C56]/85 hover:text-[#293C56] hover:border-[#7EA4CD]",
    );

  // Single focusable pill link (no nested <button>).
  const bookPillClass = cn(
    "inline-flex items-center justify-center rounded-full h-9 font-medium whitespace-nowrap",
    motion,
    focusRing(onNavy),
    onNavy
      ? "bg-[#F5ECDC] text-[#293C56] hover:bg-[#F5ECDC]/90"
      : "bg-[#293C56] text-[#F5ECDC] hover:bg-[#293C56]/90",
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        // Constant py-3 avoids a height jump while colours crossfade (no CLS).
        "fixed top-0 w-full z-50 py-3",
        motion,
        onNavy
          ? "bg-[#293C56] text-[#F5ECDC]"
          : "bg-[#F5ECDC] text-[#293C56] border-b border-[#293C56]/10 shadow-sm",
      )}
    >
      <div className="container-page grid grid-cols-[1fr_auto] lg:grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <Link
          href={homeHref}
          className={cn("relative z-[60] justify-self-start shrink-0 rounded-sm", focusRing(onNavy))}
          aria-label={brand}
        >
          {pain ? (
            <span
              className={cn(
                "whitespace-nowrap font-sans text-[15px] font-semibold tracking-tight",
                motion,
                onNavy ? "text-[#F5ECDC]" : "text-[#293C56]",
              )}
            >
              {brand}
            </span>
          ) : (
            <span className="relative block h-10 w-[177px] lg:h-12 lg:w-[212px]">
              {/* Stacked lockups crossfade with no layout shift. */}
              <img
                src="/brand/lockup-compact-cream.svg"
                alt=""
                width={LOGO_DESKTOP.w}
                height={LOGO_DESKTOP.h}
                className={cn(
                  "absolute inset-0 h-full w-full object-contain",
                  motion,
                  onNavy ? "opacity-100" : "opacity-0",
                )}
                decoding="async"
              />
              <img
                src="/brand/lockup-compact.svg"
                alt="The Oxford Wellness Doctor"
                width={LOGO_DESKTOP.w}
                height={LOGO_DESKTOP.h}
                className={cn(
                  "absolute inset-0 h-full w-full object-contain",
                  motion,
                  onNavy ? "opacity-0" : "opacity-100",
                )}
                decoding="async"
              />
            </span>
          )}
        </Link>

        {!pain ? (
          <nav className="hidden min-w-0 lg:flex items-center justify-center gap-3 xl:gap-4 2xl:gap-5">
            {wellnessCentreLinks.map((link) =>
              "mega" in link && link.mega === "treatments" ? (
                <div
                  key={link.href}
                  className="shrink-0"
                  onMouseEnter={openHelp}
                  onMouseLeave={scheduleHelpClose}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                      setHelpOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={helpOpen}
                    aria-haspopup="true"
                    aria-controls="how-can-we-help"
                    onClick={() => setHelpOpen(true)}
                    onFocus={openHelp}
                    className={navLinkClass(helpOpen || treatmentsActive)}
                  >
                    {link.name}
                  </button>
                  {helpOpen ? <TreatmentMenuPanel onNavigate={closeMenus} /> : null}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    navLinkClass(isActive(link.href)),
                    // Journal stays in the footer below 1536px so the logo never overflows.
                    link.href === "/blog" && "hidden 2xl:inline",
                  )}
                >
                  {link.name}
                </Link>
              ),
            )}
          </nav>
        ) : (
          <nav className="hidden min-w-0 lg:flex items-center justify-center gap-3 xl:gap-4 2xl:gap-5">
            {painNavLinks.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass(isActive(link.href))}>
                {link.name}
              </Link>
            ))}
          </nav>
        )}

        <div className="relative z-[60] flex shrink-0 items-center justify-self-end gap-2 sm:gap-3">
          <Link
            href={bookHref}
            className={cn(bookPillClass, "hidden lg:inline-flex px-4 xl:px-5 text-sm")}
          >
            Book a consultation
          </Link>
          <Link href={bookHref} className={cn(bookPillClass, "lg:hidden px-3.5 text-xs")}>
            Book
          </Link>
          <button
            type="button"
            className={cn(
              "lg:hidden rounded-sm p-1",
              motion,
              focusRing(onNavy),
              onNavy ? "text-[#F5ECDC]" : "text-[#293C56]",
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div
          className="lg:hidden fixed inset-0 z-40 flex flex-col bg-background pt-[4.25rem]"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-2">
            {!pain ? (
              <>
                <TreatmentMenuMobile onNavigate={closeMenus} />
                {wellnessCentreLinks
                  .filter((link) => !("mega" in link && link.mega === "treatments"))
                  .map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "block py-3 text-base border-b border-border/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5ECDC]",
                        isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground",
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
              </>
            ) : (
              painNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block py-3 text-base border-b border-border/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5ECDC]",
                    isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))
            )}
            <Link
              href={bookHref}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5ECDC]"
              onClick={() => setIsOpen(false)}
            >
              Book a consultation
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
