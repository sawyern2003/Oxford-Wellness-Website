/** Hashed production filenames for simulated comparison layers. */
export const PRIVATE_COMPARISON_ASSET =
  /(?:chemical-peels-(?:marks|tone)|(?:morpheus8|forma|lumecca|skin-boosters)-overlay|(?:profhilo|anti-wrinkle|dermal-fillers|lip-fillers|jaw-slimming)-detail|filler-dissolving-(?:contour|fullness))-/;

export function isPrivateComparisonAsset(file: string): boolean {
  return PRIVATE_COMPARISON_ASSET.test(file);
}
