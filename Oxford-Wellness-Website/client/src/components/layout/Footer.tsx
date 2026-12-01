import { Link, useLocation } from "wouter";
import { Facebook, Instagram } from "lucide-react";
import { isPainRoute, PAIN_CONTACT_HREF, SHOW_PAIN_DOCTOR } from "@/lib/brand";
import { openCookieSettings } from "@/lib/analytics";

function CookieChoices() {
  return (
    <p className="text-xs text-muted-foreground">
      <Link href="/cookie-policy" className="hover:text-secondary">Cookie policy</Link>
      <span aria-hidden="true"> · </span>
      <button type="button" className="hover:text-secondary" onClick={openCookieSettings}>
        Cookie settings
      </button>
    </p>
  );
}

export default function Footer() {
  const [location] = useLocation();
  const pain = isPainRoute(location);

  if (pain) {
    return (
      <footer className="bg-background border-t border-border">
        <div className="container-page py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-2 md:col-span-1">
              <p className="font-sans font-semibold text-primary mb-3">
                The Oxford Pain Doctor
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[16rem]">
                Consultant-led, evidence-led chronic pain care with Dr Richard Sawyer.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-normal text-muted-foreground mb-3">Care</p>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li><Link href="/oxford-pain-doctor/how-we-help" className="hover:text-secondary">How we help</Link></li>
                <li><Link href="/oxford-pain-doctor/library" className="hover:text-secondary">Pain Library</Link></li>
                <li><Link href="/oxford-pain-doctor/about" className="hover:text-secondary">About Dr Richard</Link></li>
                <li><Link href={PAIN_CONTACT_HREF} className="hover:text-secondary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium tracking-normal text-muted-foreground mb-3">Also here</p>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li><Link href="/" className="hover:text-secondary">The Oxford Wellness Doctor</Link></li>
                <li><Link href="/about" className="hover:text-secondary">About Dr Inga</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-secondary">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium tracking-normal text-muted-foreground mb-3">Visit</p>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Belsyre Court<br />
                57 Woodstock Rd<br />
                Oxford OX2 6HJ
              </p>
              <a href="tel:+44-7739-309380" className="block text-sm text-foreground/80 mt-3 hover:text-secondary">
                07739 309380
              </a>
            </div>
          </div>
          <div className="border-t border-border pt-6 space-y-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} The Oxford Pain Doctor. Dr Richard Sawyer, GMC No. 03640384. Part of The Oxford Wellness Doctor.
            </p>
            <CookieChoices />
            <p className="text-xs text-muted-foreground">Website Designed by Nicholas Sawyer</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-page py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-3 inline-block" aria-label="The Oxford Wellness Doctor">
              <img
                src="/brand/lockup.svg"
                alt="The Oxford Wellness Doctor"
                width={223}
                height={48}
                className="h-12 w-[223px]"
                decoding="async"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[16rem]">
              Private midlife care with Dr Inga Taganova, skin, body confidence and intimate wellness in Oxford.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-normal text-muted-foreground mb-3">Women's health</p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li><Link href="/concerns" className="hover:text-secondary">Concerns we help with</Link></li>
              <li><Link href="/menopause-clinic-oxford" className="hover:text-secondary">Menopause clinic</Link></li>
              <li><Link href="/perimenopause-oxford" className="hover:text-secondary">Perimenopause</Link></li>
              <li><Link href="/womens-health-oxford" className="hover:text-secondary">Women's health</Link></li>
              <li><Link href="/sexual-wellness-oxford" className="hover:text-secondary">Intimate health</Link></li>
              <li><Link href="/longevity-medicine-oxford" className="hover:text-secondary">Longevity medicine</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium tracking-normal text-muted-foreground mb-3">Skin & aesthetics</p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li><Link href="/skin-clinic-oxford" className="hover:text-secondary">Skin clinic</Link></li>
              <li><Link href="/menopause-skin" className="hover:text-secondary">Menopause skin</Link></li>
              <li><Link href="/treatments/profhilo-oxford" className="hover:text-secondary">Profhilo</Link></li>
              <li><Link href="/treatments/morpheus8-oxford" className="hover:text-secondary">Morpheus8</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium tracking-normal text-muted-foreground mb-3">Clinic</p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li><Link href="/about" className="hover:text-secondary">About Dr Inga</Link></li>
              <li><Link href="/gift-vouchers" className="hover:text-secondary">Gift vouchers</Link></li>
              <li><Link href="/blog" className="hover:text-secondary">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-secondary">Contact</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-secondary">Privacy</Link></li>
              {SHOW_PAIN_DOCTOR ? (
                <li><Link href="/oxford-pain-doctor" className="hover:text-secondary">The Oxford Pain Doctor</Link></li>
              ) : null}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium tracking-normal text-muted-foreground mb-3">Visit</p>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Belsyre Court<br />
              57 Woodstock Rd<br />
              Oxford OX2 6HJ
            </p>
            <a href="tel:+44-7739-309380" className="block text-sm text-foreground/80 mt-3 hover:text-secondary">
              07739 309380
            </a>
            <div className="flex gap-4 mt-4 text-muted-foreground">
              <a href="https://www.instagram.com/theoxfordwellnessdoctor/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-secondary"><Instagram size={18} /></a>
              <a href="https://www.facebook.com/theoxfordwellnessdoctor/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-secondary"><Facebook size={18} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6 space-y-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} The Oxford Wellness Doctor. Dr Inga Taganova, GMC No. 4727817.{SHOW_PAIN_DOCTOR ? " Dr Richard Sawyer, GMC No. 03640384." : ""}
          </p>
          <CookieChoices />
          <p className="text-xs text-muted-foreground">Website Designed by Nicholas Sawyer</p>
        </div>
      </div>
    </footer>
  );
}
