import { lazy, Suspense, type ComponentType, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { findCategoryForHref } from "@/data/treatmentCategories";
import { relatedTreatments } from "@/data/treatmentsNav";
import { concernsForPath } from "@/data/treatmentConcerns";
import { treatmentWhatsAppMessage, whatsappHref } from "@/lib/whatsapp";
import { LandingStickyBar } from "../DetailActions";
import { detailFees } from "../detailFees";
import { useTreatmentMetadata } from "../useTreatmentMetadata";
import type { TreatmentLandingPageData } from "../TreatmentLandingPage";
import {
  isTreatmentComparisonEnabled,
  showIllustrativeComparisons,
} from "@/lib/illustrativeComparisons";
import { ConcernMiniature, type MiniatureTopic } from "./ConcernMiniature";
import { factsBandCount } from "./treatmentFacts";
import { WatercolourPortrait } from "./WatercolourComparison";
import "./treatment-editorial.css";

const comparisonsEnabled = import.meta.env.DEV && showIllustrativeComparisons;

export type ComparisonId =
  | "chemical-peels"
  | "morpheus8"
  | "forma"
  | "lumecca"
  | "skin-boosters"
  | "profhilo"
  | "anti-wrinkle"
  | "dermal-fillers"
  | "lip-fillers"
  | "filler-dissolving"
  | "jaw-slimming";

const comparisonModules: Record<ComparisonId, ComponentType> | null = comparisonsEnabled
  ? {
      "chemical-peels": lazy(() => import("./ChemicalPeelsComparison")),
      morpheus8: lazy(() => import("./Morpheus8Comparison")),
      forma: lazy(() => import("./FormaComparison")),
      lumecca: lazy(() => import("./LumeccaComparison")),
      "skin-boosters": lazy(() => import("./SkinBoostersComparison")),
      profhilo: lazy(() => import("./ProfhiloComparison")),
      "anti-wrinkle": lazy(() => import("./AntiWrinkleComparison")),
      "dermal-fillers": lazy(() => import("./DermalFillersComparison")),
      "lip-fillers": lazy(() => import("./LipFillersComparison")),
      "filler-dissolving": lazy(() => import("./FillerDissolvingComparison")),
      "jaw-slimming": lazy(() => import("./JawSlimmingComparison")),
    }
  : null;

export type EditorialLayout = "still-life" | "portrait" | "device" | "consultation";

export type FactItem = {
  label: string;
  value: string;
  note: ReactNode;
};

export type ConcernLink = {
  name: string;
  href: string;
};

export type ConcernTile = {
  title: string;
  copy: string;
  topic?: MiniatureTopic;
  href?: string;
  links?: ConcernLink[];
};

export type ConcernLayout = "illustrated" | "text";

export type HeroNotice = {
  heading: string;
  body: string;
};

export type VisitStep = {
  number: string;
  title: string;
  body: string;
};

export type Disclosure = {
  title: string;
  body: ReactNode;
};

export type HowItWorks = {
  heading: ReactNode;
  paragraphs: string[];
};

export type PricingGroup = {
  title?: string;
  names: string[];
};

export type PricingSection = {
  heading: ReactNode;
  intro: string;
  layout?: "pair" | "list";
  notes?: Record<string, string>;
  groups?: PricingGroup[];
};

export type DeviceArt = {
  src: string;
  alt: string;
  className?: string;
};

export type TreatmentEditorialPageProps = {
  data: TreatmentLandingPageData;
  layout: EditorialLayout;
  title?: string;
  descriptor: string;
  introduction: string;
  stillLife?: { src: string; alt: string };
  device?: DeviceArt;
  portrait?: { src: string; alt: string; caption: string };
  comparison?: ComparisonId;
  facts: FactItem[];
  concernHeading: ReactNode;
  concernIntro: string;
  concernTiles: ConcernTile[];
  concernLayout?: ConcernLayout;
  concernNote?: ReactNode;
  heroNotice?: HeroNotice;
  howItWorks?: HowItWorks;
  pricing: PricingSection;
  omitFeeNames?: string[];
  feeLabels?: Record<string, string>;
  feesLinkLabel: string;
  bookingLabel?: string;
  availabilityLabel?: string;
  stickyBookLabel?: string;
  visitHeading: ReactNode;
  visitSteps: VisitStep[];
  suitabilityHeading: ReactNode;
  suitabilityIntro: string[];
  risksHeading: string;
  risks: string[];
  disclosures?: Disclosure[];
  invitation?: { src: string; alt?: string; caption?: string };
  closingHeading?: ReactNode;
  closingCopy?: string;
  journal?: { href: string; label: string };
};

function ConcernLinks({ links }: { links: ConcernLink[] }) {
  return (
    <p className="te-concern-links">
      {links.map((item, index) => (
        <span key={item.href}>
          {index > 0 ? " · " : ""}
          <Link href={item.href}>{item.name}</Link>
        </span>
      ))}
    </p>
  );
}

function ConcernTileView({
  tile,
  layout,
}: {
  tile: ConcernTile;
  layout: ConcernLayout;
}) {
  const illustrated = layout === "illustrated" && Boolean(tile.topic);
  const body = (
    <>
      {illustrated ? <ConcernMiniature topic={tile.topic!} /> : null}
      <div className="te-concern-copy">
        <h3>{tile.title}</h3>
        <p>{tile.copy}</p>
      </div>
    </>
  );
  const className = layout === "text" ? "te-concern te-concern-text" : "te-concern";

  if (tile.href && !tile.links?.length) {
    return (
      <Link href={tile.href} className={`${className} te-concern-link`}>
        {body}
      </Link>
    );
  }

  return (
    <div className={className}>
      {body}
      {tile.links && tile.links.length > 0 ? <ConcernLinks links={tile.links} /> : null}
    </div>
  );
}

function groupedFees(
  fees: { name: string; price: string }[],
  groups?: PricingGroup[],
) {
  if (!groups?.length) return [{ names: fees.map((row) => row.name) }];
  const used = new Set(groups.flatMap((group) => group.names));
  const extras = fees.map((row) => row.name).filter((name) => !used.has(name));
  return extras.length ? [...groups, { title: "Other fees", names: extras }] : groups;
}

export default function TreatmentEditorialPage({
  data,
  layout,
  title,
  descriptor,
  introduction,
  stillLife,
  device,
  portrait,
  comparison,
  facts = [],
  concernHeading,
  concernIntro,
  concernTiles,
  concernLayout = "illustrated",
  concernNote,
  heroNotice,
  howItWorks,
  pricing,
  omitFeeNames = [],
  feeLabels,
  feesLinkLabel,
  bookingLabel = "Book a skin consultation",
  availabilityLabel = "Check treatment availability",
  stickyBookLabel,
  visitHeading,
  visitSteps,
  suitabilityHeading,
  suitabilityIntro,
  risksHeading,
  risks,
  disclosures = [],
  invitation,
  closingHeading,
  closingCopy,
  journal,
}: TreatmentEditorialPageProps) {
  const [location] = useLocation();
  const path = location.startsWith("/treatments/")
    ? location.replace(/\/$/, "")
    : new URL(data.canonical).pathname;
  const slug = path.split("/").pop() ?? data.slug;
  const category = findCategoryForHref(path);
  const { fees: listedFees, consultation } = detailFees(path, data);
  const fees = omitFeeNames.length
    ? listedFees.filter((row) => !omitFeeNames.includes(row.name))
    : listedFees;
  const treatmentName = title ?? data.procedureSchema.name.replace(/\s+Oxford$/i, "").trim() ?? data.h1;
  const consultationHref = "/book?consultation=aesthetic-skin";
  const treatmentHref = data.bookingUrl ?? `/book?treatment=${slug}`;
  const Comparison =
    comparison && comparisonModules && isTreatmentComparisonEnabled(comparison)
      ? comparisonModules[comparison]
      : null;
  const portraitLed = layout === "portrait";
  const PortraitArt = Comparison ? (
    <Suspense fallback={portrait ? <WatercolourPortrait {...portrait} /> : null}>
      <Comparison />
    </Suspense>
  ) : portrait ? (
    <WatercolourPortrait {...portrait} />
  ) : null;
  const contact = {
    slug,
    bookingUrl: consultationHref,
    whatsappUrl: whatsappHref(treatmentWhatsAppMessage(treatmentName)),
  };
  const concerns = concernsForPath(path);
  const related = relatedTreatments[slug] ?? [];
  const leftoverConcerns = concerns.filter(
    (item) =>
      !concernTiles.some(
        (tile) => tile.href === item.href || tile.links?.some((link) => link.href === item.href),
      ),
  );
  useTreatmentMetadata(data, category);

  return (
    <article className={`home-paper treatment-editorial te-layout-${layout}`}>
      <div className="te-wrap">
        <nav aria-label="Breadcrumb" className="te-crumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/treatments">Treatments</Link>
          {category && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={`/treatments/${category.slug}`}>{category.name}</Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{treatmentName}</span>
        </nav>

        <section className="te-hero">
          <div>
            <h1 className="home-display">{treatmentName}</h1>
            <em>{descriptor}</em>
            <p>{introduction}</p>
            {heroNotice ? (
              <aside className="te-hero-notice" aria-label={heroNotice.heading}>
                <h2>{heroNotice.heading}</h2>
                <p>{heroNotice.body}</p>
              </aside>
            ) : null}
            <div className="te-actions">
              <a
                id="book-cta-hero"
                className="js-book-cta te-book"
                data-treatment={slug}
                href={consultationHref}
              >
                {bookingLabel}
                <span className="te-book-arrow" aria-hidden="true">→</span>
              </a>
            </div>
            {consultation && (
              <p className="te-fee">45-minute consultation · {consultation.price}</p>
            )}
            {fees.length > 0 && (
              <p className="te-fee">
                <a className="te-text-link" href="#fees">
                  {feesLinkLabel}
                </a>
              </p>
            )}
          </div>
          {stillLife && (
            <img
              className="te-still"
              src={stillLife.src}
              alt={stillLife.alt}
              width={1536}
              height={1024}
              fetchPriority="high"
            />
          )}
          {device && (
            <img
              className={`te-device ${device.className ?? ""}`.trim()}
              src={device.src}
              alt={device.alt}
              width={1254}
              height={1254}
              fetchPriority="high"
            />
          )}
          {portraitLed ? <div className="te-hero-portrait">{PortraitArt}</div> : null}
        </section>
      </div>

      {factsBandCount(facts.length) > 0 && (
        <section className="te-wash" aria-label="Treatment at a glance">
          <div className={`te-wrap te-facts te-facts-${factsBandCount(facts.length)}`}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <span>{fact.label}</span>
                <i>{fact.value}</i>
                <small>{fact.note}</small>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className={`te-wrap te-section ${portraitLed ? "te-concerns-block" : "te-duo"}`}>
        <div className="te-copy">
          <h2 className="home-display">{concernHeading}</h2>
          <p>{concernIntro}</p>
          <div
            className={
              concernLayout === "text"
                ? `te-concerns te-concerns-text te-concerns-text-${Math.min(concernTiles.length, 3)}`
                : `te-concerns te-concerns-illustrated te-concerns-illustrated-${Math.min(concernTiles.length, 4)}`
            }
          >
            {concernTiles.map((tile) => (
              <ConcernTileView key={tile.title} tile={tile} layout={concernLayout} />
            ))}
          </div>
          {concernNote ? <div className="te-concern-note">{concernNote}</div> : null}
        </div>
        {portraitLed ? null : <div>{PortraitArt}</div>}
      </section>

      {howItWorks && (
        <section className="te-wrap te-section te-how">
          <div>
            <h2 className="home-display">{howItWorks.heading}</h2>
          </div>
          <div className="te-copy">
            {howItWorks.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      <section className="te-wash" id="fees">
        <div
          className={`te-wrap te-section ${pricing.layout === "list" ? "te-prices-list" : "te-prices"}`}
        >
          <div className="te-copy">
            <h2 className="home-display">{pricing.heading}</h2>
            <p>
              {pricing.intro}
              {consultation ? ` Your ${consultation.price} consultation is separate.` : " A consultation is booked separately."}
            </p>
            <p className="te-price-links">
              <Link className="te-text-link" href="/pricing">
                Full price list
              </Link>
              <a className="js-book-cta te-text-link" data-treatment={slug} href={treatmentHref}>
                {availabilityLabel}
              </a>
            </p>
          </div>
          {pricing.layout === "list" ? (
            <div className="te-fee-groups">
              {groupedFees(fees, pricing.groups).map((group) => (
                <div key={group.title ?? group.names.join("-")}>
                  {group.title ? <h3>{group.title}</h3> : null}
                  {group.names.map((name) => {
                    const row = fees.find((item) => item.name === name);
                    if (!row) return null;
                    return (
                      <div className="te-fee-row" key={row.name}>
                        <span>{feeLabels?.[row.name] ?? row.name}</span>
                        <em>{row.price}</em>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            fees
              .filter((row) => !/consultation/i.test(row.name))
              .map((row) => (
                <div className="te-price" key={row.name}>
                  <h3>{feeLabels?.[row.name] ?? row.name}</h3>
                  {pricing.notes?.[row.name] ? <p>{pricing.notes[row.name]}</p> : null}
                  <em>{row.price}</em>
                </div>
              ))
          )}
        </div>
      </section>

      <section className="te-wrap te-section">
        <h2 className="home-display">{visitHeading}</h2>
        <div className="te-steps">
          {visitSteps.map((step) => (
            <div key={step.number}>
              <i>{step.number}</i>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="te-wash">
        <div className="te-wrap te-section te-half">
          <div className="te-copy">
            <h2 className="home-display">{suitabilityHeading}</h2>
            {suitabilityIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="te-copy">
            <h3>{risksHeading}</h3>
            {risks.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {disclosures.length > 0 && (
              <div className="te-disclose">
                {disclosures.map((item) => (
                  <details key={item.title}>
                    <summary>{item.title}</summary>
                    {item.body}
                  </details>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {data.faqs.length > 0 && (
        <section className="te-wrap te-section te-half" id="questions">
          <h2 className="home-display">
            Common <em>questions</em>
          </h2>
          <div className="te-faq te-disclose">
            {data.faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="te-wash">
        <div className="te-wrap te-close">
          <div className="te-copy">
            <h2 className="home-display">
              {closingHeading ?? (
                <>
                  Let’s discuss <em>your skin</em>
                </>
              )}
            </h2>
            <p>
              {closingCopy ??
                "Meet Dr Inga Taganova, GP, at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ. You can come for advice and decide in your own time."}
            </p>
            <div className="te-actions">
              <a className="js-book-cta te-book" data-treatment={slug} href={consultationHref}>
                {bookingLabel}
                <span className="te-book-arrow" aria-hidden="true">→</span>
              </a>
            </div>
            {consultation && <p className="te-fee">45-minute consultation · {consultation.price}</p>}
            <p className="te-fee">
              <Link href="/about">Dr Inga Taganova, GP</Link>
              {" · "}GMC 4727817
            </p>
            <p className="te-contact">
              <a className="te-text-link" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a className="te-text-link" href="tel:+447739309380">
                07739 309380
              </a>
            </p>
          </div>
          {invitation && (
            <figure className="te-room">
              <img src={invitation.src} alt={invitation.alt ?? ""} width={1536} height={1024} />
              {invitation.caption ? <figcaption>{invitation.caption}</figcaption> : null}
            </figure>
          )}
        </div>
      </section>

      {(related.length > 0 || leftoverConcerns.length > 0 || journal) && (
        <div className="te-wrap te-related">
          <span>Explore other treatments</span>
          {related.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.name}
            </Link>
          ))}
          {leftoverConcerns.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.name}
            </Link>
          ))}
          {journal ? <Link href={journal.href}>{journal.label}</Link> : null}
        </div>
      )}

      <LandingStickyBar contact={contact} stickyBookLabel={stickyBookLabel ?? bookingLabel} />
    </article>
  );
}
