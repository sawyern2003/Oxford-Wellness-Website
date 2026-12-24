import menuWomensFigure from "@/assets/treatments/menu-womens-health-figure.jpg";
import menuWomensHealth from "@/assets/treatments/menu-womens-health.jpg";
import typeWomensHealth from "@/assets/treatments/type-womens-health.jpg";
import typeFillers from "@/assets/treatments/type-fillers.jpg";
import typeAntiWrinkle from "@/assets/treatments/type-anti-wrinkle.jpg";
import typeSkinBoosters from "@/assets/treatments/type-skin-boosters.jpg";
import typeRejuvenation from "@/assets/treatments/type-rejuvenation.jpg";
import typeWeightBody from "@/assets/treatments/type-weight-body.jpg";
import menuSkincarePortrait from "@/assets/treatments/menu-skincare-portrait.jpg";
import menuMorpheus8 from "@/assets/treatments/menu-morpheus8.jpg";
import menuSkinAesthetics from "@/assets/treatments/menu-skin-aesthetics.jpg";
import menuWeightScale from "@/assets/treatments/menu-weight-scale.jpg";
import menuWeightBody from "@/assets/treatments/menu-weight-body.jpg";
import journeyBotanical from "@/assets/journey-botanical.png";
import journeyDoorway from "@/assets/journey-doorway.png";
import journeyNotebook from "@/assets/journey-notebook.png";
import { firstVisits } from "./firstVisits";

export type CatalogCard = {
  name: string;
  href: string;
  description: string;
  image: string | null;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  fromPrice?: string | null;
};

export type CatalogRow = { id: string; title: string; cards: CatalogCard[] };

export type TreatmentCategory = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  heroWidth: number;
  heroHeight: number;
  rows: CatalogRow[];
};

const CARD_W = 600;
const CARD_H = 800;
const HERO_W = 1600;
const HERO_H = 900;

function card(
  name: string,
  href: string,
  description: string,
  image: string,
  imageAlt: string,
  fromPrice?: string | null,
): CatalogCard {
  return {
    name,
    href,
    description,
    image,
    imageAlt,
    imageWidth: CARD_W,
    imageHeight: CARD_H,
    fromPrice: fromPrice ?? null,
  };
}

const [assessment, skinConsultation, menopause, generalHealth] = firstVisits;

export const treatmentsHubIntro =
  "Doctor-led care for women's health, skin and body at Belsyre Court in Oxford. Browse by category, then book a consultation with Dr Inga Taganova, GP.";

/**
 * Category pages use watercolour art only. Images may repeat across pages,
 * but never twice on the same page (including the hero).
 */
export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    slug: "womens-health",
    name: "Women's health",
    title: "Women's Health | The Oxford Wellness Doctor",
    metaDescription:
      "Menopause, perimenopause and women's health consultations with Dr Inga Taganova, GP, at Belsyre Court in Oxford.",
    intro:
      "Doctor-led consultations for midlife change, perimenopause and menopause. Options are discussed in clinic and decided together after assessment.",
    heroImage: menuWomensFigure,
    heroAlt: "Watercolour of a female figure with autumn vine leaves",
    heroWidth: HERO_W,
    heroHeight: HERO_H,
    rows: [
      {
        id: "womens-health-consultations",
        title: "Consultations and care",
        cards: [
          card(
            assessment.name,
            assessment.href,
            "20 minutes to discuss a concern by video or in person.",
            menuWomensHealth,
            "Watercolour study for women's health",
            assessment.fee,
          ),
          card(
            menopause.name,
            menopause.href,
            "One consultation for symptoms of perimenopause or menopause.",
            typeWomensHealth,
            "Watercolour of an olive branch and blossom",
            menopause.fee,
          ),
          card(
            generalHealth.name,
            generalHealth.href,
            "Contact the clinic to discuss a general health concern and arrange a visit.",
            typeFillers,
            "Watercolour of a dusty-rose peony",
          ),
          card(
            "Vitamin B12",
            "/treatments/vitamin-b12-injection-oxford",
            "Intramuscular B12 in clinic after a short review.",
            typeAntiWrinkle,
            "Watercolour of a blue flax flower and fern",
            "From £45",
          ),
          card(
            "Medical form completion",
            "/treatments/medical-form-completion-oxford",
            "GP completion and signature of medical forms.",
            typeSkinBoosters,
            "Watercolour of a pale blue hydrangea",
            "From £75",
          ),
        ],
      },
    ],
  },
  {
    slug: "intimate-health",
    name: "Intimate health",
    title: "Intimate Health | The Oxford Wellness Doctor",
    metaDescription:
      "Confidential intimate health care in Oxford, including consultation, Forma V and Neauvia N Rose with Dr Inga Taganova, GP.",
    intro:
      "Private care for dryness, discomfort and changes in intimate wellbeing. Suitability for any procedure is decided after assessment.",
    heroImage: typeFillers,
    heroAlt: "Watercolour of a dusty-rose peony and olive leaves",
    heroWidth: HERO_W,
    heroHeight: HERO_H,
    rows: [
      {
        id: "intimate-health-care",
        title: "Consultations and treatments",
        cards: [
          card(
            "Intimate health consultation",
            "/sexual-wellness-oxford",
            "A confidential conversation about comfort and next steps.",
            typeRejuvenation,
            "Watercolour of olive leaves and a blush flower",
            "From £150",
          ),
          card(
            "Forma V",
            "/treatments/votiva-forma-v-oxford",
            "Radiofrequency support for intimate comfort after assessment.",
            typeSkinBoosters,
            "Watercolour of a pale blue hydrangea",
            "From £450",
          ),
          card(
            "Neauvia N Rose",
            "/treatments/neauvia-n-rose-intimate-rejuvenation-oxford",
            "Intimate hyaluronic acid treatment, confirmed at consultation.",
            typeWomensHealth,
            "Watercolour of an olive branch and blossom",
          ),
        ],
      },
    ],
  },
  {
    slug: "longevity",
    name: "Longevity",
    title: "Longevity | The Oxford Wellness Doctor",
    metaDescription:
      "Longevity consultation with Dr Inga Taganova, GP, in Oxford.",
    intro:
      "A longer view of midlife health: energy, recovery, skin quality and how systems interact over time.",
    heroImage: typeWeightBody,
    heroAlt: "Watercolour of an olive branch",
    heroWidth: HERO_W,
    heroHeight: HERO_H,
    rows: [
      {
        id: "longevity-care",
        title: "Consultations",
        cards: [
          card(
            "Longevity consultation",
            "/longevity-medicine-oxford",
            "A structured review of midlife health and prevention priorities.",
            typeAntiWrinkle,
            "Watercolour of a blue flax flower and fern",
          ),
        ],
      },
    ],
  },
  {
    slug: "skin",
    name: "Skin",
    title: "Skin Treatments | The Oxford Wellness Doctor",
    metaDescription:
      "Injectables, skin boosters and skin rejuvenation with Dr Inga Taganova, GP, at the Oxford skin clinic.",
    intro:
      "Doctor-led facial treatments for lines, volume, texture, firmness and pigment. Every plan starts with a consultation.",
    heroImage: menuSkincarePortrait,
    heroAlt: "Watercolour portrait with eyes closed",
    heroWidth: HERO_W,
    heroHeight: HERO_H,
    rows: [
      {
        id: "skin-consultation",
        title: "Consultations",
        cards: [
          card(
            skinConsultation.name,
            skinConsultation.href,
            "45 minutes to discuss your skin and whether treatment is right for you.",
            menuSkincarePortrait,
            "Watercolour portrait with eyes closed",
            skinConsultation.fee,
          ),
        ],
      },
      {
        id: "injectables",
        title: "Injectables",
        cards: [
          card(
            "Lines and wrinkles treatment",
            "/treatments/anti-wrinkle-injections-oxford",
            "Softening forehead lines, frown lines and crow's feet.",
            typeAntiWrinkle,
            "Watercolour of a blue flax flower and fern",
            "From £230",
          ),
          card(
            "Dermal fillers",
            "/treatments/dermal-fillers-oxford",
            "Hyaluronic acid to restore volume in selected areas.",
            typeFillers,
            "Watercolour of a dusty-rose peony",
            "From £250",
          ),
          card(
            "Lip fillers",
            "/treatments/lip-fillers-oxford",
            "Subtle definition or volume in the lips after assessment.",
            typeSkinBoosters,
            "Watercolour of a pale blue hydrangea",
            "From £320",
          ),
          card(
            "Filler dissolving",
            "/treatments/filler-dissolving-oxford",
            "Careful adjustment when previous filler needs revision.",
            menuSkinAesthetics,
            "Watercolour skin aesthetics study",
            "From £275",
          ),
          card(
            "Jaw and grinding treatment",
            "/treatments/jaw-slimming-teeth-grinding-oxford",
            "Treatment of the jaw muscles for tension or grinding.",
            typeWomensHealth,
            "Watercolour of an olive branch and blossom",
            "From £295",
          ),
          card(
            "Excessive sweating",
            "/treatments/excessive-sweating-treatment-oxford",
            "Underarm treatment where it is clinically suitable.",
            journeyNotebook,
            "Watercolour notebook study",
            "From £450",
          ),
        ],
      },
      {
        id: "skin-boosters",
        title: "Skin boosters",
        cards: [
          card(
            "Profhilo",
            "/treatments/profhilo-oxford",
            "Injectable hyaluronic acid for firmness and glow.",
            typeRejuvenation,
            "Watercolour of olive leaves and a blush flower",
            "From £350",
          ),
          card(
            "Skin boosters",
            "/treatments/skin-boosters-oxford",
            "Injectable support for hydration and skin quality.",
            menuWomensHealth,
            "Watercolour study for women's health",
            "From £250",
          ),
        ],
      },
      {
        id: "skin-rejuvenation",
        title: "Skin rejuvenation",
        cards: [
          card(
            "Morpheus8",
            "/treatments/morpheus8-oxford",
            "Radiofrequency microneedling for texture and firmness.",
            menuMorpheus8,
            "Watercolour Morpheus8 study",
            "From £450",
          ),
          card(
            "Forma",
            "/treatments/forma-facelift-oxford",
            "Radiofrequency firming for facial skin.",
            menuWeightScale,
            "Watercolour of a brass balance scale",
            "From £195",
          ),
          card(
            "Lumecca IPL",
            "/treatments/lumecca-ipl-oxford",
            "Intense pulsed light for pigment and redness.",
            menuWomensFigure,
            "Watercolour of a female figure with vine leaves",
            "Small area £175",
          ),
          card(
            "Chemical peels",
            "/treatments/chemical-peels-oxford",
            "Medical-grade peels for tone and fine texture.",
            menuWeightBody,
            "Watercolour body care study",
            "From £125",
          ),
          card(
            "Menopause and skin",
            "/menopause-skin",
            "How midlife change shows in the skin, and what may help.",
            journeyBotanical,
            "Watercolour botanical study",
          ),
          card(
            "Skin clinic",
            "/skin-clinic-oxford",
            "A broader doctor-led skin consultation in Oxford.",
            journeyDoorway,
            "Watercolour doorway study",
          ),
        ],
      },
    ],
  },
  {
    slug: "body",
    name: "Body",
    title: "Body Treatments | The Oxford Wellness Doctor",
    metaDescription:
      "Forma Plus and InMode Body FX treatments for skin firming and texture with Dr Inga Taganova, GP, in Oxford.",
    intro:
      "Non-surgical body treatments for skin firming and surface texture, planned after consultation.",
    heroImage: menuWeightScale,
    heroAlt: "Watercolour of a brass balance scale with fruit",
    heroWidth: HERO_W,
    heroHeight: HERO_H,
    rows: [
      {
        id: "body-treatments",
        title: "Body treatments",
        cards: [
          card(
            "Forma Plus",
            "/treatments/forma-plus-body-contouring-oxford",
            "Radiofrequency firming for areas such as the abdomen and arms.",
            typeWeightBody,
            "Watercolour of an olive branch",
            "From £250",
          ),
          card(
            "InMode Body FX",
            "/treatments/inmode-fx-skin-tightening-oxford",
            "Body treatment for firmness and the look of cellulite.",
            menuWeightBody,
            "Watercolour body care study",
            "From £195",
          ),
        ],
      },
    ],
  },
];

export function getTreatmentCategory(slug: string): TreatmentCategory | undefined {
  return TREATMENT_CATEGORIES.find((c) => c.slug === slug);
}

export type MegaMenuItem = { name: string; href: string };
export type MegaMenuGroup = { title: string; href: string; items: MegaMenuItem[] };

export const treatmentMegaMenu: MegaMenuGroup[] = TREATMENT_CATEGORIES.map((category) => ({
  title: category.name,
  href: `/treatments/${category.slug}`,
  items: category.rows.flatMap((row) =>
    row.cards.map((cardItem) => ({ name: cardItem.name, href: cardItem.href })),
  ),
}));

export const TREATMENT_CATEGORY_PATHS = TREATMENT_CATEGORIES.map(
  (c) => `/treatments/${c.slug}`,
);

export const treatmentHubCards: CatalogCard[] = TREATMENT_CATEGORIES.map((category) => ({
  name: category.name,
  href: `/treatments/${category.slug}`,
  description: category.intro.split(".")[0] + ".",
  image: category.heroImage,
  imageAlt: category.heroAlt,
  imageWidth: CARD_W,
  imageHeight: CARD_H,
}));

export function allTreatmentCatalogCards(): CatalogCard[] {
  return TREATMENT_CATEGORIES.flatMap((category) => category.rows.flatMap((row) => row.cards));
}

export function findCatalogCardByHref(href: string): CatalogCard | undefined {
  const path = href.replace(/\/$/, "") || "/";
  return allTreatmentCatalogCards().find((card) => card.href === path);
}

export function findCategoryForHref(href: string): TreatmentCategory | undefined {
  const path = href.replace(/\/$/, "") || "/";
  return TREATMENT_CATEGORIES.find((category) =>
    category.rows.some((row) => row.cards.some((card) => card.href === path)),
  );
}
