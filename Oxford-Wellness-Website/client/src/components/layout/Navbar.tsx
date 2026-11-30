import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { isPainRoute, PAIN_BOOK_HREF, PAIN_CONTACT_HREF } from "@/lib/brand";
import {
  TreatmentsMenuPanel,
  ConcernsMenuPanel,
  TreatmentsConcernsMobile,
} from "@/components/layout/TreatmentsConcernsMenus";

const wellnessNavLinks = [
  { name: "About", href: "/about" },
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

type MegaKey = "treatments" | "concerns" | null;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<MegaKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const megaCloseTimer = useRef<number | null>(null);
  const pain = isPainRoute(location);
  const navLinks = pain ? painNavLinks : wellnessNavLinks;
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
  const concernsActive = !pain && location.startsWith("/concerns");
  const homeHref = pain ? "/oxford-pain-doctor" : "/";
  const brand = pain ? "The Oxford Pain Doctor" : "The Oxford Wellness Doctor";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMegaOpen(null);
  }, [location]);

  const clearMegaClose = () => {
    if (megaCloseTimer.current !== null) {
      window.clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
  };

  const openMega = (key: MegaKey) => {
    clearMegaClose();
    setMegaOpen(key);
  };

  const scheduleMegaClose = () => {
    clearMegaClose();
    megaCloseTimer.current = window.setTimeout(() => setMegaOpen(null), 220);
  };

  useEffect(() => () => clearMegaClose(), []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaOpen(null);
    };
    const onPointer = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMegaOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [megaOpen]);

  const closeMenus = (_href?: string) => {
    setMegaOpen(null);
    setIsOpen(false);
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
        scrolled || megaOpen ? "bg-white/95 backdrop-blur-md border-b border-border/80 py-3" : "bg-white/80 py-4"
      )}
    >
      <div className="container-page flex items-center justify-between gap-4">
        <Link
          href={homeHref}
          className="font-sans font-semibold text-[15px] md:text-base text-primary tracking-tight flex-shrink-0"
        >
          {brand}
        </Link>

        <nav className="hidden lg:flex items-center gap-6 [&>button]:flex-shrink-0">
          {navLinks
            .filter((link) => !pain && link.href === "/about")
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm whitespace-nowrap transition-colors",
                  isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
          {!pain ? (
            <>
              <div
                onMouseEnter={() => openMega("treatments")}
                onMouseLeave={scheduleMegaClose}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) setMegaOpen(null);
                }}
              >
                <button
                  type="button"
                  aria-expanded={megaOpen === "treatments"}
                  aria-haspopup="true"
                  aria-controls="treatments-mega-menu"
                  onClick={() => openMega("treatments")}
                  onFocus={() => openMega("treatments")}
                  className={cn(
                    "text-sm whitespace-nowrap transition-colors",
                    megaOpen === "treatments" || treatmentsActive
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  Treatments
                </button>
                {megaOpen === "treatments" ? <TreatmentsMenuPanel onNavigate={closeMenus} /> : null}
              </div>
              <div
                onMouseEnter={() => openMega("concerns")}
                onMouseLeave={scheduleMegaClose}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) setMegaOpen(null);
                }}
              >
                <button
                  type="button"
                  aria-expanded={megaOpen === "concerns"}
                  aria-haspopup="true"
                  aria-controls="concerns-mega-menu"
                  onClick={() => openMega("concerns")}
                  onFocus={() => openMega("concerns")}
                  className={cn(
                    "text-sm whitespace-nowrap transition-colors",
                    megaOpen === "concerns" || concernsActive
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  Concerns
                </button>
                {megaOpen === "concerns" ? <ConcernsMenuPanel onNavigate={closeMenus} /> : null}
              </div>
            </>
          ) : null}
          {navLinks.filter((link) => pain || link.href !== "/about").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm whitespace-nowrap transition-colors",
                isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground hover:text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
          {pain ? (
            <Link href={PAIN_BOOK_HREF}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 h-9 text-sm font-medium">
                Book
              </Button>
            </Link>
          ) : (
            <Link href="/book">
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 h-9 text-sm font-medium"
              >
                Book
              </Button>
            </Link>
          )}
        </nav>

        <button
          className="lg:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-border px-5 py-4 flex flex-col gap-1 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          {!pain
            ? navLinks
                .filter((link) => link.href === "/about")
                .map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "py-3 text-base border-b border-border/50",
                      isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground"
                    )}
                  >
                    {link.name}
                  </Link>
                ))
            : null}
          {!pain ? <TreatmentsConcernsMobile onNavigate={closeMenus} /> : null}
          {navLinks.filter((link) => pain || link.href !== "/about").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "py-3 text-base border-b border-border/50",
                isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
          {pain ? (
            <Link href={PAIN_BOOK_HREF}>
              <Button className="w-full mt-4 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90">
                Book a consultation
              </Button>
            </Link>
          ) : (
            <Link href="/book">
              <Button
                className="w-full mt-4 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
                onClick={() => setIsOpen(false)}
              >
                Book consultation
              </Button>
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
