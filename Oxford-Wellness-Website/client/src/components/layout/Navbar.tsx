import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Link, useLocation } from "wouter";
import { useBasket } from "@/lib/basket";
import {
  isPainRoute,
  PAIN_BOOK_HREF,
  PAIN_CONTACT_HREF,
  PAIN_PATH_PREFIX,
  SHOW_PAIN_DOCTOR,
} from "@/lib/brand";
import { BasketNavLink } from "@/components/shop/BasketNavLink";
import { CareIndex, careDirectories } from "./ConditionsTreatmentsMenus";
import "./practice-layout.css";

const wellnessLinks = [
  { name: "About Dr Inga", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
  { name: "Shop", href: "/gift-vouchers" },
];

const wellnessShortcuts = [
  ...careDirectories.map(({ name, slug }) => ({ name, href: `/${slug}` })),
  ...wellnessLinks,
];

const painLinks = [
  { name: "How we help", href: `${PAIN_PATH_PREFIX}/how-we-help` },
  { name: "About Dr Richard", href: `${PAIN_PATH_PREFIX}/about` },
  { name: "Pain Library", href: `${PAIN_PATH_PREFIX}/library` },
  { name: "Contact", href: PAIN_CONTACT_HREF },
];

export default function Navbar() {
  const [location] = useLocation();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const { itemCount, hydrated } = useBasket();
  const pain = isPainRoute(location);
  const home = location === "/" || location === "";
  const links = pain ? painLinks : wellnessLinks;
  const showBasket = !pain && (
    (hydrated && itemCount > 0) || location.startsWith("/gift-vouchers") || location === "/shop"
  );
  const menuOpen = menuPath === location;
  const dismiss = () => setMenuPath(null);

  useEffect(() => {
    if (!menuOpen) {
      setMenuPath(null);
      return;
    }
    const panel = dialog.current!;
    const opener = openButton.current;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    // The homepage may already own the Lenis lock.
    const resume = lenis && !lenis.isStopped;
    if (resume) lenis.stop();
    root.style.overflow = "hidden";
    panel.showModal();
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      panel.close();
      root.style.overflow = overflow;
      if (resume) lenis.start();
      opener?.focus({ preventScroll: true });
    };
  }, [menuOpen, lenis]);

  const masthead = (inMenu: boolean) => (
    <div className="practice-masthead">
      <Link href={pain ? PAIN_PATH_PREFIX : "/"} className="practice-signature" onClick={dismiss}>
        {pain ? (
          <span>The Oxford Pain Doctor</span>
        ) : (
          <img src="/brand/lockup-compact.svg" alt="The Oxford Wellness Doctor" width={212} height={48} />
        )}
      </Link>
      {!inMenu && (
        <nav className="practice-shortcuts" aria-label="Main">
          {(pain ? painLinks : wellnessShortcuts).map(({ href, name }) => (
            <Link key={href} href={href} aria-current={location === href ? "page" : undefined}>
              {name}
            </Link>
          ))}
        </nav>
      )}
      {showBasket && <BasketNavLink className="practice-basket" onNavigate={dismiss} />}
      <Link href={pain ? PAIN_BOOK_HREF : "/book"} className="practice-book js-book-cta" onClick={dismiss}>
        Book<span>&nbsp;appointment</span>
      </Link>
      <button
        ref={inMenu ? closeButton : openButton}
        type="button"
        className="practice-menu-toggle"
        aria-label={inMenu ? "Close menu" : "Open menu"}
        aria-haspopup={inMenu ? undefined : "dialog"}
        aria-controls="practice-menu"
        aria-expanded={inMenu ? undefined : menuOpen}
        onClick={inMenu ? dismiss : () => setMenuPath(location)}
      >
        <span>{inMenu ? "Close" : "Menu"}</span>
        <i aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <header className={`practice-header${home ? " practice-header-home" : ""}`}>
      {masthead(false)}
      <dialog
        ref={dialog}
        id="practice-menu"
        className="practice-menu"
        aria-label="Site menu"
        onCancel={dismiss}
        data-lenis-prevent
      >
        {menuOpen && (
          <>
            {masthead(true)}
            <div className="practice-menu-scroll" data-lenis-prevent>
              <div className="practice-spread">
                <nav aria-label="Site directory" className="practice-directory">
                  {!pain && <CareIndex onNavigate={dismiss} />}
                  {links.map(({ href, name }) => (
                    <Link key={href} href={href} onClick={dismiss} aria-current={location === href ? "page" : undefined}>
                      {name}
                    </Link>
                  ))}
                  <div className="practice-secondary">
                    {pain ? (
                      <Link href="/" onClick={dismiss}>The Oxford Wellness Doctor</Link>
                    ) : (
                      <>
                        <Link href="/menopause-clinic-oxford" onClick={dismiss}>Menopause clinic</Link>
                        <Link href="/blog" onClick={dismiss}>Journal</Link>
                        <Link href="/gift-vouchers/gift-voucher" onClick={dismiss}>Gift vouchers</Link>
                        <Link href="/gift-vouchers/basket" onClick={dismiss}>Basket</Link>
                        {SHOW_PAIN_DOCTOR && (
                          <Link href={PAIN_PATH_PREFIX} onClick={dismiss} className="theme-pain text-primary">
                            The Oxford Pain Doctor
                          </Link>
                        )}
                      </>
                    )}
                  </div>
                </nav>
                <figure className="practice-plate">
                  <img src="/images/home/belsyre-interior-1024.webp" width={1024} height={682} alt="" />
                  <figcaption>
                    <Link href={pain ? PAIN_CONTACT_HREF : "/contact"} onClick={dismiss}>
                      Belsyre Court, Oxford
                    </Link>
                    <a className="js-call-cta" href="tel:+447739309380">07739 309380</a>
                  </figcaption>
                </figure>
              </div>
            </div>
          </>
        )}
      </dialog>
    </header>
  );
}
