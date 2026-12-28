import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { careGuide, filterCare } from "@/data/careGuide";
import { consultationEntries } from "@/data/consultationFilter";
import { CONSULTATION_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/whatsapp";
import { FieldGuide, GuideBook, GuideSearch } from "./FieldGuide";

function Help() {
  return (
    <aside className="pt-8 text-primary">
      <h2 className="guide-heading">Not sure <em>what to book?</em></h2>
      <p className="mt-3 max-w-[48ch] leading-relaxed">Ask the clinic about the right appointment for you.</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
        <a className="clinic-link js-call-cta" href="tel:+447739309380">07739 309380</a>
        <a className="clinic-link js-whatsapp-cta" href={whatsappHref(CONSULTATION_WHATSAPP_MESSAGE)}
          target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <Link href="/contact" className="clinic-link">Send an enquiry</Link>
      </div>
    </aside>
  );
}

export default function CareDirectory({ slug }: { slug?: string }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const current = careGuide.find(group => group.slug === slug);
  const generalHealth = (slug ?? filter) === "general-health";
  const matching = filterCare(query, slug);
  const consultations = consultationEntries(matching);
  const consultationsOnly = filter === "consultations";
  const groups = consultationsOnly
    ? [{ slug: filter, name: "Consultations", art: careGuide[0].art, entries: consultations }]
    : matching.filter(group => !filter || group.slug === filter);
  const filters = [
    { value: "", label: "All areas of care", count: undefined },
    { value: "consultations", label: "Consultations", count: consultations.length },
    ...careGuide.map(group => ({
      value: group.slug,
      label: group.name,
      count: matching.find(match => match.slug === group.slug)?.entries.length ?? 0,
    })),
  ];
  const count = groups.reduce((sum, group) => sum + group.entries.length, 0);
  const reset = () => {
    setQuery("");
    setFilter("");
    document.getElementById("care-search")?.focus();
  };
  const searchable = !current || current.entries.length > 5;
  const painting = (current ?? groups[0] ?? careGuide.find(group => group.slug === filter) ?? careGuide[0]).art;

  return (
    <div className="home-paper field-guide">
      <FieldGuide
        directory
        painting={painting}
        title={current ? current.name : <>Consultations <em>&amp; treatments</em></>}
        navigation={current && (
          <Link className="guide-back" href="/treatments">
            <ArrowLeft aria-hidden size={17} /> All treatments
          </Link>
        )}
        links={<>
          {generalHealth ? (
            <Link href="/contact#enquiry" className="guide-book">
              Enquire about a consultation <ArrowRight aria-hidden size={19} strokeWidth={1.5} />
            </Link>
          ) : (
            <GuideBook>{current ? "Book a consultation" : "Book an appointment"}</GuideBook>
          )}
          <Link href="/conditions" className="clinic-link">Browse by concern</Link>
          <Link href="/pricing" className="clinic-link">Full price list</Link>
        </>}
      >
        <p className="guide-intro">
          {current?.intro ?? "Explore care with Dr Inga Taganova, GP, in North Oxford. Search by concern or treatment."}
        </p>
        {searchable && (
          <GuideSearch id="care-search" resultsId="care-results" query={query} onChange={setQuery}
            label="Search treatments and concerns"
            placeholder={current ? "Search this area of care" : "Try “dryness” or “Morpheus8”"} />
        )}
        {!current && (
          <nav className="guide-filters guide-areas" aria-label="Consultations and areas of care">
            <select aria-label="Filter consultations and treatments" value={filter} onChange={event => setFilter(event.currentTarget.value)}>
              {filters.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}
            </select>
            {filters.map(({ value, label, count }) => (
              <button key={value} type="button" aria-pressed={filter === value}
                onClick={() => setFilter(value)}>
                {label}{count !== undefined && <sup> {count}</sup>}
              </button>
            ))}
          </nav>
        )}
        <div id="care-results" tabIndex={-1} className="guide-results">
            <p role="status" className={query.trim() || filter ? "pt-6 text-sm font-medium" : "sr-only"}>
              {(query.trim() || filter) && `${count} ${count === 1 ? "match" : "matches"} in this directory`}
            </p>
            {count === 0 && (
              <div className="py-8">
                <h2 className="text-3xl">Can’t find a match?</h2>
                <p className="mt-3">Try a shorter phrase or <Link className="clinic-link" href="/conditions">browse all concerns</Link>.</p>
                <button className="clinic-link mt-4 py-2 text-sm" type="button" onClick={reset}>Clear search</button>
              </div>
            )}
            {count > 0 && groups.map(group => (
              <section key={group.slug} id={group.slug} data-plate={group.art} className="guide-group">
                {group.slug === "body" && <span id="weight" className="absolute top-0 scroll-mt-28" />}
                {!current && (
                  <h2 className="guide-heading">
                    {consultationsOnly ? group.name : (
                      <Link href={`/treatments/${group.slug}`} className="hover:underline decoration-1 underline-offset-4">
                        {group.name} <ArrowUpRight className="inline" aria-hidden size={23} strokeWidth={1.4} />
                      </Link>
                    )}
                  </h2>
                )}
                <ul className="guide-entries">
                  {group.entries.map(entry => (
                    <li key={entry.name + entry.href}>
                      <Link href={entry.href} className="guide-entry">
                        <span>
                          <span className="guide-name">{entry.name}</span>
                          <span className="guide-description">{entry.description}</span>
                        </span>
                        <span className="guide-fee">{entry.fee ?? "Read more"}</span>
                        <ArrowRight size={21} aria-hidden strokeWidth={1.4} />
                      </Link>
                    </li>
                  ))}
                </ul>
                {group.slug === "body" && !query && (
                  <Link className="clinic-link mt-5 inline-block text-sm" href="/conditions/midlife/weight-changes-midlife">
                    Read about weight changes in midlife
                  </Link>
                )}
              </section>
            ))}
            {current && (
              <nav aria-label="Areas of care" className="guide-filters">
                {careGuide.map(group => (
                  <Link key={group.slug} href={`/treatments/${group.slug}`} aria-current={slug === group.slug ? "page" : undefined}>
                    {group.name}
                  </Link>
                ))}
              </nav>
            )}
            {searchable && <a href="#care-search" className="mt-6 inline-block text-sm clinic-link">Back to search</a>}
        </div>
        <Help />
        <Link className="clinic-link mt-4 inline-block text-sm" href="/personalised-treatment-plans">Personalised treatment plans</Link>
      </FieldGuide>
    </div>
  );
}
