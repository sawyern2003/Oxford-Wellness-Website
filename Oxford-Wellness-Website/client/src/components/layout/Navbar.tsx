import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { isPainRoute, PAIN_BOOK_HREF, PAIN_CONTACT_HREF } from "@/lib/brand";
import {
  TreatmentsMenuPanel,
  ConditionsMenuPanel,
  ConditionsTreatmentsMobile,
} from "@/components/layout/ConditionsTreatmentsMenus";
import { BasketNavLink } from "@/components/shop/BasketNavLink";

/**
 * Editorial centre nav — navy header with Conditions + Treatments mega menus.
 */
const wellnessCentreLinks = [
  { name: "Conditions", href: "/conditions", mega: "conditions" as const },
  { name: "Treatments", href: "/treatments", mega: "treatments" as const },
  { name: "Menopause", href: "/menopause-clinic-oxford" },
  { name: "About Dr Inga", href: "/about" },
  { name: "Prices & booking", href: "/pricing" },
  { name: "Shop", href: "/gift-vouchers" },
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

const navyFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#293C56]";

const creamFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5ECDC]";

type MegaKey = "conditions" | "treatments" | null;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<MegaKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const megaCloseTimer = useRef<number | null>(null);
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
  const conditionsActive = !pain && location.startsWith("/conditions");
  const homeHref = pain ? "/oxford-pain-doctor" : "/";
  const brand = pain ? "The Oxford Pain Doctor" : "The Oxford Wellness Doctor";
  const bookHref = pain ? PAIN_BOOK_HREF : "/book";

  // Header stays navy site-wide; only the open mobile menu uses cream chrome.
  const menuChrome = isOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMegaOpen(null);
  }, [location]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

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

  const navLinkClass = (active: boolean) =>
    cn(
      "text-sm whitespace-nowrap shrink-0 border-b border-transparent transition-colors",
      navyFocus,
      active
        ? "text-[#F5ECDC] font-medium border-[#7EA4CD]"
        : "text-[#F5ECDC]/90 hover:text-[#F5ECDC] hover:border-[#7EA4CD]",
    );

  // Single focusable editorial rectangle (no nested <button>).
  const bookPillClass = cn(
    "inline-flex items-center justify-center rounded-[3px] h-9 px-4 font-medium whitespace-nowrap transition-colors duration-500",
    menuChrome
      ? cn("bg-[#293C56] text-[#F5ECDC] hover:bg-[#293C56]/90", creamFocus)
      : cn("bg-[#F5ECDC] text-[#293C56] hover:bg-[#F5ECDC]/90", navyFocus),
  );

  const renderMegaButton = (link: (typeof wellnessCentreLinks)[number]) => {
    if (!("mega" in link) || !link.mega) return null;
    const key = link.mega;
    const open = megaOpen === key;
    const active =
      open || (key === "treatments" ? treatmentsActive : conditionsActive);
    const panelId = key === "treatments" ? "treatments-mega-menu" : "conditions-mega-menu";

    return (
      <div
        key={link.href}
        className="shrink-0"
        onMouseEnter={() => openMega(key)}
        onMouseLeave={scheduleMegaClose}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setMegaOpen(null);
          }
        }}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls={panelId}
          onClick={() => openMega(key)}
          onFocus={() => openMega(key)}
          className={navLinkClass(active)}
        >
          {link.name}
        </button>
        {open ? (
          key === "treatments" ? (
            <TreatmentsMenuPanel onNavigate={closeMenus} />
          ) : (
            <ConditionsMenuPanel onNavigate={closeMenus} />
          )
        ) : null}
      </div>
    );
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        // Constant py-4 — matches hero inset, no padding jump on scroll.
        "fixed top-0 w-full z-50 py-4 transition-[box-shadow,border-color] duration-500 motion-reduce:transition-none",
        menuChrome
          ? "bg-[#F5ECDC] text-[#293C56] border-b border-border/80"
          : cn(
              "bg-[#293C56] text-[#F5ECDC]",
              scrolled && "border-b border-[#F5ECDC]/15 shadow-none",
            ),
      )}
    >
      {/* Full-bleed row: same horizontal padding as homepage hero copy. */}
      <div className="flex w-full items-center px-6 sm:px-10 lg:px-14 xl:px-20">
        <Link
          href={homeHref}
          className={cn(
            "relative z-[60] shrink-0 rounded-sm",
            menuChrome ? creamFocus : navyFocus,
          )}
          aria-label={brand}
        >
          {pain ? (
            <span
              className={cn(
                "whitespace-nowrap font-sans text-[15px] font-semibold tracking-tight",
                menuChrome ? "text-[#293C56]" : "text-[#F5ECDC]",
              )}
            >
              {brand}
            </span>
          ) : (
            <img
              src={
                menuChrome
                  ? "/brand/lockup-compact.svg"
                  : "/brand/lockup-compact-cream.svg"
              }
              alt="The Oxford Wellness Doctor"
              width={LOGO_DESKTOP.w}
              height={LOGO_DESKTOP.h}
              className="h-10 w-[177px] lg:h-12 lg:w-[212px]"
              decoding="async"
            />
          )}
        </Link>

        {/* Desktop: nav + Book sit toward the right with generous gaps. */}
        <div className="relative z-[60] ml-8 hidden min-w-0 flex-1 items-center justify-end gap-6 xl:ml-12 xl:gap-8 2xl:gap-10 lg:flex">
          {!pain ? (
            <nav className="flex shrink-0 items-center gap-6 xl:gap-8 2xl:gap-10">
              {wellnessCentreLinks.map((link) =>
                "mega" in link && link.mega ? (
                  renderMegaButton(link)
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
            <nav className="flex shrink-0 items-center gap-6 xl:gap-8 2xl:gap-10">
              {painNavLinks.map((link) => (
                <Link key={link.href} href={link.href} className={navLinkClass(isActive(link.href))}>
                  {link.name}
                </Link>
              ))}
            </nav>
          )}
          {!pain ? (
            <BasketNavLink
              className={cn(
                "shrink-0 p-1",
                menuChrome ? "text-[#293C56]" : "text-[#F5ECDC]",
              )}
              focusClassName={menuChrome ? creamFocus : navyFocus}
            />
          ) : null}
          <Link
            href={bookHref}
            className={cn(bookPillClass, "shrink-0 px-4 xl:px-5 text-sm")}
          >
            Book a consultation
          </Link>
        </div>

        <div className="relative z-[60] ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">
          {!pain ? (
            <BasketNavLink
              className={cn(
                "p-1",
                menuChrome ? "text-[#293C56]" : "text-[#F5ECDC]",
              )}
              focusClassName={menuChrome ? creamFocus : navyFocus}
            />
          ) : null}
          <Link href={bookHref} className={cn(bookPillClass, "px-3.5 text-xs")}>
            Book
          </Link>
          <button
            type="button"
            className={cn(
              "rounded-sm p-1",
              menuChrome ? cn("text-[#293C56]", creamFocus) : cn("text-[#F5ECDC]", navyFocus),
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
          className="lg:hidden fixed inset-0 z-40 flex flex-col bg-background pt-[4.75rem]"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-10 pb-10 pt-2">
            {!pain ? (
              <>
                <ConditionsTreatmentsMobile onNavigate={closeMenus} />
                {wellnessCentreLinks
                  .filter((link) => !("mega" in link && link.mega))
                  .map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "block py-3 text-base border-b border-border/50",
                        creamFocus,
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
                    creamFocus,
                    isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))
            )}
            {!pain ? (
              <BasketNavLink
                withLabel
                className={cn(
                  "mt-4 py-3 text-muted-foreground border-b border-border/50 w-full justify-start",
                  creamFocus,
                )}
                focusClassName={creamFocus}
                onNavigate={() => setIsOpen(false)}
              />
            ) : null}
            <Link
              href={bookHref}
              className={cn(
                "mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary/90",
                creamFocus,
              )}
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
