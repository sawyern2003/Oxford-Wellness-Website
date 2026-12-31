import { describe, expect, it } from "vitest";
import {
  LOCAL_TREATMENT_COMPARISONS,
  PUBLIC_TREATMENT_COMPARISONS,
  TREATMENT_COMPARISON_IDS,
} from "./treatmentComparisons";

describe("treatment comparison release flags", () => {
  it("keeps every public comparison disabled", () => {
    for (const id of TREATMENT_COMPARISON_IDS) {
      expect(PUBLIC_TREATMENT_COMPARISONS[id], id).toBe(false);
    }
  });

  it("preserves a local enablement switch for every treatment", () => {
    for (const id of TREATMENT_COMPARISON_IDS) {
      expect(LOCAL_TREATMENT_COMPARISONS[id], id).toBe(true);
    }
  });
});
