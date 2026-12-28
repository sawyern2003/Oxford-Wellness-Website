import type { careGuide } from "./careGuide";
import { itemsInCategory } from "./catalogue";

// Keep the assessment in its usual area, but not in the consultation shortlist.
const bookingLinks = new Map(
  itemsInCategory("consultations")
    .filter(item => item.id !== "consult-assessment")
    .map(item => [item.detailUrl, item.bookingUrl]),
);

export function consultationEntries(groups: typeof careGuide) {
  return groups.flatMap(group => group.entries.flatMap(entry => {
    const href = bookingLinks.get(entry.href);
    return href ? [{ ...entry, href }] : [];
  }));
}
