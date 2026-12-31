import { describe, expect, it } from "vitest";
import { factsBandCount } from "./treatmentFacts";

describe("treatment facts band", () => {
  it("renders no band for zero or one verified fact", () => {
    expect(factsBandCount(0)).toBe(0);
    expect(factsBandCount(1)).toBe(0);
  });

  it("keeps two, three and four fact layouts", () => {
    expect(factsBandCount(2)).toBe(2);
    expect(factsBandCount(3)).toBe(3);
    expect(factsBandCount(4)).toBe(4);
    expect(factsBandCount(5)).toBe(4);
  });
});
