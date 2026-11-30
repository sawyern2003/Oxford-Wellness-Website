import menuWomensFigure from "@/assets/treatments/menu-womens-health-figure.jpg";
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
import skinMorpheus8 from "@/assets/treatments/skin-morpheus8.jpg";
import lifestyleCalmBlue from "@/assets/lifestyle-calm-blue.png";
import lifestyleEasePortrait from "@/assets/lifestyle-ease-portrait.png";
import lifestyleReadingNook from "@/assets/lifestyle-reading-nook.png";
import lifestyleWindowChair from "@/assets/lifestyle-window-chair.jpg";
import lifestyleWindowEarring from "@/assets/lifestyle-window-earring.jpg";
import lifestylePortraitWarm from "@/assets/lifestyle-portrait-warm.png";
import lifestyleKitchenMorning from "@/assets/lifestyle-kitchen-morning.png";
import lifestyleCafe from "@/assets/lifestyle-cafe.jpg";
import blogMenopauseSkin from "@/assets/blog/menopause-skin-changes-oestrogen.png";
import blogAntiWrinkle from "@/assets/blog/anti-wrinkle-first-time-guide.png";
import blogLipFiller from "@/assets/blog/lip-filler-natural-results.png";
import blogProfhilo from "@/assets/blog/profhilo-vs-dermal-fillers.png";
import blogMorpheus8 from "@/assets/blog/morpheus8-treatment-device.png";
import blogOver50 from "@/assets/blog/aesthetic-treatments-over-50.png";
import womensWellness from "@/assets/womens-wellness-menopause-clinic-oxford.webp";
import medicalAesthetics from "@/assets/medical-aesthetics-treatments-oxford.webp";
import regenerativeMedicine from "@/assets/regenerative-medicine-profhilo-skin-booster-oxford.webp";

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

export const treatmentsHubIntro =
  "Doctor-led care for women's health, skin and body at Belsyre Court in Oxford. Browse by category, then book a consultation with Dr Inga Taganova, GP.";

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
          {
            name: "Menopause consultation",
            href: "/menopause-clinic-oxford",
            description: "Assessment of midlife symptoms and a clear plan for next steps.",
            image: typeWomensHealth,
            imageAlt: "Watercolour of an olive branch and blossom",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £275",
          },
          {
            name: "Perimenopause",
            href: "/perimenopause-oxford",
            description: "Support for irregular cycles, fatigue and early midlife change.",
            image: womensWellness,
            imageAlt: "Soft clinic setting for women's health care",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
          },
          {
            name: "Women's health consultation",
            href: "/womens-health-oxford",
            description: "A broader review of hormones, energy and wellbeing.",
            image: lifestyleEasePortrait,
            imageAlt: "Calm portrait in soft natural light",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £275",
          },
          {
            name: "Vitamin B12",
            href: "/treatments/vitamin-b12-injection-oxford",
            description: "Intramuscular B12 in clinic after a short review.",
            image: lifestyleKitchenMorning,
            imageAlt: "Quiet morning light in a kitchen",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £45",
          },
          {
            name: "Medical form completion",
            href: "/treatments/medical-form-completion-oxford",
            description: "GP completion and signature of medical forms.",
            image: lifestyleReadingNook,
            imageAlt: "Reading nook with soft daylight",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £75",
          },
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
          {
            name: "Intimate health consultation",
            href: "/sexual-wellness-oxford",
            description: "A confidential conversation about comfort and next steps.",
            image: lifestyleWindowChair,
            imageAlt: "Quiet corner by a window",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £150",
          },
          {
            name: "Forma V",
            href: "/treatments/votiva-forma-v-oxford",
            description: "Radiofrequency support for intimate comfort after assessment.",
            image: lifestyleCalmBlue,
            imageAlt: "Soft blue calm interior",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £450",
          },
          {
            name: "Neauvia N Rose",
            href: "/treatments/neauvia-n-rose-intimate-rejuvenation-oxford",
            description: "Intimate hyaluronic acid treatment, confirmed at consultation.",
            image: lifestyleWindowEarring,
            imageAlt: "Soft light by a window",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: null,
          },
        ],
      },
    ],
  },
  {
    slug: "longevity",
    name: "Longevity",
    title: "Longevity | The Oxford Wellness Doctor",
    metaDescription:
      "Longevity consultation, personalised treatment plans and postpartum recovery with Dr Inga Taganova, GP, in Oxford.",
    intro:
      "A longer view of midlife health: energy, recovery, skin quality and how systems interact over time.",
    heroImage: typeRejuvenation,
    heroAlt: "Watercolour of olive leaves and a blush flower",
    heroWidth: HERO_W,
    heroHeight: HERO_H,
    rows: [
      {
        id: "longevity-care",
        title: "Consultations and plans",
        cards: [
          {
            name: "Longevity consultation",
            href: "/longevity-medicine-oxford",
            description: "A structured review of midlife health and prevention priorities.",
            image: lifestylePortraitWarm,
            imageAlt: "Warm portrait in soft light",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
          },
          {
            name: "Personalised treatment plans",
            href: "/personalised-treatment-plans",
            description: "A coordinated plan after consultation across related concerns.",
            image: lifestyleCafe,
            imageAlt: "Quiet cafe table in soft light",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
          },
          {
            name: "Postpartum recovery",
            href: "/postpartum-recovery-oxford",
            description: "Doctor-led guidance on recovery, comfort and wellbeing after birth.",
            image: typeWomensHealth,
            imageAlt: "Watercolour of an olive branch and blossom",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
          },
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
        id: "injectables",
        title: "Injectables",
        cards: [
          {
            name: "Lines and wrinkles",
            href: "/treatments/anti-wrinkle-injections-oxford",
            description: "Softening forehead lines, frown lines and crow's feet.",
            image: typeAntiWrinkle,
            imageAlt: "Watercolour of a blue flax flower and fern",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £230",
          },
          {
            name: "Dermal fillers",
            href: "/treatments/dermal-fillers-oxford",
            description: "Hyaluronic acid to restore volume in selected areas.",
            image: typeFillers,
            imageAlt: "Watercolour of a dusty-rose peony",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £250",
          },
          {
            name: "Lip fillers",
            href: "/treatments/lip-fillers-oxford",
            description: "Subtle definition or volume in the lips after assessment.",
            image: blogLipFiller,
            imageAlt: "Soft editorial lip treatment illustration",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £320",
          },
          {
            name: "Filler dissolving",
            href: "/treatments/filler-dissolving-oxford",
            description: "Careful adjustment when previous filler needs revision.",
            image: menuSkinAesthetics,
            imageAlt: "Watercolour skin aesthetics study",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £275",
          },
          {
            name: "Jaw and grinding treatment",
            href: "/treatments/jaw-slimming-teeth-grinding-oxford",
            description: "Treatment of the jaw muscles for tension or grinding.",
            image: blogAntiWrinkle,
            imageAlt: "Editorial illustration for facial treatment",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £295",
          },
          {
            name: "Excessive sweating",
            href: "/treatments/excessive-sweating-treatment-oxford",
            description: "Underarm treatment where it is clinically suitable.",
            image: lifestyleCalmBlue,
            imageAlt: "Calm blue interior tone",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £450",
          },
        ],
      },
      {
        id: "skin-boosters",
        title: "Skin boosters",
        cards: [
          {
            name: "Profhilo",
            href: "/treatments/profhilo-oxford",
            description: "Injectable hyaluronic acid for firmness and glow.",
            image: regenerativeMedicine,
            imageAlt: "Clinic setting for skin booster care",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £350",
          },
          {
            name: "Skin boosters and polynucleotides",
            href: "/treatments/skin-boosters-oxford",
            description: "Injectable support for hydration and skin quality.",
            image: typeSkinBoosters,
            imageAlt: "Watercolour of a pale blue hydrangea",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £250",
          },
        ],
      },
      {
        id: "skin-rejuvenation",
        title: "Skin rejuvenation",
        cards: [
          {
            name: "Morpheus8",
            href: "/treatments/morpheus8-oxford",
            description: "Radiofrequency microneedling for texture and firmness.",
            image: menuMorpheus8,
            imageAlt: "Morpheus8 treatment illustration",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £450",
          },
          {
            name: "Forma",
            href: "/treatments/forma-facelift-oxford",
            description: "Radiofrequency firming for facial skin.",
            image: skinMorpheus8,
            imageAlt: "Skin rejuvenation treatment setting",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £195",
          },
          {
            name: "Lumecca IPL",
            href: "/treatments/lumecca-ipl-oxford",
            description: "Intense pulsed light for pigment and redness.",
            image: blogOver50,
            imageAlt: "Soft editorial skin care illustration",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £175",
          },
          {
            name: "Chemical peels",
            href: "/treatments/chemical-peels-oxford",
            description: "Medical-grade peels for tone and fine texture.",
            image: blogProfhilo,
            imageAlt: "Editorial skin quality illustration",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £125",
          },
          {
            name: "Menopause and skin",
            href: "/menopause-skin",
            description: "How midlife change shows in the skin, and what may help.",
            image: blogMenopauseSkin,
            imageAlt: "Editorial illustration of midlife skin change",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
          },
          {
            name: "Skin clinic",
            href: "/skin-clinic-oxford",
            description: "A broader doctor-led skin consultation in Oxford.",
            image: medicalAesthetics,
            imageAlt: "Oxford clinic aesthetics setting",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
          },
        ],
      },
    ],
  },
  {
    slug: "body",
    name: "Body",
    title: "Body Treatments | The Oxford Wellness Doctor",
    metaDescription:
      "Forma Plus and InMode FX body treatments for skin firming and texture with Dr Inga Taganova, GP, in Oxford.",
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
          {
            name: "Forma Plus",
            href: "/treatments/forma-plus-body-contouring-oxford",
            description: "Radiofrequency firming for areas such as the abdomen and arms.",
            image: typeWeightBody,
            imageAlt: "Watercolour of an olive branch",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £250",
          },
          {
            name: "InMode FX",
            href: "/treatments/inmode-fx-skin-tightening-oxford",
            description: "Body treatment for firmness and the look of cellulite.",
            image: menuWeightBody,
            imageAlt: "Watercolour body care study",
            imageWidth: CARD_W,
            imageHeight: CARD_H,
            fromPrice: "From £195",
          },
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

/** Desktop mega-menu: one column per category with its treatment links. */
export const treatmentMegaMenu: MegaMenuGroup[] = TREATMENT_CATEGORIES.map((category) => ({
  title: category.name,
  href: `/treatments/${category.slug}`,
  items: category.rows.flatMap((row) =>
    row.cards.map((card) => ({ name: card.name, href: card.href })),
  ),
}));

export const TREATMENT_CATEGORY_PATHS = TREATMENT_CATEGORIES.map(
  (c) => `/treatments/${c.slug}`,
);

/** Hub cards for /treatments overview. */
export const treatmentHubCards: CatalogCard[] = TREATMENT_CATEGORIES.map((category) => ({
  name: category.name,
  href: `/treatments/${category.slug}`,
  description: category.intro.split(".")[0] + ".",
  image: category.heroImage,
  imageAlt: category.heroAlt,
  imageWidth: CARD_W,
  imageHeight: CARD_H,
}));
