import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { isPainRoute, PAIN_BOOK_HREF, PAIN_CONTACT_HREF } from "@/lib/brand";
import { BasketNavLink } from "@/components/shop/BasketNavLink";

const primaryLinks = [
  { name: "Treatments", href: "/treatments" },
  { name: "Conditions", href: "/conditions" },
  { name: "About", href: "/about" },
  { name: "Prices", href: "/pricing" },
];

const drawerLinks = [
  { name: "Treatments", href: "/treatments" },
  { name: "Conditions", href: "/conditions" },
  { name: "Menopause", href: "/menopause-clinic-oxford" },
  { name: "About", href: "/about" },
  { name: "Prices & booking", href: "/pricing" },
  { name: "Shop", href: "/gift-vouchers" },
  { name: "Journal", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const painNavLinks = [
  { name: "About", href: "/oxford-pain-doctor/about" },
  { name: "How we help", href: "/oxford-pain-doctor/how-we-help" },
  { name: "Library", href: "/oxford-pain-doctor/library" },
  { name: "Contact", href: PAIN_CONTACT_HREF },
  { name: "Wellness", href: "/" },
];

const LOGO = { w: 196, h: 44 };

/**
 * Floating paper header: transparent at top, soft cream blur on scroll.
 * Minimal primary links + outlined Book + full-screen editorial drawer.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [location] = useLocation();
  const pain = isPainRoute(location);
  const homeHref = pain ? "/oxford-pain-doctor" : "/";
  const brand = pain ? "The Oxford Pain Doctor" : "The Oxford Wellness Doctor";
  const bookHref = pain ? PAIN_BOOK_HREF : "/book";

  useEffect(() => {
    const sync = () => {
      setScrolled(window.scrollY > 24);
      const bands = document.querySelectorAll('[data-cursor-theme="dark"]');
      let dark = false;
      const headerBottom = 80;
      bands.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= headerBottom && r.bottom >= 0) dark = true;
      });
      setOverDark(dark);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [location]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const creamChrome = drawerOpen || !overDark;
  const ink = creamChrome ? "text-[#293C56]" : "text-[#F5ECDC]";
  const focusRing = creamChrome
    ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5ECDC]"
    : "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#293C56]";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-500 motion-reduce:transition-none",
          drawerOpen
            ? "bg-[#F5ECDC]"
            : scrolled
              ? creamChrome
                ? "border-b border-[rgba(41,60,86,0.08)] bg-[rgba(245,236,220,0.88)] backdrop-blur-[12px]"
                : "border-b border-[rgba(245,236,220,0.12)] bg-[rgba(41,60,86,0.72)] backdrop-blur-[12px]"
              : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="flex h-[72px] w-full items-center px-5 sm:px-8 lg:h-20 lg:px-12 xl:px-16">
          <Link
            href={homeHref}
            className={cn("relative z-[60] shrink-0", focusRing)}
            aria-label={brand}
          >
            {pain ? (
              <span className={cn("whitespace-nowrap font-serif text-lg tracking-tight", ink)}>
                {brand}
              </span>
            ) : (
              <img
                src={creamChrome ? "/brand/lockup-compact.svg" : "/brand/lockup-compact-cream.svg"}
                alt="The Oxford Wellness Doctor"
                width={LOGO.w}
                height={LOGO.h}
                className="h-9 w-auto sm:h-10"
                decoding="async"
              />
            )}
          </Link>

          <div className="relative z-[60] ml-auto flex items-center gap-5 lg:gap-8">
            {!pain ? (
              <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-[13px] font-medium tracking-normal transition-opacity hover:opacity-70",
                      ink,
                      focusRing,
                      location.startsWith(link.href) && "opacity-100",
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            ) : (
              <nav className="hidden items-center gap-7 lg:flex">
                {painNavLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-[13px] font-medium tracking-normal transition-opacity hover:opacity-70",
                      ink,
                      focusRing,
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            )}

            {!pain ? (
              <BasketNavLink
                className={cn("hidden p-1 sm:inline-flex", ink)}
                focusClassName={focusRing}
              />
            ) : null}

            <Link
              href={bookHref}
              className={cn(
                "editorial-book-btn inline-flex h-9 items-center justify-center px-4 text-[13px] font-medium transition-colors duration-500",
                creamChrome
                  ? "border border-[#293C56] text-[#293C56] hover:bg-[#293C56] hover:text-[#F5ECDC]"
                  : "border border-[#F5ECDC] text-[#F5ECDC] hover:bg-[#F5ECDC] hover:text-[#293C56]",
                focusRing,
              )}
            >
              Book
            </Link>

            <button
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="editorial-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className={cn("relative z-[60] flex h-9 w-9 items-center justify-center", focusRing)}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span className="sr-only">{drawerOpen ? "Close" : "Menu"}</span>
              <span className="flex w-5 flex-col gap-[5px]" aria-hidden>
                <span
                  className={cn(
                    "block h-px w-full origin-center transition-transform duration-500",
                    creamChrome ? "bg-[#293C56]" : "bg-[#F5ECDC]",
                    drawerOpen && "translate-y-[6px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "block h-px w-full transition-opacity duration-300",
                    creamChrome ? "bg-[#293C56]" : "bg-[#F5ECDC]",
                    drawerOpen && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "block h-px w-full origin-center transition-transform duration-500",
                    creamChrome ? "bg-[#293C56]" : "bg-[#F5ECDC]",
                    drawerOpen && "-translate-y-[6px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial drawer */}
      <div
        id="editorial-drawer"
        className={cn(
          "fixed inset-0 z-40 bg-[#F5ECDC] transition-[opacity,visibility] duration-500",
          drawerOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none",
        )}
        aria-hidden={!drawerOpen}
      >
        <div className="flex h-full flex-col px-6 pb-12 pt-28 sm:px-10 lg:px-16">
          <nav className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-1">
            {(pain ? painNavLinks : drawerLinks).map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="group flex items-baseline justify-between border-b border-[rgba(41,60,86,0.12)] py-5 text-[#293C56]"
                style={{ transitionDelay: drawerOpen ? `${i * 40}ms` : "0ms" }}
              >
                <span
                  className="font-serif font-normal tracking-tight"
                  style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
                >
                  {link.name}
                </span>
                <span className="text-sm text-[#7EA4CD] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={bookHref}
              onClick={() => setDrawerOpen(false)}
              className="editorial-book-btn inline-flex h-11 items-center justify-center border border-[#293C56] bg-[#293C56] px-6 text-sm font-medium text-[#F5ECDC] transition-colors duration-500 hover:bg-transparent hover:text-[#293C56]"
            >
              Book a consultation
            </Link>
            <a
              href="https://wa.me/447861933979"
              className="editorial-link text-sm font-medium text-[#293C56]"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp the clinic
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
