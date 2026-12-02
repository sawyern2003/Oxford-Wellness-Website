import { catalogue, publicPrice, type CatalogueItem } from "@/data/catalogue";

/**
 * Post-assessment routes shown on the £99 landing page and homepage.
 * Prices come only from catalogue.ts (the /pricing source of truth).
 */

export type ConcernKey = "menopause" | "intimate" | "skin";

export interface RouteServiceLine {
  catalogueId: string;
  name: string;
  price: string;
  /** Duration when present in the catalogue name, otherwise null. */
  durationNote: string | null;
}

export interface AssessmentRoute {
  key: ConcernKey;
  name: string;
  chipLabel: string;
  whoFor: string;
  href: string;
  linkLabel: string;
  serviceIds: string[];
}

function byId(id: string): CatalogueItem | undefined {
  return catalogue.find((item) => item.id === id && item.active);
}

function durationFromName(name: string): string | null {
  const match = name.match(/\((\d+\s*min)\)/i);
  return match ? match[1].replace(/\s+/g, " ") : null;
}

export function serviceLine(catalogueId: string): RouteServiceLine | null {
  const item = byId(catalogueId);
  if (!item) return null;
  return {
    catalogueId: item.id,
    name: item.name,
    price: publicPrice(item),
    durationNote: durationFromName(item.name),
  };
}

export const ASSESSMENT_ROUTES: AssessmentRoute[] = [
  {
    key: "menopause",
    name: "Menopause and hormone care",
    chipLabel: "Menopause and hormones",
    whoFor: "For women who want a full look at perimenopause, menopause and related changes.",
    href: "/menopause-clinic-oxford",
    linkLabel: "Menopause and hormone care",
    serviceIds: ["consult-menopause", "consult-menopause-follow-up"],
  },
  {
    key: "intimate",
    name: "Intimate health",
    chipLabel: "Intimate health",
    whoFor: "For intimate comfort, dryness and related concerns, assessed before any treatment.",
    href: "/sexual-wellness-oxford",
    linkLabel: "Intimate health treatments",
    serviceIds: ["consult-intimate", "forma-v", "forma-v-course", "intimate-ha"],
  },
  {
    key: "skin",
    name: "Skin and ageing",
    chipLabel: "Skin and ageing",
    whoFor: "For skin quality, firmness and ageing concerns, starting with a skin consultation.",
    href: "/skin-clinic-oxford",
    linkLabel: "Skin and ageing treatments",
    serviceIds: ["consult-aesthetic", "morpheus-full-face", "forma-face", "profhilo"],
  },
];

export const ROUTES_FOOTNOTE =
  "Dr Inga will recommend the right route for you at your assessment. There is no obligation to book anything further.";

/** Catalogue ids that resolve to Price on consultation for the report. */
export function unpricedServiceIds(): string[] {
  return ASSESSMENT_ROUTES.flatMap((route) =>
    route.serviceIds.filter((id) => {
      const item = byId(id);
      return item && (!item.priceApproved || !item.provisionalAmount);
    }),
  );
}
