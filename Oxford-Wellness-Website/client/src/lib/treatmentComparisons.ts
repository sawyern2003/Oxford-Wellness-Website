/**
 * Per-treatment comparison flags.
 *
 * Public and hosted preview stay disabled until a treatment is reviewed.
 * Local development keeps every approved comparison available so the
 * interactive system can be enabled later without rebuilding it.
 */
export const TREATMENT_COMPARISON_IDS = [
  "chemical-peels",
  "morpheus8",
  "forma",
  "lumecca",
  "skin-boosters",
  "profhilo",
  "anti-wrinkle",
  "dermal-fillers",
  "lip-fillers",
  "filler-dissolving",
  "jaw-slimming",
] as const;

export type TreatmentComparisonId = (typeof TREATMENT_COMPARISON_IDS)[number];

export const PUBLIC_TREATMENT_COMPARISONS: Record<TreatmentComparisonId, boolean> = {
  "chemical-peels": false,
  morpheus8: false,
  forma: false,
  lumecca: false,
  "skin-boosters": false,
  profhilo: false,
  "anti-wrinkle": false,
  "dermal-fillers": false,
  "lip-fillers": false,
  "filler-dissolving": false,
  "jaw-slimming": false,
};

export const LOCAL_TREATMENT_COMPARISONS: Record<TreatmentComparisonId, boolean> = {
  "chemical-peels": true,
  morpheus8: true,
  forma: true,
  lumecca: true,
  "skin-boosters": true,
  profhilo: true,
  "anti-wrinkle": true,
  "dermal-fillers": true,
  "lip-fillers": true,
  "filler-dissolving": true,
  "jaw-slimming": true,
};

export function isTreatmentComparisonEnabled(id: TreatmentComparisonId): boolean {
  if (import.meta.env.DEV) return LOCAL_TREATMENT_COMPARISONS[id];
  return PUBLIC_TREATMENT_COMPARISONS[id];
}

export const showIllustrativeComparisons = TREATMENT_COMPARISON_IDS.some((id) =>
  isTreatmentComparisonEnabled(id),
);
