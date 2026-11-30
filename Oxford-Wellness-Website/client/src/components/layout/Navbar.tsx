import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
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

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled || helpOpen || isOpen
          ? "bg-background border-b border-border/80 py-3"
          : "bg-background/90 py-4",
      )}
    >
      <div className="container-page grid grid-cols-[1fr_auto] lg:grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <Link
          href={homeHref}
          className="relative z-[60] justify-self-start shrink-0"
          aria-label={brand}
        >
          {pain ? (
            <span className="whitespace-nowrap font-sans text-[15px] font-semibold tracking-tight text-primary">
              {brand}
            </span>
          ) : (
            <img
              src="/brand/lockup-compact.svg"
              alt="The Oxford Wellness Doctor"
              width={177}
              height={40}
              className="h-[34px] w-[150px] lg:h-10 lg:w-[177px]"
              decoding="async"
            />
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
                    className={cn(
                      "text-sm whitespace-nowrap transition-colors",
                      helpOpen || treatmentsActive
                        ? "text-primary font-medium"
                        : "text-muted-foreground hover:text-primary",
                    )}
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
                    "text-sm whitespace-nowrap transition-colors shrink-0",
                    // Journal stays in the footer below 1536px so the logo never wraps.
                    link.href === "/blog" && "hidden 2xl:inline",
                    isActive(link.href)
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-primary",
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
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm whitespace-nowrap transition-colors shrink-0",
                  isActive(link.href)
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-primary",
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        )}

        <div className="relative z-[60] flex shrink-0 items-center justify-self-end gap-2 sm:gap-3">
          <Link href={pain ? PAIN_BOOK_HREF : "/book"} className="hidden lg:inline-flex">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-4 xl:px-5 h-9 text-sm font-medium whitespace-nowrap">
              Book a consultation
            </Button>
          </Link>
          <Link href={pain ? PAIN_BOOK_HREF : "/book"} className="lg:hidden">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-3.5 h-9 text-xs font-medium">
              Book
            </Button>
          </Link>
          <button
            className="lg:hidden text-primary p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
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
                        "block py-3 text-base border-b border-border/50",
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
                    "block py-3 text-base border-b border-border/50",
                    isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))
            )}
            <Link href={pain ? PAIN_BOOK_HREF : "/book"}>
              <Button
                className="w-full mt-6 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
                onClick={() => setIsOpen(false)}
              >
                Book a consultation
              </Button>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
