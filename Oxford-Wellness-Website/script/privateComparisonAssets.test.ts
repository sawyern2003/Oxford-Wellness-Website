import { describe, expect, it } from "vitest";
import { isPrivateComparisonAsset } from "./privateComparisonAssets";

describe("private comparison assets", () => {
  it("matches hashed peel, Morpheus8, Forma and Lumecca layers", () => {
    expect(isPrivateComparisonAsset("chemical-peels-marks-Ab12.png")).toBe(true);
    expect(isPrivateComparisonAsset("chemical-peels-tone-Zz9.png")).toBe(true);
    expect(isPrivateComparisonAsset("morpheus8-overlay-Qw3.webp")).toBe(true);
    expect(isPrivateComparisonAsset("forma-overlay-Lm8.webp")).toBe(true);
    expect(isPrivateComparisonAsset("lumecca-overlay-Pk1.webp")).toBe(true);
  });

  it("matches hashed injectable comparison layers", () => {
    expect(isPrivateComparisonAsset("skin-boosters-overlay-Ab.webp")).toBe(true);
    expect(isPrivateComparisonAsset("profhilo-detail-Cd.webp")).toBe(true);
    expect(isPrivateComparisonAsset("anti-wrinkle-detail-Ef.webp")).toBe(true);
    expect(isPrivateComparisonAsset("dermal-fillers-detail-Gh.webp")).toBe(true);
    expect(isPrivateComparisonAsset("lip-fillers-detail-Ij.webp")).toBe(true);
    expect(isPrivateComparisonAsset("jaw-slimming-detail-Kl.webp")).toBe(true);
    expect(isPrivateComparisonAsset("filler-dissolving-contour-Mn.webp")).toBe(true);
    expect(isPrivateComparisonAsset("filler-dissolving-fullness-Op.webp")).toBe(true);
  });

  it("keeps public portraits and handpieces", () => {
    expect(isPrivateComparisonAsset("chemical-peels-portrait-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("morpheus8-portrait-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("forma-handpiece-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("lumecca-handpiece-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("morpheus8-handpiece-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("skin-boosters-portrait-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("lip-fillers-portrait-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("contour-Aa.webp")).toBe(false);
    expect(isPrivateComparisonAsset("fullness-Aa.webp")).toBe(false);
  });
});
