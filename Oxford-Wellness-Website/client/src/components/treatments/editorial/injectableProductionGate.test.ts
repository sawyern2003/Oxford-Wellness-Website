import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isPrivateComparisonAsset } from "../../../../../script/privateComparisonAssets";

const root = path.resolve(import.meta.dirname, "../../../../..");

describe("injectable production gating", () => {
  it("loads comparison modules only when the private development gate is on", () => {
    const source = readFileSync(
      path.join(root, "client/src/components/treatments/editorial/TreatmentEditorialPage.tsx"),
      "utf8",
    );
    expect(source).toContain("const comparisonsEnabled = showIllustrativeComparisons");
    expect(source).toMatch(
      /comparisonModules: Record<ComparisonId, ComponentType> \| null = comparisonsEnabled/,
    );
    expect(source).toContain('lazy(() => import("./FillerDissolvingComparison"))');
    expect(source).toContain('lazy(() => import("./JawSlimmingComparison"))');
    expect(source).toContain("layout === \"portrait\"");
    expect(source).toContain("concernLayout = \"illustrated\"");
  });

  it("keeps the published gate off unless a private preview flag is set", () => {
    const source = readFileSync(
      path.join(root, "client/src/lib/illustrativeComparisons.ts"),
      "utf8",
    );
    expect(source).toContain("import.meta.env.DEV");
    expect(source).toContain('import.meta.env.VITE_ILLUSTRATIVE_COMPARISONS === "true"');
  });

  it("strips hashed injectable comparison layers from a normal production build", () => {
    expect(isPrivateComparisonAsset("filler-dissolving-contour-Aa.webp")).toBe(true);
    expect(isPrivateComparisonAsset("filler-dissolving-fullness-Aa.webp")).toBe(true);
    expect(isPrivateComparisonAsset("lip-fillers-portrait-Aa.webp")).toBe(false);
    const build = readFileSync(path.join(root, "script/build.ts"), "utf8");
    expect(build).toContain('process.env.VITE_ILLUSTRATIVE_COMPARISONS !== "true"');
    expect(build).toContain("isPrivateComparisonAsset");
  });
});
