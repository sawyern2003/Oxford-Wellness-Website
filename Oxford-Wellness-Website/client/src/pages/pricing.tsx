import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Search } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { CATEGORY_LABELS, CATEGORY_ORDER, itemsInCategory, publicPrice } from "@/data/catalogue";
import { firstAppointments, otherAppointments } from "@/lib/pricing";
import "./clinic-folio.css";

const textLink =
  "font-medium underline decoration-primary/35 underline-offset-4 hover:decoration-primary focus-visible:outline-offset-4";

function searchable(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/&/g, " and ")
    .replace(/[-/,]/g, " ");
}

const groups = CATEGORY_ORDER.map((category) => {
  const items =
    category === "consultations"
      ? firstAppointments
      : category === "other"
        ? otherAppointments
        : itemsInCategory(category).map((item) => ({ ...item, price: publicPrice(item) }));
  const label = CATEGORY_LABELS[category];
  return {
    category,
    label,
    items: items.map((item) => ({
      ...item,
      search: searchable(`${label} ${item.name} ${item.description} ${item.price ?? ""} ${item.detailUrl ?? ""}`),
    })),
  };
});

export default function Pricing() {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  useBreadcrumbSchema([{ name: "Prices & Booking", path: "/pricing" }]);
  useSEO({
    title: "Prices & Booking | The Oxford Wellness Doctor",
    description:
      "Consultations and treatment fees at The Oxford Wellness Doctor, Belsyre Court, Oxford. A small number of treatments are shown as price on consultation.",
    canonical: "https://www.theoxfordwellnessdoctor.com/pricing",
  });

  const terms = searchable(query).trim().split(/\s+/);
  const results = groups
    .filter(({ category }) => !categoryFilter || category === categoryFilter)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => terms.every((term) => item.search.includes(term))),
    }))
    .filter(({ items }) => items.length);
  const count = results.reduce((sum, group) => sum + group.items.length, 0);
  const filtering = Boolean(query || categoryFilter);

  return (
    <div className="home-paper clinic-folio folio-fees">
      <div className="container-page">
        <header className="relative">
          <img
            src="/images/home/plate-peony-720.webp"
            alt=""
            width={720}
            height={548}
            className="folio-plate folio-sprig"
          />
          <h1 className="w-[68%] md:w-3/4">
            Prices <em>&amp; booking</em>
          </h1>
          <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-muted-foreground md:w-[70%] md:text-base">
            Compare consultation and treatment fees. Dr Inga will check whether treatment is right for you and confirm
            the cost before you decide.
          </p>
          <p className="mt-3 text-sm leading-6">
            Not sure what to book?{" "}
            <a href="tel:+447739309380" className={`js-call-cta inline-block ${textLink}`}>
              Call 07739 309380
            </a>
          </p>
        </header>

        <div role="search" aria-label="Clinic prices" className="mt-8 md:mt-14">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_minmax(16rem,38%)] sm:gap-10">
            <label className="relative min-w-0">
              <span className="sr-only">Search prices</span>
              <Search aria-hidden="true" size={19} strokeWidth={1.5} className="absolute top-4" />
              <input
                type="search"
                placeholder="Search prices"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-12 w-full rounded-none border-b border-primary/55 bg-transparent pl-8 pr-1 text-base placeholder:text-muted-foreground focus-visible:outline-primary"
              />
            </label>
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="h-12 w-full min-w-0 rounded-none border-b border-primary/55 bg-transparent text-base focus-visible:outline-primary"
            >
              <option value="">All categories</option>
              {groups.map(({ category, label }) => (
                <option key={category} value={category}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span role="status">
              {filtering &&
                (count
                  ? `${count} ${count === 1 ? "result" : "results"}`
                  : "No matching fees. Try a different search.")}
            </span>
            {filtering && (
              <button
                type="button"
                className={`min-h-11 shrink-0 ${textLink}`}
                onClick={() => {
                  setQuery("");
                  setCategoryFilter("");
                }}
              >
                Show all prices
              </button>
            )}
          </div>
        </div>

        {results.map(({ category, label, items }) => {
          const isConsultation = category === "consultations";
          const isOther = category === "other";
          const isIntimate = category === "womens";
          const hasBookingLink = isConsultation || isOther;
          return (
            <section
              key={category}
              id={category}
              className="mt-12 grid scroll-mt-28 items-start gap-4 lg:mt-20 lg:grid-cols-[28%_1fr] lg:gap-x-12"
            >
              <div className="lg:sticky lg:top-28">
                <h2 className="italic">{label}</h2>
                {!hasBookingLink && (
                  <Link
                    href={isIntimate ? "/book?consultation=intimate-health" : items[0].bookingUrl}
                    className={`js-book-cta mt-2 inline-flex min-h-11 items-center text-sm leading-6 lg:mt-5 ${textLink}`}
                  >
                    {isIntimate ? "Book an intimate health consultation" : "Book an aesthetic and skin consultation"}
                  </Link>
                )}
              </div>
              <ul className="divide-y divide-primary/15 border-y border-primary/25">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 py-5 text-[15px] leading-6 sm:gap-x-6 sm:text-base ${hasBookingLink ? "sm:grid-cols-[minmax(0,1fr)_auto_auto]" : ""}`}
                  >
                    <div>
                      {item.detailUrl && item.detailUrl !== "/pricing" ? (
                        <Link href={item.detailUrl} className="clinic-link">
                          {item.name}
                        </Link>
                      ) : (
                        item.name
                      )}
                      {"areaOrVolume" in item && item.areaOrVolume && (
                        <p className="text-sm text-muted-foreground">{item.areaOrVolume}</p>
                      )}
                      {hasBookingLink && item.description && (
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      )}
                    </div>
                    <span className="max-w-28 text-right font-medium tabular-nums sm:max-w-48">{item.id === "consult-general" ? "On request" : item.price}</span>
                    {hasBookingLink && (
                      <Link
                        href={item.bookingUrl}
                        aria-label={`${item.id === "consult-general" ? "Enquire about" : "Book"} ${item.name}`}
                        className={`js-book-cta col-span-2 -mb-2 inline-flex min-h-11 items-center gap-2 justify-self-start text-sm sm:col-span-1 sm:-my-2 ${textLink}`}
                      >
                        {item.id === "consult-general" ? "Enquire" : "Book"} <ArrowRight size={16} aria-hidden />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:mt-20">
          <Link href="/book" className="js-book-cta clinic-action">
            See all appointments <ArrowRight size={17} aria-hidden />
          </Link>
          <a href="tel:+447739309380" className={`js-call-cta text-sm ${textLink}`}>
            Call 07739 309380
          </a>
        </div>
      </div>
    </div>
  );
}
