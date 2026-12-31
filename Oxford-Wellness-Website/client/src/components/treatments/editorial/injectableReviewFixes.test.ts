import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { lipFillersData } from "@/data/treatments/lip-fillers";
import { dermalFillersData } from "@/data/treatments/dermal-fillers";
import { skinBoostersData } from "@/data/treatments/skin-boosters";
import { STATIC_PORTRAIT_CAPTION, STATIC_PORTRAIT_DISCLOSURE } from "@/data/treatments/editorialCopy";

const root = path.resolve(import.meta.dirname, "../../../../..");
const read = (relative: string) => readFileSync(path.join(root, relative), "utf8");

const readyPages = {
  "chemical-peels": "client/src/pages/treatments/chemical-peels.tsx",
  morpheus8: "client/src/pages/treatments/morpheus8.tsx",
  "forma-facelift": "client/src/pages/treatments/forma-facelift.tsx",
  "lumecca-ipl": "client/src/pages/treatments/lumecca-ipl.tsx",
  "skin-boosters": "client/src/pages/treatments/skin-boosters.tsx",
  profhilo: "client/src/pages/treatments/profhilo.tsx",
  "dermal-fillers": "client/src/pages/treatments/dermal-fillers.tsx",
  "lip-fillers": "client/src/pages/treatments/lip-fillers.tsx",
} as const;

const excludedPages = {
  "anti-wrinkle": "client/src/pages/treatments/anti-wrinkle.tsx",
  "filler-dissolving": "client/src/pages/treatments/filler-dissolving.tsx",
  "jaw-slimming": "client/src/pages/treatments/jaw-slimming.tsx",
} as const;

describe("staged static treatment release", () => {
  it("uses complete illustrated groups only where every tile has matched artwork", () => {
    expect(read(readyPages.profhilo)).toContain('concernLayout="illustrated"');
    expect(read(readyPages.profhilo)).toContain('topic: "firmness"');
    expect(read(readyPages["skin-boosters"])).toContain('concernLayout="illustrated"');
    expect(read(readyPages["skin-boosters"])).toContain('topic: "dehydrated-cheek"');
    expect(read(readyPages["dermal-fillers"])).toContain('concernLayout="illustrated"');
    expect(read(readyPages["dermal-fillers"])).toContain('topic: "cheek-volume-smile-fold"');
    expect(read(readyPages["dermal-fillers"])).toContain('topic: "temple-under-eye-hollowing"');
    expect(read(readyPages["lip-fillers"])).toContain('concernLayout="text"');
    expect(read(readyPages["lip-fillers"])).not.toContain("topic:");
  });

  it("uses a static production portrait caption on the eight ready pages", () => {
    expect(STATIC_PORTRAIT_CAPTION).toBe("Illustrative portrait.");
    expect(STATIC_PORTRAIT_DISCLOSURE).toBe(
      "Illustrative portrait. This is not a patient result.",
    );
    for (const name of ["chemical-peels", "morpheus8", "forma-facelift", "lumecca-ipl"] as const) {
      expect(read(readyPages[name]), name).toContain("STATIC_PORTRAIT_DISCLOSURE");
    }
    for (const name of ["skin-boosters", "profhilo", "dermal-fillers", "lip-fillers"] as const) {
      expect(read(readyPages[name]), name).toContain("STATIC_PORTRAIT_CAPTION");
    }
    for (const file of Object.values(readyPages)) {
      expect(read(file)).toContain("TreatmentEditorialPage");
      expect(read(file)).not.toContain("These fictional lip contours");
    }
    expect(read("client/src/components/treatments/editorial/FillerDissolvingComparison.tsx")).toContain(
      "These fictional lip contours illustrate a difference in fullness",
    );
  });

  it("keeps unresolved redesigns off this release and on the production landing pages", () => {
    for (const [name, file] of Object.entries(excludedPages)) {
      expect(read(file), name).toContain("TreatmentLandingPage");
      expect(read(file), name).not.toContain("TreatmentEditorialPage");
      expect(read(file), name).not.toContain("STATIC_PORTRAIT_");
    }
  });

  it("omits disputed optional timings and unconfirmed lip pairing from public presentation", () => {
    expect(read(readyPages["skin-boosters"])).not.toContain("return to work the same day");
    expect(read(readyPages["lip-fillers"])).not.toContain("2 to 5 days");
    expect(read(readyPages["lip-fillers"])).not.toContain("first day or two");
    expect(read(readyPages["lip-fillers"])).not.toContain(">0.7ml<");
    expect(read(readyPages["lip-fillers"])).toContain('feeLabels={{ "Lip filler, 0.7ml": "Lip filler" }}');
    expect(read(readyPages["dermal-fillers"])).toContain('omitFeeNames={["Lip filler, 0.7ml"]}');
    expect(read(readyPages["dermal-fillers"])).not.toContain('names: ["Lip filler, 0.7ml"]');
    expect(read("client/src/data/catalogue.ts")).toContain("Lip filler, 0.7ml");
  });

  it("keeps displayed FAQs and metadata for ready pages free of disputed intervals", () => {
    expect(lipFillersData.faqs.some((faq) => /quickly and safely/i.test(faq.a))).toBe(false);
    expect(dermalFillersData.faqs.some((faq) => /quickly and safely/i.test(faq.a))).toBe(false);
    expect(skinBoostersData.faqs.some((faq) => /2 to 4 weeks/i.test(faq.a))).toBe(false);
    expect(read("client/src/data/treatments/chemical-peels.ts")).not.toMatch(/20 to 30 minutes|3 to 6 peels|3 to 5 days/);
    expect(read("client/src/data/treatments/forma-facelift.ts")).not.toMatch(/30 to 45 minutes|4 to 6 sessions|1 to 2 sessions|2 to 3 months/);
    expect(read("client/src/data/treatments/lumecca-ipl.ts")).not.toMatch(/1 to 2 sessions/);
    expect(read("client/src/data/treatments/morpheus8.ts")).not.toMatch(/30 to 60 minutes|12\+ months/);
    expect(read("client/src/data/treatments/skin-boosters.ts")).not.toMatch(/2 to 4 weeks|24 to 48 hours/);
    expect(read("client/src/data/treatments/lip-fillers.ts")).not.toMatch(/20 to 30 minutes|2 to 5 days|2 to 3 days/);
  });
});
