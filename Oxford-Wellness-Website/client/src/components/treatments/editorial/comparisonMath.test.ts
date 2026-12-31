import { describe, expect, it } from "vitest";
import { clampSplit, comparisonEndpoint, splitFromPointer, viewTransform } from "./comparisonMath";

describe("comparisonMath", () => {
  it("keeps the split inside 0–100", () => {
    expect(clampSplit(-4)).toBe(0);
    expect(clampSplit(15)).toBe(15);
    expect(clampSplit(140)).toBe(100);
  });

  it("maps pointer position onto the stage", () => {
    expect(splitFromPointer(150, { left: 50, width: 200 })).toBe(50);
    expect(splitFromPointer(10, { left: 50, width: 200 })).toBe(0);
  });

  it("treats only the slider endpoints as selected views", () => {
    expect(comparisonEndpoint(0)).toBe("start");
    expect(comparisonEndpoint(15)).toBe(null);
    expect(comparisonEndpoint(100)).toBe("end");
  });

  it("zooms around the approved peel focus", () => {
    expect(viewTransform(false, [55, 48.5], 1.95)).toBe("translate(0%, 0%) scale(1)");
    expect(viewTransform(true, [55, 48.5], 1.95)).toBe(
      "translate(-57.25%, -44.575%) scale(1.95)",
    );
  });
});
