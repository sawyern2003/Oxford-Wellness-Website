/**
 * Simulated before/after watercolour comparisons stay off production
 * until clinical and advertising review.
 *
 * Local `vite` / `npm run dev` enables them. A production build stays dark
 * unless VITE_ILLUSTRATIVE_COMPARISONS=true is set for a private preview.
 */
export const showIllustrativeComparisons =
  import.meta.env.DEV || import.meta.env.VITE_ILLUSTRATIVE_COMPARISONS === "true";
