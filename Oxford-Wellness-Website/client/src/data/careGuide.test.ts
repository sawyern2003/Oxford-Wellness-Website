import { describe, expect, it } from "vitest";
import { careGuide, filterCare } from "./careGuide";
import { CONDITION_GROUPS, conditionsMegaMenu } from "./conditions";
import { firstVisits } from "./firstVisits";
import { treatmentMegaMenu } from "./treatmentCategories";
import { consultations, firstAppointments, resolvePricingBooking } from "@/lib/pricing";
import { detailFees } from "@/components/treatments/detailFees";
import { CLINIKO_APPOINTMENT_TYPES as types, CLINIKO_GENERAL, CLINIKO_EMBED_GENERAL } from "./bookingUrls";

describe("finding the right care", () => {
  it("lists skin and body conditions before midlife and intimate health in the directory and menu", () => {
    const conditionAreas = ["Skin", "Body", "Midlife", "Intimate health"];
    expect(CONDITION_GROUPS.map(group => group.title)).toEqual(conditionAreas);
    expect(conditionsMegaMenu.map(group => group.title)).toEqual(conditionAreas);
  });

  it("keeps the directory, filters and menu in the same order with general health services grouped together", () => {
    const areas = [
      "Skin & medical aesthetics", "Women’s health & menopause", "Intimate health",
      "Body treatments", "General health",
    ];
    expect(filterCare("").map(group => group.name)).toEqual(areas);
    expect(treatmentMegaMenu.map(group => group.title)).toEqual(areas);
    const general = filterCare("", "general-health");
    expect(general).toHaveLength(1);
    expect(general[0].entries).toMatchObject([
      { name: "General health consultation", href: "/contact#enquiry", fee: "Enquire" },
      { name: "Vitamin B12", href: "/treatments/vitamin-b12-injection-oxford", fee: "£45" },
      { name: "Medical form completion", href: "/treatments/medical-form-completion-oxford", fee: "£75" },
    ]);
    expect(filterCare("general health consultation").map(group => group.slug)).toEqual(["general-health"]);
    expect(filterCare("vitamin b12").map(group => group.slug)).toEqual(["general-health"]);
    expect(filterCare("medical form completion").map(group => group.slug)).toEqual(["general-health"]);
    expect(filterCare("longevity")).toEqual([]);
  });

  it("matches a concern even when it is not the treatment name", () => {
    const matches = filterCare("  acne SCARRING  ", "skin").flatMap(group => group.entries);
    expect(matches.map(item => item.href)).toContain("/treatments/morpheus8-oxford");
    expect(filterCare("acne scarring", "body")).toEqual([]);
    expect(filterCare("not-in-the-directory")).toEqual([]);
  });

  it("keeps the full list when cleared and quotes a treatment, not a patch test", () => {
    expect(filterCare("")).toEqual(careGuide);
    const ipl = filterCare("Lumecca").flatMap(group => group.entries).find(item => item.name.includes("Lumecca"));
    expect(ipl?.fee).toContain("£150");
    expect(ipl?.fee).not.toContain("£25");
  });

  it.each([
    ["/menopause-clinic-oxford", types.menopauseInitial],
    ["/sexual-wellness-oxford", types.intimateHealthConsult],
  ])("opens the correct Cliniko diary from %s", (path, type) => {
    const { bookingUrl } = detailFees(path, {
      canonical: `https://www.theoxfordwellnessdoctor.com${path}`,
      title: "", h1: "", intro: "", metaDescription: "",
      sections: [], pricing: [], faqs: [], procedureSchema: { name: "", description: "" },
    });
    expect(bookingUrl).toBe(consultations.find(item => item.detailUrl === path)?.bookingUrl);
    const booking = resolvePricingBooking(new URL(bookingUrl!, "https://example.org").search);
    for (const url of [booking.bookingUrl, booking.embedUrl]) {
      expect(new URL(url).searchParams.get("appointment_type_id")).toBe(type);
    }
  });

  it("keeps all first-visit prices consistent with the filtered booking diary", () => {
    const expected = [
      [types.womensHealthAssessmentInPerson, types.womensHealthAssessmentVideo],
      [types.aestheticSkinConsult],
      [types.menopauseInitial],
    ];
    expect(firstVisits).toHaveLength(4);
    expect(firstAppointments.map(item => item.id)).toEqual([
      "consult-assessment", "consult-aesthetic", "consult-menopause", "consult-general",
    ]);
    firstVisits.forEach((visit, index) => {
      const entries = careGuide.flatMap(group => group.entries).filter(item => item.href === visit.href);
      expect(entries).toHaveLength(1);
      expect(entries[0].fee).toBe(visit.fee);
      const appointment = consultations.find(item => item.detailUrl === visit.href);
      expect(appointment?.price).toBe(visit.fee);
      if (visit.minutes === null) {
        expect(appointment?.id).toBe("consult-general");
        expect(appointment?.bookingUrl).toBe("/contact#enquiry");
        expect(appointment?.priceApproved).toBe(false);
        return;
      }
      const search = new URL(appointment!.bookingUrl, "https://example.org").search;
      const booking = resolvePricingBooking(search);
      for (const url of [booking.bookingUrl, booking.embedUrl]) {
        expect(new URL(url).searchParams.get("appointment_type_id")?.split(",")).toEqual(expected[index]);
      }
    });
  });

  it("offers a single initial appointment for both stages, including legacy links", () => {
    const visits = consultations.filter(item => /menopause/i.test(item.name));
    expect(visits).toHaveLength(1);
    expect(visits[0].price).toBe("£275");
    for (const query of ["consultation=perimenopause", "consultation=menopause-initial",
      "treatment=perimenopause-oxford", "treatment=menopause-clinic-oxford"]) {
      expect(new URL(resolvePricingBooking(query).embedUrl).searchParams.get("appointment_type_id"))
        .toBe(types.menopauseInitial);
    }
  });

  it("excludes retired appointments in both calendars and directs other services to their own slots", () => {
    expect(consultations.some(item => item.id === "consult-longevity")).toBe(false);
    const legacy = resolvePricingBooking("?consultation=longevity");
    expect(legacy.kind).toBe("generic");
    for (const url of [CLINIKO_GENERAL, CLINIKO_EMBED_GENERAL, resolvePricingBooking("?consultation=plan").embedUrl]) {
      const ids = new URL(url).searchParams.get("appointment_type_id")?.split(",");
      expect(ids).toContain(types.menopauseInitial);
      for (const id of ["2090666542944496446", "2090666594131782465", "2090666643062532932", "2090666786449009479"]) {
        expect(ids).not.toContain(id);
      }
    }
    for (const [slug, id] of [
      ["vitamin-b12-injection-oxford", types.vitaminB12],
      ["medical-form-completion-oxford", types.medicalForm],
    ]) {
      expect(new URL(resolvePricingBooking(`treatment=${slug}`).bookingUrl).searchParams.get("appointment_type_id")).toBe(id);
    }
  });
});
