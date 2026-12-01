/**
 * Reverse map: treatment / consultation path → related condition pages.
 * Used by the "Concerns this may help" module on existing treatment pages.
 */

export type TreatmentConcernLink = {
  name: string;
  href: string;
};

/** Keys are pathnames without trailing slash (e.g. /treatments/morpheus8-oxford). */
export const TREATMENT_CONCERNS: Record<string, TreatmentConcernLink[]> = {
  "/menopause-clinic-oxford": [
    { name: "Menopause and perimenopause symptoms", href: "/conditions/midlife/menopause-perimenopause" },
    { name: "Hot flushes and night sweats", href: "/conditions/midlife/hot-flushes-night-sweats" },
    { name: "Sleep changes in midlife", href: "/conditions/midlife/sleep" },
    { name: "Brain fog", href: "/conditions/midlife/brain-fog" },
    { name: "Weight changes in midlife", href: "/conditions/midlife/weight-changes-midlife" },
  ],
  "/perimenopause-oxford": [
    { name: "Menopause and perimenopause symptoms", href: "/conditions/midlife/menopause-perimenopause" },
    { name: "Hot flushes and night sweats", href: "/conditions/midlife/hot-flushes-night-sweats" },
    { name: "Sleep changes in midlife", href: "/conditions/midlife/sleep" },
    { name: "Brain fog", href: "/conditions/midlife/brain-fog" },
  ],
  "/womens-health-oxford": [
    { name: "Menopause and perimenopause symptoms", href: "/conditions/midlife/menopause-perimenopause" },
    { name: "Fatigue", href: "/conditions/midlife/fatigue" },
    { name: "Low energy", href: "/conditions/midlife/low-energy" },
    { name: "Weight changes in midlife", href: "/conditions/midlife/weight-changes-midlife" },
  ],
  "/longevity-medicine-oxford": [
    { name: "Low energy", href: "/conditions/midlife/low-energy" },
    { name: "Fatigue", href: "/conditions/midlife/fatigue" },
    { name: "Weight changes in midlife", href: "/conditions/midlife/weight-changes-midlife" },
    { name: "Sleep changes in midlife", href: "/conditions/midlife/sleep" },
  ],
  "/sexual-wellness-oxford": [
    { name: "Vaginal dryness", href: "/conditions/intimate-health/vaginal-dryness" },
    { name: "Vaginal laxity", href: "/conditions/intimate-health/vaginal-laxity" },
    { name: "Painful sex", href: "/conditions/intimate-health/painful-sex" },
    { name: "Bladder leaks", href: "/conditions/intimate-health/bladder-leaks" },
    { name: "Low libido", href: "/conditions/intimate-health/low-libido" },
  ],
  "/postpartum-recovery-oxford": [
    { name: "Postpartum recovery", href: "/conditions/intimate-health/postpartum-recovery" },
    { name: "Vaginal laxity", href: "/conditions/intimate-health/vaginal-laxity" },
  ],
  "/menopause-skin": [
    { name: "Menopause skin changes", href: "/conditions/midlife/menopause-skin-changes" },
    { name: "Sagging skin", href: "/conditions/skin/sagging-skin" },
    { name: "Lines and wrinkles", href: "/conditions/skin/lines-and-wrinkles" },
  ],
  "/skin-clinic-oxford": [
    { name: "Lines and wrinkles", href: "/conditions/skin/lines-and-wrinkles" },
    { name: "Pigmentation and sun damage", href: "/conditions/skin/pigmentation-and-sun-damage" },
    { name: "Menopause skin changes", href: "/conditions/midlife/menopause-skin-changes" },
    { name: "Aged hands", href: "/conditions/skin/aged-hands" },
  ],
  "/personalised-treatment-plans": [
    { name: "Weight changes in midlife", href: "/conditions/midlife/weight-changes-midlife" },
    { name: "Menopause and perimenopause symptoms", href: "/conditions/midlife/menopause-perimenopause" },
  ],
  "/treatments/anti-wrinkle-injections-oxford": [
    { name: "Lines and wrinkles", href: "/conditions/skin/lines-and-wrinkles" },
  ],
  "/treatments/dermal-fillers-oxford": [
    { name: "Volume loss", href: "/conditions/skin/volume-loss" },
  ],
  "/treatments/lip-fillers-oxford": [
    { name: "Thin lips", href: "/conditions/skin/thin-lips" },
    { name: "Volume loss", href: "/conditions/skin/volume-loss" },
  ],
  "/treatments/filler-dissolving-oxford": [
    { name: "Volume loss", href: "/conditions/skin/volume-loss" },
  ],
  "/treatments/jaw-slimming-teeth-grinding-oxford": [
    { name: "Teeth grinding and jaw tension", href: "/conditions/body/teeth-grinding-jaw-tension" },
  ],
  "/treatments/excessive-sweating-treatment-oxford": [
    { name: "Excessive sweating", href: "/conditions/body/excessive-sweating" },
  ],
  "/treatments/profhilo-oxford": [
    { name: "Sagging skin", href: "/conditions/skin/sagging-skin" },
    { name: "Menopause skin changes", href: "/conditions/midlife/menopause-skin-changes" },
    { name: "Lines and wrinkles", href: "/conditions/skin/lines-and-wrinkles" },
  ],
  "/treatments/skin-boosters-oxford": [
    { name: "Menopause skin changes", href: "/conditions/midlife/menopause-skin-changes" },
    { name: "Aged hands", href: "/conditions/skin/aged-hands" },
  ],
  "/treatments/morpheus8-oxford": [
    { name: "Sagging skin", href: "/conditions/skin/sagging-skin" },
    { name: "Acne scarring", href: "/conditions/skin/acne-scarring" },
    { name: "Stretch marks", href: "/conditions/body/stretch-marks" },
    { name: "Loose skin on the body", href: "/conditions/body/loose-skin-body" },
  ],
  "/treatments/forma-facelift-oxford": [
    { name: "Sagging skin", href: "/conditions/skin/sagging-skin" },
    { name: "Lines and wrinkles", href: "/conditions/skin/lines-and-wrinkles" },
  ],
  "/treatments/lumecca-ipl-oxford": [
    { name: "Pigmentation and sun damage", href: "/conditions/skin/pigmentation-and-sun-damage" },
    { name: "Rosacea and redness", href: "/conditions/skin/rosacea-and-redness" },
    { name: "Aged hands", href: "/conditions/skin/aged-hands" },
  ],
  "/treatments/chemical-peels-oxford": [
    { name: "Pigmentation and sun damage", href: "/conditions/skin/pigmentation-and-sun-damage" },
    { name: "Acne scarring", href: "/conditions/skin/acne-scarring" },
    { name: "Lines and wrinkles", href: "/conditions/skin/lines-and-wrinkles" },
  ],
  "/treatments/votiva-forma-v-oxford": [
    { name: "Vaginal dryness", href: "/conditions/intimate-health/vaginal-dryness" },
    { name: "Vaginal laxity", href: "/conditions/intimate-health/vaginal-laxity" },
    { name: "Bladder leaks", href: "/conditions/intimate-health/bladder-leaks" },
    { name: "Painful sex", href: "/conditions/intimate-health/painful-sex" },
  ],
  "/treatments/neauvia-n-rose-intimate-rejuvenation-oxford": [
    { name: "Vaginal dryness", href: "/conditions/intimate-health/vaginal-dryness" },
    { name: "Vaginal laxity", href: "/conditions/intimate-health/vaginal-laxity" },
    { name: "Painful sex", href: "/conditions/intimate-health/painful-sex" },
  ],
  "/treatments/forma-plus-body-contouring-oxford": [
    { name: "Loose skin on the body", href: "/conditions/body/loose-skin-body" },
    { name: "Postpartum recovery", href: "/conditions/intimate-health/postpartum-recovery" },
  ],
  "/treatments/inmode-fx-skin-tightening-oxford": [
    { name: "Cellulite", href: "/conditions/body/cellulite" },
    { name: "Loose skin on the body", href: "/conditions/body/loose-skin-body" },
  ],
  "/treatments/vitamin-b12-injection-oxford": [
    { name: "Fatigue", href: "/conditions/midlife/fatigue" },
    { name: "Low energy", href: "/conditions/midlife/low-energy" },
  ],
};

export function concernsForPath(pathname: string): TreatmentConcernLink[] {
  const path = pathname.replace(/\/$/, "") || "/";
  return TREATMENT_CONCERNS[path] ?? [];
}
