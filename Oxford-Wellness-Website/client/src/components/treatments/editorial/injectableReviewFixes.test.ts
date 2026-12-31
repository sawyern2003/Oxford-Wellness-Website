import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { jawSlimmingData } from "@/data/treatments/jaw-slimming";
import { fillerDissolvingData } from "@/data/treatments/filler-dissolving";
import { lipFillersData } from "@/data/treatments/lip-fillers";
import { dermalFillersData } from "@/data/treatments/dermal-fillers";
import { skinBoostersData } from "@/data/treatments/skin-boosters";
import { antiWrinkleData } from "@/data/treatments/anti-wrinkle";
import { STATIC_PORTRAIT_CAPTION, STATIC_PORTRAIT_DISCLOSURE } from "@/data/treatments/editorialCopy";

const root = path.resolve(import.meta.dirname, "../../../../..");
const read = (relative: string) => readFileSync(path.join(root, relative), "utf8");

const pages = {
  "skin-boosters": "client/src/pages/treatments/skin-boosters.tsx",
  profhilo: "client/src/pages/treatments/profhilo.tsx",
  "anti-wrinkle": "client/src/pages/treatments/anti-wrinkle.tsx",
  "dermal-fillers": "client/src/pages/treatments/dermal-fillers.tsx",
  "lip-fillers": "client/src/pages/treatments/lip-fillers.tsx",
  "filler-dissolving": "client/src/pages/treatments/filler-dissolving.tsx",
  "jaw-slimming": "client/src/pages/treatments/jaw-slimming.tsx",
} as const;

describe("injectable review refinements", () => {
  it("uses complete illustrated groups only where every tile has matched artwork", () => {
    expect(read(pages.profhilo)).toContain('concernLayout="illustrated"');
    expect(read(pages.profhilo)).toContain('topic: "firmness"');
    expect(read(pages["skin-boosters"])).toContain('concernLayout="illustrated"');
    expect(read(pages["skin-boosters"])).toContain('topic: "dehydrated-cheek"');
    expect(read(pages["dermal-fillers"])).toContain('concernLayout="illustrated"');
    expect(read(pages["dermal-fillers"])).toContain('topic: "cheek-volume-smile-fold"');
    expect(read(pages["dermal-fillers"])).toContain('topic: "temple-under-eye-hollowing"');
    for (const name of ["anti-wrinkle", "lip-fillers", "filler-dissolving", "jaw-slimming"] as const) {
      expect(read(pages[name]), name).toContain('concernLayout="text"');
      expect(read(pages[name]), name).not.toContain("topic:");
    }
  });

  it("uses a static production portrait caption on the seven injectable pages", () => {
    expect(STATIC_PORTRAIT_CAPTION).toBe("Illustrative portrait.");
    expect(STATIC_PORTRAIT_DISCLOSURE).toBe(
      "Illustrative portrait. This is not a patient result.",
    );
    expect(read(pages["anti-wrinkle"])).toContain("STATIC_PORTRAIT_DISCLOSURE");
    for (const name of ["skin-boosters", "profhilo", "dermal-fillers", "lip-fillers", "filler-dissolving", "jaw-slimming"] as const) {
      expect(read(pages[name]), name).toContain("STATIC_PORTRAIT_CAPTION");
    }
    for (const file of Object.values(pages)) {
      expect(read(file)).not.toContain("These fictional lip contours");
    }
    expect(read("client/src/components/treatments/editorial/FillerDissolvingComparison.tsx")).toContain(
      "These fictional lip contours illustrate a difference in fullness",
    );
  });

  it("omits disputed optional timings and unconfirmed lip pairing from public presentation", () => {
    expect(read(pages["skin-boosters"])).not.toContain("return to work the same day");
    expect(read(pages["lip-fillers"])).not.toContain("2 to 5 days");
    expect(read(pages["lip-fillers"])).not.toContain("first day or two");
    expect(read(pages["jaw-slimming"])).not.toContain("downtime.description");
    expect(read(pages["anti-wrinkle"])).not.toContain("faqs[3]");
    expect(read(pages["filler-dissolving"])).not.toContain("faqs[3]");
    expect(read(pages["anti-wrinkle"])).toContain('omitFeeNames={["Masseter / jaw treatment"]}');
    expect(read(pages["lip-fillers"])).not.toContain(">0.7ml<");
    expect(read(pages["lip-fillers"])).toContain('feeLabels={{ "Lip filler, 0.7ml": "Lip filler" }}');
    expect(read(pages["dermal-fillers"])).toContain('omitFeeNames={["Lip filler, 0.7ml"]}');
    expect(read(pages["dermal-fillers"])).not.toContain('names: ["Lip filler, 0.7ml"]');
    expect(read(pages["jaw-slimming"])).toContain("facts={[]}");
    expect(read(pages["jaw-slimming"])).toContain('bookingLabel="Book a consultation"');
    expect(read("client/src/data/catalogue.ts")).toContain("Lip filler, 0.7ml");
    expect(read("client/src/data/treatments/anti-wrinkle.ts")).toContain("Masseter / jaw treatment");
  });

  it("places dissolving urgent guidance before the booking invitation", () => {
    const source = read(pages["filler-dissolving"]);
    expect(source).toContain("heroNotice");
    expect(source).toContain(
      "Complications, including suspected vascular occlusion, need prompt medical assessment.",
    );
    expect(source).not.toContain("rapidly and safely");
    expect(source).not.toContain("Urgent concerns\",\n          copy:");
  });

  it("keeps displayed FAQs and metadata free of the flagged assurances and disputed intervals", () => {
    expect(fillerDissolvingData.title).toBe(
      "Filler Dissolving Consultation in Oxford | Dr Inga Taganova",
    );
    expect(fillerDissolvingData.metaDescription).not.toMatch(/safe/i);
    expect(lipFillersData.faqs.some((faq) => /quickly and safely/i.test(faq.a))).toBe(false);
    expect(dermalFillersData.faqs.some((faq) => /quickly and safely/i.test(faq.a))).toBe(false);
    expect(fillerDissolvingData.faqs.some((faq) => /usually 2 weeks/i.test(faq.a))).toBe(false);
    expect(skinBoostersData.faqs.some((faq) => /2 to 4 weeks/i.test(faq.a))).toBe(false);
    expect(antiWrinkleData.faqs.some((faq) => /3 to 5 days/i.test(faq.a))).toBe(false);
    expect(jawSlimmingData.faqs.some((faq) => /4 to 8 weeks|3 to 4 months/i.test(faq.a))).toBe(false);
    expect(read("client/src/pages/treatments/chemical-peels.tsx")).toContain("STATIC_PORTRAIT_DISCLOSURE");
    expect(read("client/src/pages/treatments/morpheus8.tsx")).toContain("STATIC_PORTRAIT_DISCLOSURE");
    expect(read("client/src/pages/treatments/forma-facelift.tsx")).toContain("STATIC_PORTRAIT_DISCLOSURE");
    expect(read("client/src/pages/treatments/lumecca-ipl.tsx")).toContain("STATIC_PORTRAIT_DISCLOSURE");
    expect(read("client/src/data/treatments/chemical-peels.ts")).not.toMatch(/20 to 30 minutes|3 to 6 peels|3 to 5 days/);
    expect(read("client/src/data/treatments/forma-facelift.ts")).not.toMatch(/30 to 45 minutes|4 to 6 sessions|1 to 2 sessions|2 to 3 months/);
    expect(read("client/src/data/treatments/lumecca-ipl.ts")).not.toMatch(/1 to 2 sessions/);
    expect(read("client/src/data/treatments/morpheus8.ts")).not.toMatch(/30 to 60 minutes|12\+ months/);
    expect(read("client/src/data/treatments/skin-boosters.ts")).not.toMatch(/2 to 4 weeks|24 to 48 hours/);
    expect(read("client/src/data/treatments/lip-fillers.ts")).not.toMatch(/20 to 30 minutes|2 to 5 days|2 to 3 days/);
    expect(read("client/src/data/treatments/jaw-slimming.ts")).not.toMatch(/4 to 8 weeks|3 to 4 months|day or two/);
    expect(read("client/src/data/treatments/filler-dissolving.ts")).not.toContain("rapidly and safely");
    expect(read("client/src/data/treatments/filler-dissolving.ts")).not.toContain("Safe Filler Removal");
  });

  it("aligns the jaw canonical with the live indexable route", () => {
    expect(jawSlimmingData.slug).toBe("jaw-slimming-teeth-grinding-oxford");
    expect(jawSlimmingData.canonical).toBe(
      "https://www.theoxfordwellnessdoctor.com/treatments/jaw-slimming-teeth-grinding-oxford",
    );
    expect(read("client/src/App.tsx")).toContain(
      'Redirect to="/treatments/jaw-slimming-teeth-grinding-oxford"',
    );
    expect(read("server/routes.ts")).toContain(
      'res.redirect(301, "/treatments/jaw-slimming-teeth-grinding-oxford")',
    );
    expect(read("vercel.json")).toContain("/treatments/jaw-slimming-oxford");
  });
});
