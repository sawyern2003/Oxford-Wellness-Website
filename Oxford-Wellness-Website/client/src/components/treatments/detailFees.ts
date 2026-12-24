import { activeCatalogue, itemsForPath, publicPrice, type CatalogueItem } from "@/data/catalogue";
import { consultations } from "@/lib/pricing";
import type { TreatmentLandingPageData } from "./TreatmentLandingPage";
import type { PricingItem, TreatmentPageData } from "./TreatmentPageTemplate";

function feeRow(item: CatalogueItem): PricingItem {
  return { name: item.name, price: publicPrice(item) };
}

export function detailFees(path: string, data: TreatmentLandingPageData | TreatmentPageData) {
  const entries = itemsForPath(path);
  const catalogue = activeCatalogue();
  const match = (row: PricingItem) => catalogue.find((item) => item.name === row.name);
  const resolve = (row: PricingItem) => {
    const item = match(row);
    return item ? feeRow(item) : row;
  };

  // A consultation page may also list other catalogue services (e.g. Forma V).
  // Do not append legacy variants of fees already covered by the path.
  const fees = entries.length ? entries.map(feeRow) : data.pricing.map(resolve);
  if (entries.length && "slug" in data) {
    for (const row of data.pricing) {
      const item = match(row);
      if (item && !entries.includes(item)) fees.push(feeRow(item));
    }
  }
  const consultation = "consultation" in data && data.consultation
    ? resolve(data.consultation)
    : undefined;

  // Quote one named appointment or area, never the lowest price across
  // supplements, patch tests and reviews. The page can nominate a specific fee.
  const primary = fees.filter((row) => !/as an addition|add[- ]?on|patch test|follow[- ]?up/i.test(row.name));
  const preferred = "priceValue" in data ? data.priceValue.replace(/^from\s+/i, "") : undefined;
  const example = primary.find((row) => row.price === preferred) ?? primary[0];
  // Only use the specific diary on its own page. Other pages may share
  // the same fee (via pricePaths) without sharing that appointment type.
  const appointment = consultations.find(item => item.detailUrl === path);
  const bookingUrl = appointment?.bookingUrl ?? entries[0]?.bookingUrl
    ?? (data.pricing[0] && match(data.pricing[0])?.bookingUrl);

  return { fees, consultation, example, bookingUrl };
}
