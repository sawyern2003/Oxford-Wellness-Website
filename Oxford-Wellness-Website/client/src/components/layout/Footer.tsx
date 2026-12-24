import { Link, useLocation } from "wouter";
import { openCookieSettings } from "@/lib/analytics";
import {
  isPainRoute,
  PAIN_BOOK_HREF,
  PAIN_CONTACT_HREF,
  PAIN_PATH_PREFIX,
  SHOW_PAIN_DOCTOR,
} from "@/lib/brand";

export default function Footer() {
  const [location] = useLocation();
  const pain = isPainRoute(location);
  const brand = pain ? "The Oxford Pain Doctor" : "The Oxford Wellness Doctor";

  return (
    <footer className="practice-footer bg-background text-primary">
      <div className="container-wide">
        <div className="flex flex-col items-center gap-6 py-14 text-center md:py-20">
          <Link href={pain ? PAIN_PATH_PREFIX : "/"}>
            {pain ? (
              <span className="text-lg font-semibold tracking-tight">{brand}</span>
            ) : (
              <img src="/brand/lockup-compact.svg" alt={brand} width={212} height={48} loading="lazy" />
            )}
          </Link>
          <address className="text-sm leading-7 not-italic">
            <Link href={pain ? PAIN_CONTACT_HREF : "/contact"}>
              Belsyre Court, 57 Woodstock Road, <span className="whitespace-nowrap">Oxford OX2 6HJ</span>
            </Link>
            <br />
            <a className="js-call-cta inline-block" href="tel:+447739309380">07739 309380</a>
          </address>
          <Link
            href={pain ? PAIN_BOOK_HREF : "/book"}
            className="js-book-cta group inline-flex min-h-11 items-center gap-4 font-serif text-3xl italic"
          >
            Book with {pain ? "Dr Richard" : "Dr Inga"}
            <span aria-hidden className="font-sans text-xl not-italic motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
          </Link>
          <nav aria-label="Footer" className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-4 text-sm md:gap-x-9">
            {pain ? (
              <>
                <Link href={`${PAIN_PATH_PREFIX}/about`}>About Dr Richard</Link>
                <Link href={`${PAIN_PATH_PREFIX}/how-we-help`}>How we help</Link>
                <Link href={`${PAIN_PATH_PREFIX}/library`}>Pain Library</Link>
                <Link href={PAIN_CONTACT_HREF}>Contact</Link>
                <Link href="/">The Oxford Wellness Doctor</Link>
                <Link href="/about">About Dr Inga</Link>
              </>
            ) : (
              <>
                <Link href="/treatments">Treatments</Link>
                <Link href="/conditions">Conditions</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/gift-vouchers">Gift vouchers</Link>
                <Link href="/blog">Journal</Link>
                <a href="https://www.instagram.com/theoxfordwellnessdoctor/?hl=en" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://www.facebook.com/theoxfordwellnessdoctor/" target="_blank" rel="noopener noreferrer">Facebook</a>
              </>
            )}
          </nav>
        </div>
        <div className="flex flex-wrap items-baseline justify-center gap-x-8 gap-y-3 border-t border-primary/20 py-7 text-center text-xs leading-5 text-primary/85 lg:justify-between lg:text-left">
          <p>
            © {new Date().getFullYear()} {brand}.{" "}
            {pain ? (
              <>Dr Richard Sawyer, GMC No. 03640384. Part of The Oxford Wellness Doctor.</>
            ) : (
              <>Dr Inga Taganova, GMC No. 4727817.{SHOW_PAIN_DOCTOR && " Dr Richard Sawyer, GMC No. 03640384."}</>
            )}
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/cookie-policy">Cookie policy</Link>
            <button className="cursor-pointer" type="button" onClick={openCookieSettings}>Cookie settings</button>
          </div>
          <p>Website Designed by Nicholas Sawyer</p>
        </div>
      </div>
    </footer>
  );
}
