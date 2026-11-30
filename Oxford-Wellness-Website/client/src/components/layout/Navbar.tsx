import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { isPainRoute, PAIN_BOOK_HREF, PAIN_CONTACT_HREF } from "@/lib/brand";
import { TreatmentMenuMobile, TreatmentMenuPanel } from "@/components/layout/TreatmentMenu";

/** Editorial centre nav — routes adapted to what the site already serves. */
const wellnessCentreLinks = [
  { name: "Treatments", href: "/treatments", mega: "treatments" as const },
  { name: "Concerns", href: "/concerns" },
  { name: "Menopause", href: "/menopause-clinic-oxford" },
  { name: "About Dr Inga", href: "/about" },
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
        scrolled || helpOpen
          ? "bg-background/95 backdrop-blur-md border-b border-border/80 py-3"
          : "bg-background/90 py-4",
      )}
    >
      <div className="container-page grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-3">
        <Link
          href={homeHref}
          className="font-sans font-semibold text-[15px] md:text-base text-primary tracking-tight justify-self-start"
        >
          {brand}
        </Link>

        {!pain ? (
          <nav className="hidden lg:flex items-center justify-center gap-6 xl:gap-7">
            {wellnessCentreLinks.map((link) =>
              "mega" in link && link.mega === "treatments" ? (
                <div
                  key={link.href}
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
                    "text-sm whitespace-nowrap transition-colors",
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
          <nav className="hidden lg:flex items-center justify-center gap-6">
            {painNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm whitespace-nowrap transition-colors",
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

        <div className="justify-self-end flex items-center gap-2 sm:gap-3">
          <Link href={pain ? PAIN_BOOK_HREF : "/book"} className="hidden lg:inline-flex">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 h-9 text-sm font-medium">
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

      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-border px-5 py-4 flex flex-col gap-1 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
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
                      "py-3 text-base border-b border-border/50",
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
                  "py-3 text-base border-b border-border/50",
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
              className="w-full mt-4 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
              onClick={() => setIsOpen(false)}
            >
              Book a consultation
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
