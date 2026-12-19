import { Link, useLocation } from "wouter";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { isPainRoute, PAIN_BOOK_HREF, PAIN_CONTACT_HREF } from "@/lib/brand";
import { useBasket } from "@/lib/basket";

const row2Links = [
  { name: "Women's health", href: "/treatments#womens-health" },
  { name: "Skin", href: "/treatments#skin" },
  { name: "Menopause", href: "/menopause-clinic-oxford" },
  { name: "Conditions", href: "/conditions" },
  { name: "Treatments", href: "/treatments" },
  { name: "Prices", href: "/pricing" },
  { name: "About Dr Inga", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const painNavLinks = [
  { name: "About", href: "/oxford-pain-doctor/about" },
  { name: "How we help", href: "/oxford-pain-doctor/how-we-help" },
  { name: "Library", href: "/oxford-pain-doctor/library" },
  { name: "Contact", href: PAIN_CONTACT_HREF },
  { name: "Wellness", href: "/" },
];

/**
 * Estelle Manor–style two-row header:
 * Row 1 brand/utility, Row 2 centered nav with hairline dividers.
 * Transparent white over full-bleed hero; warm paper #FAF6F0 when scrolled.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [location] = useLocation();
  const { itemCount, hydrated } = useBasket();
  const basketCount = hydrated ? itemCount : 0;
  const pain = isPainRoute(location);
  const homeHref = pain ? "/oxford-pain-doctor" : "/";
  const brand = pain ? "The Oxford Pain Doctor" : "The Oxford Wellness Doctor";
  const bookHref = pain ? PAIN_BOOK_HREF : "/book";
  const onHero = location === "/" && !scrolled && !drawerOpen;
  const light = onHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  const ink = light ? "text-[#FAF6F0]" : "text-[#293C56]";
  const hair = light ? "border-white/25" : "border-[rgba(41,60,86,0.12)]";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-[background-color,border-color,color] duration-500",
          drawerOpen || scrolled || location !== "/"
            ? "border-b border-[rgba(41,60,86,0.10)] bg-[#FAF6F0] text-[#293C56]"
            : "border-b border-transparent bg-transparent text-[#FAF6F0]",
        )}
      >
        {/* Soft top scrim over hero for legibility */}
        {onHero ? (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent"
            aria-hidden
          />
        ) : null}

        {/* Row 1 */}
        <div className="relative grid h-16 grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2">
            {!pain ? (
              <Link href="/" className={cn("hidden items-center gap-2 sm:flex", ink)}>
                <img
                  src={light ? "/brand/lockup-compact-cream.svg" : "/brand/lockup-compact.svg"}
                  alt=""
                  aria-hidden
                  className="h-7 w-auto opacity-90"
                />
                <span className="text-[12px] font-medium tracking-normal">Oxford</span>
              </Link>
            ) : null}
          </div>

          <Link
            href={homeHref}
            className="justify-self-center"
            aria-label={brand}
          >
            {pain ? (
              <span className={cn("font-serif text-lg tracking-tight", ink)}>{brand}</span>
            ) : (
              <span
                className={cn(
                  "block text-center font-serif tracking-tight",
                  ink,
                )}
                style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.45rem)", lineHeight: 1.15 }}
              >
                The Oxford Wellness Doctor
              </span>
            )}
          </Link>

          <div className="flex items-center justify-end gap-3 sm:gap-4">
            {!pain ? (
              <>
                <Link
                  href="/gift-vouchers/basket"
                  className={cn("relative hidden items-center gap-1.5 text-[12px] font-medium md:inline-flex", ink)}
                  aria-label={
                    basketCount > 0
                      ? `Shop, ${basketCount} ${basketCount === 1 ? "item" : "items"} in basket`
                      : "Shop"
                  }
                >
                  <ShoppingBag size={16} strokeWidth={1.75} aria-hidden />
                  Shop
                  {basketCount > 0 ? (
                    <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#7EA4CD] px-1 text-[10px] text-white">
                      {basketCount}
                    </span>
                  ) : null}
                </Link>
                <Link
                  href="/gift-vouchers"
                  className={cn("hidden text-[12px] font-medium md:inline", ink)}
                >
                  Vouchers
                </Link>
              </>
            ) : null}
            <Link
              href={bookHref}
              className={cn(
                "hidden h-8 items-center px-3.5 text-[12px] font-medium transition-colors duration-300 sm:inline-flex",
                light
                  ? "bg-[#7EA4CD] text-white hover:bg-[#7EA4CD]/90"
                  : "bg-[#293C56] text-[#FAF6F0] hover:bg-[#293C56]/90",
              )}
            >
              Book now
            </Link>
            <button
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="estelle-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className={cn("flex h-9 w-9 items-center justify-center lg:hidden", ink)}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span className="flex w-5 flex-col gap-[5px]" aria-hidden>
                <span className={cn("block h-px w-full bg-current", drawerOpen && "translate-y-[6px] rotate-45 transition-transform")} />
                <span className={cn("block h-px w-full bg-current", drawerOpen && "opacity-0")} />
                <span className={cn("block h-px w-full bg-current", drawerOpen && "-translate-y-[6px] -rotate-45 transition-transform")} />
              </span>
            </button>
          </div>
        </div>

        {/* Row 2 */}
        {!pain ? (
          <nav
            className={cn(
              "relative hidden h-10 items-center justify-center border-t lg:flex",
              hair,
            )}
          >
            <ul className="flex items-center">
              {row2Links.map((link, i) => (
                <li key={link.href} className="flex items-center">
                  {i > 0 ? (
                    <span className={cn("mx-0 h-3 w-px", light ? "bg-white/30" : "bg-[rgba(41,60,86,0.15)]")} aria-hidden />
                  ) : null}
                  <Link
                    href={link.href}
                    className={cn(
                      "px-3 text-[12px] font-medium tracking-normal xl:px-3.5",
                      ink,
                      "hover:opacity-70",
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <nav className={cn("relative hidden h-10 items-center justify-center border-t lg:flex", hair)}>
            <ul className="flex items-center">
              {painNavLinks.map((link, i) => (
                <li key={link.href} className="flex items-center">
                  {i > 0 ? (
                    <span className={cn("mx-0 h-3 w-px", light ? "bg-white/30" : "bg-[rgba(41,60,86,0.15)]")} aria-hidden />
                  ) : null}
                  <Link href={link.href} className={cn("px-3 text-[12px] font-medium", ink)}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <div
        id="estelle-drawer"
        className={cn(
          "fixed inset-0 z-40 bg-[#FAF6F0] transition-[opacity,visibility] duration-500 lg:hidden",
          drawerOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-full flex-col px-6 pb-10 pt-24">
          <nav className="flex flex-1 flex-col gap-1">
            {(pain ? painNavLinks : row2Links).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="border-b border-[rgba(41,60,86,0.12)] py-4 font-serif text-2xl text-[#293C56]"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <Link
            href={bookHref}
            onClick={() => setDrawerOpen(false)}
            className="mt-6 inline-flex h-11 items-center justify-center bg-[#293C56] px-6 text-sm font-medium text-[#FAF6F0]"
          >
            Book now
          </Link>
        </div>
      </div>
    </>
  );
}
