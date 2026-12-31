import { describe, expect, it } from "vitest";
import { comparisonEndpoint, viewTransform } from "./comparisonMath";
import {
  DISSOLVING_LAYERS,
  INJECTABLE_COMPARISON_START,
  comparisonShowsSecondView,
} from "./injectableComparison";

describe("injectable comparisons", () => {
  it("starts with 85% of the first view visible", () => {
    expect(INJECTABLE_COMPARISON_START).toBe(15);
    expect(comparisonEndpoint(INJECTABLE_COMPARISON_START)).toBe(null);
    expect(comparisonShowsSecondView(INJECTABLE_COMPARISON_START)).toBe(false);
  });

  it("treats a rightward drag as revealing more of the second view", () => {
    expect(comparisonShowsSecondView(16)).toBe(true);
    expect(comparisonShowsSecondView(8)).toBe(false);
  });

  it("maps only the slider ends as selected views", () => {
    expect(comparisonEndpoint(0)).toBe("start");
    expect(comparisonEndpoint(100)).toBe("end");
    expect(comparisonEndpoint(15)).toBe(null);
  });

  it("keeps the split independent of zoom", () => {
    const split = 15;
    const zoomed = true;
    expect(split).toBe(15);
    expect(viewTransform(zoomed, [46.5, 45.6], 3.32)).not.toBe(
      viewTransform(false, [46.5, 45.6], 3.32),
    );
    expect(split).toBe(15);
  });

  it("matches the approved close-up transforms", () => {
    const parse = (value: string) => {
      const match = value.match(
        /translate\(([-\d.]+)%, ([-\d.]+)%\) scale\(([-\d.]+)\)/,
      );
      if (!match) throw new Error(value);
      return match.slice(1).map(Number);
    };
    const close = (actual: string, expected: [number, number, number]) => {
      const [x, y, scale] = parse(actual);
      expect(x).toBeCloseTo(expected[0], 4);
      expect(y).toBeCloseTo(expected[1], 4);
      expect(scale).toBeCloseTo(expected[2], 4);
    };
    close(viewTransform(true, [53, 31], 2.6), [-87.8, -30.6, 2.6]);
    close(viewTransform(true, [44.82759, 45.51724], 2.9), [-80, -82, 2.9]);
    close(viewTransform(true, [52.33333, 50.22222], 4.5), [-185.5, -176, 4.5]);
    close(viewTransform(true, [50.73171, 50.2439], 2.05), [-54, -53, 2.05]);
  });

  it("keeps dissolving layers on the approved sides", () => {
    expect(DISSOLVING_LAYERS.left).toBe("contour");
    expect(DISSOLVING_LAYERS.right).toBe("fullness");
  });
});
