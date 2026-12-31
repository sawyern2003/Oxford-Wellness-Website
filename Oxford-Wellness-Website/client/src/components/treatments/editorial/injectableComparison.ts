/** Shared private-preview settings taken from the approved injectable manifest. */
export const INJECTABLE_COMPARISON_START = 15;

export const DISSOLVING_LAYERS = {
  portrait: "left and right share the lip-filler portrait",
  left: "contour",
  right: "fullness",
} as const;

export function comparisonShowsSecondView(split: number): boolean {
  return split > INJECTABLE_COMPARISON_START;
}
