/**
 * Simulated before/after watercolour comparisons stay off production
 * and hosted previews until a treatment is reviewed.
 *
 * Local `vite` / `npm run dev` enables the preserved comparison system.
 * Production builds never turn comparisons on from an environment flag.
 */
export {
  isTreatmentComparisonEnabled,
  showIllustrativeComparisons,
} from "./treatmentComparisons";
export type { TreatmentComparisonId } from "./treatmentComparisons";
