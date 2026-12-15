/**
 * Single fee schedule for the clinic website.
 *
 * Approved amounts are shown only when priceApproved is true.
 * "Price on consultation" is reserved for services with no approved figure.
 * Prescription-only medicines are not named here.
 */

export type CatalogueCategory =
  | "consultations"
  | "anti-wrinkle"
  | "fillers"
  | "skin"
  | "body"
  | "womens"
  | "other";

export type ConsultationKey =
  | "aesthetic-skin"
  | "menopause"
  | "intimate"
  | "longevity"
  | "postpartum"
  | "womens-health"
  | "follow-up"
  | "plan";

export type CatalogueBooking =
  | ConsultationKey
  | { treatment: string };

export interface CatalogueItem {
  id: string;
  name: string;
  category: CatalogueCategory;
  description: string;
  provisionalAmount: string | null;
  qualifier: string | null;
  duration: string | null;
  areaOrVolume: string | null;
  bookingUrl: string;
  detailUrl: string | null;
  active: boolean;
  consultationRequired: boolean;
  priceApproved: boolean;
  featured: boolean;
  /** Other pages that should list this fee. The Prices page link stays detailUrl. */
  pricePaths?: string[];
}

export const CATEGORY_LABELS: Record<CatalogueCategory, string> = {
  consultations: "Consultations",
  "anti-wrinkle": "Anti-wrinkle treatments",
  fillers: "Dermal fillers and skin boosters",
  skin: "Advanced skin treatments",
  body: "Body treatments",
  womens: "Women's and intimate health",
  other: "Other appointments",
};

export const CATEGORY_ORDER: CatalogueCategory[] = [
  "consultations",
  "anti-wrinkle",
  "fillers",
  "skin",
  "body",
  "womens",
  "other",
];

const book = (consultation: ConsultationKey) => `/book?consultation=${consultation}`;
const bookTreatment = (slug: string) => `/book?treatment=${slug}`;

function bookingHref(booking: CatalogueBooking): string {
  return typeof booking === "string" ? book(booking) : bookTreatment(booking.treatment);
}

/** Category-level Book on /pricing. Women's health opens the full list, not menopause-only. */
export const CATEGORY_BOOKING_HREF: Partial<Record<CatalogueCategory, string>> = {
  womens: book("womens-health"),
  "anti-wrinkle": bookTreatment("anti-wrinkle-injections-oxford"),
  fillers: book("aesthetic-skin"),
  skin: book("aesthetic-skin"),
  body: book("aesthetic-skin"),
  consultations: book("aesthetic-skin"),
  other: book("follow-up"),
};

function fee(entry: {
  id: string;
  name: string;
  category: CatalogueCategory;
  amount: string | null;
  booking: CatalogueBooking;
  detailUrl: string | null;
  description?: string;
  consultationRequired?: boolean;
  featured?: boolean;
  pricePaths?: string[];
}): CatalogueItem {
  return {
    id: entry.id,
    name: entry.name,
    category: entry.category,
    description: entry.description ?? "",
    provisionalAmount: entry.amount,
    qualifier: null,
    duration: null,
    areaOrVolume: null,
    bookingUrl: bookingHref(entry.booking),
    detailUrl: entry.detailUrl,
    active: true,
    consultationRequired: entry.consultationRequired ?? entry.category !== "consultations",
    priceApproved: entry.amount !== null,
    featured: entry.featured ?? false,
    pricePaths: entry.pricePaths,
  };
}

export const catalogue: CatalogueItem[] = [
  fee({
    id: "consult-aesthetic",
    name: "Aesthetic & Skin Consultation (45 min)",
    category: "consultations",
    description: "Assessment before aesthetic or skin treatment.",
    amount: "£75",
    booking: "aesthetic-skin",
    detailUrl: "/pricing",
    consultationRequired: false,
    featured: true,
  }),
  fee({
    id: "consult-menopause",
    name: "Menopause & Women's Health Consultation, Initial (60 min)",
    category: "consultations",
    description: "Consultation for menopause, perimenopause and related women's health concerns.",
    amount: "£275",
    booking: "menopause",
    detailUrl: "/menopause-clinic-oxford",
    consultationRequired: false,
    featured: true,
    pricePaths: ["/perimenopause-oxford"],
  }),
  fee({
    id: "consult-menopause-follow-up",
    name: "Menopause & Women's Health, Follow-up (30 min)",
    category: "consultations",
    description: "Review of an existing menopause or women's health plan.",
    amount: "£150",
    booking: "menopause",
    detailUrl: "/menopause-clinic-oxford",
    consultationRequired: false,
    pricePaths: ["/perimenopause-oxford"],
  }),
  fee({
    id: "consult-intimate",
    name: "Intimate Health Consultation (30 min)",
    category: "consultations",
    description: "Assessment of intimate health concerns before any treatment is considered.",
    amount: "£150",
    booking: "intimate",
    detailUrl: "/sexual-wellness-oxford",
    consultationRequired: false,
  }),
  fee({
    id: "consult-longevity",
    name: "Longevity Consultation (60 min)",
    category: "consultations",
    description: "Consultation for longevity and midlife health planning.",
    amount: "£295",
    booking: "longevity",
    detailUrl: "/longevity-medicine-oxford",
    consultationRequired: false,
  }),
  fee({
    id: "consult-postpartum",
    name: "Post-Birth Recovery Consultation",
    category: "consultations",
    description: "Consultation after childbirth for recovery and related concerns.",
    amount: "£195",
    booking: "postpartum",
    detailUrl: "/postpartum-recovery-oxford",
    consultationRequired: false,
  }),
  fee({
    id: "consult-follow-up",
    name: "Medical Follow-up (general)",
    category: "consultations",
    description: "Review of an existing plan or treatment.",
    amount: "£95",
    booking: "follow-up",
    detailUrl: "/pricing",
    consultationRequired: false,
  }),
  fee({
    id: "toxin-1",
    name: "One area",
    category: "anti-wrinkle",
    description: "For example, forehead lines.",
    amount: "£230",
    booking: { treatment: "anti-wrinkle-injections-oxford" },
    detailUrl: "/treatments/anti-wrinkle-injections-oxford",
    featured: true,
  }),
  fee({
    id: "toxin-2",
    name: "Two areas",
    category: "anti-wrinkle",
    description: "For example, forehead and frown lines.",
    amount: "£295",
    booking: { treatment: "anti-wrinkle-injections-oxford" },
    detailUrl: "/treatments/anti-wrinkle-injections-oxford",
  }),
  fee({
    id: "toxin-3",
    name: "Three areas",
    category: "anti-wrinkle",
    description: "For example, forehead, frown and crow's feet.",
    amount: "£350",
    booking: { treatment: "anti-wrinkle-injections-oxford" },
    detailUrl: "/treatments/anti-wrinkle-injections-oxford",
  }),
  fee({
    id: "toxin-chin",
    name: "Dimpled chin, standalone",
    category: "anti-wrinkle",
    amount: "£150",
    booking: { treatment: "anti-wrinkle-injections-oxford" },
    detailUrl: "/treatments/anti-wrinkle-injections-oxford",
  }),
  fee({
    id: "toxin-bunny",
    name: "Bunny lines, as an addition",
    category: "anti-wrinkle",
    amount: "£50",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/anti-wrinkle-injections-oxford",
  }),
  fee({
    id: "toxin-chin-addon",
    name: "Dimpled chin, as an addition",
    category: "anti-wrinkle",
    amount: "£50",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/anti-wrinkle-injections-oxford",
  }),
  fee({
    id: "toxin-mouth-addon",
    name: "Downturned mouth, as an addition",
    category: "anti-wrinkle",
    amount: "£50",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/anti-wrinkle-injections-oxford",
  }),
  fee({
    id: "masseter",
    name: "Masseter / jaw treatment",
    category: "anti-wrinkle",
    amount: "£295",
    booking: { treatment: "jaw-slimming-teeth-grinding-oxford" },
    detailUrl: "/treatments/jaw-slimming-teeth-grinding-oxford",
  }),
  fee({
    id: "hyperhidrosis",
    name: "Excessive sweating treatment",
    category: "anti-wrinkle",
    amount: "£450",
    booking: { treatment: "excessive-sweating-treatment-oxford" },
    detailUrl: "/treatments/excessive-sweating-treatment-oxford",
  }),
  fee({
    id: "filler-05",
    name: "Dermal filler, 0.5ml",
    category: "fillers",
    amount: "£250",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/dermal-fillers-oxford",
  }),
  fee({
    id: "filler-1ml",
    name: "Dermal filler, 1ml",
    category: "fillers",
    amount: "£320",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/dermal-fillers-oxford",
    featured: true,
  }),
  fee({
    id: "filler-2ml",
    name: "Dermal filler, 2ml",
    category: "fillers",
    amount: "£590",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/dermal-fillers-oxford",
  }),
  // £320 keeps the existing 0.7ml volume. Confirm this figure against the product used in clinic.
  fee({
    id: "lip-07",
    name: "Lip filler, 0.7ml",
    category: "fillers",
    amount: "£320",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/lip-fillers-oxford",
  }),
  fee({
    id: "filler-dissolving",
    name: "Filler dissolving",
    category: "fillers",
    amount: "£275",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/filler-dissolving-oxford",
  }),
  fee({
    id: "ha-booster",
    name: "Hyaluronic acid skin booster",
    category: "fillers",
    amount: "£250",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/skin-boosters-oxford",
  }),
  fee({
    id: "polynucleotides",
    name: "Polynucleotides, single session",
    category: "fillers",
    amount: "£350",
    booking: { treatment: "skin-boosters-oxford" },
    detailUrl: "/treatments/skin-boosters-oxford",
  }),
  fee({
    id: "polynucleotides-course",
    name: "Polynucleotides, course of 3",
    category: "fillers",
    amount: "£900",
    booking: { treatment: "skin-boosters-oxford" },
    detailUrl: "/treatments/skin-boosters-oxford",
  }),
  fee({
    id: "profhilo",
    name: "Profhilo, single session",
    category: "fillers",
    amount: "£350",
    booking: { treatment: "profhilo-oxford" },
    detailUrl: "/treatments/profhilo-oxford",
  }),
  fee({
    id: "profhilo-course",
    name: "Profhilo, course of 2",
    category: "fillers",
    amount: "£650",
    booking: { treatment: "profhilo-oxford" },
    detailUrl: "/treatments/profhilo-oxford",
  }),
  fee({
    id: "morpheus-eyes",
    name: "Morpheus8, eyes or around mouth",
    category: "skin",
    amount: "£450",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/morpheus8-oxford",
  }),
  fee({
    id: "morpheus-full-face",
    name: "Morpheus8, full face",
    category: "skin",
    amount: "£600",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/morpheus8-oxford",
    featured: true,
  }),
  fee({
    id: "morpheus-face-neck",
    name: "Morpheus8, face and neck",
    category: "skin",
    amount: "£750",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/morpheus8-oxford",
  }),
  fee({
    id: "morpheus-face",
    name: "Morpheus8, face, neck and décolletage",
    category: "skin",
    amount: "£900",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/morpheus8-oxford",
  }),
  fee({
    id: "morpheus-tummy",
    name: "Morpheus8, tummy",
    category: "skin",
    amount: "£800",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/morpheus8-oxford",
  }),
  fee({
    id: "morpheus-large",
    name: "Morpheus8, stretch marks or large area",
    category: "skin",
    amount: "£900",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/morpheus8-oxford",
  }),
  fee({
    id: "morpheus-addon",
    name: "Morpheus8 resurfacing, as an addition",
    category: "skin",
    amount: null,
    booking: "aesthetic-skin",
    detailUrl: "/treatments/morpheus8-oxford",
  }),
  fee({
    id: "lumecca-hands",
    name: "Lumecca IPL, hands",
    category: "skin",
    amount: "£150",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/lumecca-ipl-oxford",
  }),
  fee({
    id: "lumecca-small",
    name: "Lumecca IPL, small area",
    category: "skin",
    amount: "£175",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/lumecca-ipl-oxford",
  }),
  fee({
    id: "lumecca-medium",
    name: "Lumecca IPL, medium area",
    category: "skin",
    amount: "£225",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/lumecca-ipl-oxford",
  }),
  fee({
    id: "lumecca-face",
    name: "Lumecca IPL, full face",
    category: "skin",
    amount: "£275",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/lumecca-ipl-oxford",
  }),
  fee({
    id: "lumecca-face-neck",
    name: "Lumecca IPL, face and neck",
    category: "skin",
    amount: "£325",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/lumecca-ipl-oxford",
  }),
  fee({
    id: "ipl-patch",
    name: "IPL patch test",
    category: "skin",
    amount: "£25",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/lumecca-ipl-oxford",
  }),
  fee({
    id: "forma-face",
    name: "Forma, face, single session",
    category: "skin",
    amount: "£195",
    booking: { treatment: "forma-facelift-oxford" },
    detailUrl: "/treatments/forma-facelift-oxford",
  }),
  fee({
    id: "forma-face-course",
    name: "Forma, face, course of 6",
    category: "skin",
    amount: "£995",
    booking: { treatment: "forma-facelift-oxford" },
    detailUrl: "/treatments/forma-facelift-oxford",
  }),
  fee({
    id: "peel-obagi",
    name: "Obagi Blue Peel Radiance",
    category: "skin",
    amount: "£125",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/chemical-peels-oxford",
  }),
  fee({
    id: "peel-perfect",
    name: "Perfect Peel",
    category: "skin",
    amount: "£375",
    booking: "aesthetic-skin",
    detailUrl: "/treatments/chemical-peels-oxford",
  }),
  // Weight-loss consultation fee hidden pending CQC registration — restore when ready.
  fee({
    id: "forma-plus",
    name: "Forma Plus, single session",
    category: "body",
    amount: "£250",
    booking: { treatment: "forma-plus-body-contouring-oxford" },
    detailUrl: "/treatments/forma-plus-body-contouring-oxford",
  }),
  fee({
    id: "forma-plus-course",
    name: "Forma Plus, course of 6",
    category: "body",
    amount: "£1,250",
    booking: { treatment: "forma-plus-body-contouring-oxford" },
    detailUrl: "/treatments/forma-plus-body-contouring-oxford",
  }),
  fee({
    id: "inmode-fx",
    name: "InMode FX, single session",
    category: "body",
    amount: "£195",
    booking: { treatment: "inmode-fx-skin-tightening-oxford" },
    detailUrl: "/treatments/inmode-fx-skin-tightening-oxford",
  }),
  fee({
    id: "inmode-fx-course",
    name: "InMode FX, course of 6",
    category: "body",
    amount: "£995",
    booking: { treatment: "inmode-fx-skin-tightening-oxford" },
    detailUrl: "/treatments/inmode-fx-skin-tightening-oxford",
  }),
  fee({
    id: "forma-v",
    name: "Forma V, single session",
    category: "womens",
    description: "Intimate treatment. Suitability is decided in consultation.",
    amount: "£450",
    booking: { treatment: "votiva-forma-v-oxford" },
    detailUrl: "/treatments/votiva-forma-v-oxford",
  }),
  fee({
    id: "forma-v-course",
    name: "Forma V, course of 3",
    category: "womens",
    description: "Intimate treatment. Suitability is decided in consultation.",
    amount: "£1,200",
    booking: { treatment: "votiva-forma-v-oxford" },
    detailUrl: "/treatments/votiva-forma-v-oxford",
  }),
  fee({
    id: "intimate-ha",
    name: "Intimate hyaluronic acid treatment",
    category: "womens",
    description: "Suitability is decided in consultation.",
    amount: null,
    booking: "intimate",
    detailUrl: "/treatments/neauvia-n-rose-intimate-rejuvenation-oxford",
  }),
  fee({
    id: "b12",
    name: "Vitamin B12 injection",
    category: "other",
    amount: "£45",
    booking: { treatment: "vitamin-b12-injection-oxford" },
    detailUrl: "/treatments/vitamin-b12-injection-oxford",
    pricePaths: ["/longevity-medicine-oxford"],
  }),
  fee({
    id: "medical-form",
    name: "Medical form completion (simple)",
    category: "other",
    description: "Quoted separately if an examination is needed.",
    amount: "£75",
    booking: { treatment: "medical-form-completion-oxford" },
    detailUrl: "/treatments/medical-form-completion-oxford",
    consultationRequired: false,
  }),
];

export function publicPrice(item: CatalogueItem): string {
  if (!item.priceApproved || !item.provisionalAmount) return "Price on consultation";
  return item.qualifier ? `${item.provisionalAmount} ${item.qualifier}` : item.provisionalAmount;
}

export function activeCatalogue(): CatalogueItem[] {
  return catalogue.filter((item) => item.active);
}

export function itemsInCategory(category: CatalogueCategory): CatalogueItem[] {
  return activeCatalogue().filter((item) => item.category === category);
}

export function itemsForPath(path: string): CatalogueItem[] {
  return activeCatalogue().filter(
    (item) => item.detailUrl === path || item.pricePaths?.includes(path),
  );
}

export function featuredTreatments(): CatalogueItem[] {
  const seen = new Set<string>();
  return activeCatalogue().filter((item) => {
    if (!item.featured || !item.detailUrl || seen.has(item.detailUrl)) return false;
    seen.add(item.detailUrl);
    return true;
  });
}
