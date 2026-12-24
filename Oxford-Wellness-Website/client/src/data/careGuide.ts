import { itemsForPath, publicPrice } from "./catalogue";
import { concernsForPath } from "./treatmentConcerns";
import { TREATMENT_CATEGORIES } from "./treatmentCategories";

const topics: Record<string, { name: string; concerns: string; plate: string; height: number }> = {
  "womens-health": {
    name: "Women’s health & menopause",
    concerns: "Hot flushes, changes to your cycle, sleep or energy",
    plate: "olive-blossom", height: 649,
  },
  skin: {
    name: "Skin & medical aesthetics",
    concerns: "Lines, loss of volume, pigmentation or acne scars",
    plate: "peony", height: 548,
  },
  "intimate-health": {
    name: "Intimate health",
    concerns: "Dryness, discomfort, bladder leaks or recovery after birth",
    plate: "rose", height: 512,
  },
  body: {
    name: "Body treatments",
    concerns: "Changes in skin firmness or the appearance of cellulite",
    plate: "olive-blossom", height: 649,
  },
  longevity: {
    name: "Long-term health",
    concerns: "Health priorities and prevention in midlife",
    plate: "hydrangea", height: 540,
  },
};

// Quote a specific fee in context, not the cheapest line (often a patch test,
// follow-up or add-on). The catalogue orders standard items before extras.
function exampleFee(path: string) {
  const items = itemsForPath(path);
  const item = items[0];
  if (!item) return undefined;
  if (items.length === 1 || item.category === "consultations") return publicPrice(item);
  const unit: Record<string, string> = {
    "toxin-1": "One area", "filler-05": "0.5 ml", "morpheus-eyes": "Eyes or mouth",
    "lumecca-hands": "Hands", "peel-obagi": "Obagi Blue Peel", "ha-booster": "HA booster",
    profhilo: "Single session", "forma-v": "Single session", "forma-face": "Single session",
    "forma-plus": "Single session", "inmode-fx": "Single session",
  };
  return unit[item.id] ? `${unit[item.id]} · ${publicPrice(item)}` : "View fees";
}

function normalise(text: string) {
  return text.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export const careGuide = TREATMENT_CATEGORIES.map(category => {
  const topic = topics[category.slug];
  const cards = category.rows.flatMap(row => row.cards);
  return {
    ...category,
    ...topic,
    art: `/images/home/plate-${topic.plate}-720.webp`,
    entries: cards.map(card => {
      const concerns = concernsForPath(card.href).map(concern => concern.name);
      const treatments = itemsForPath(card.href).map(item => item.name);
      const text = [card.name, card.description, ...concerns, ...treatments].join(" ");
      return {
        href: card.href, name: card.name, description: card.description,
        fee: exampleFee(card.href),
        search: normalise(text),
      };
    }),
  };
});

export function filterCare(query: string, slug?: string) {
  const words = normalise(query).split(" ");
  return careGuide
    .filter(group => !slug || slug === group.slug)
    .map(group => {
      const groupName = normalise(group.name + " " + group.slug);
      const entries = group.entries.filter(item =>
        words.every(word => item.search.includes(word) || groupName.includes(word)),
      );
      return { ...group, entries };
    })
    .filter(group => group.entries.length > 0);
}
