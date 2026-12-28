import { expect, it } from "vitest";
import { filterCare } from "./careGuide";
import { consultationEntries } from "./consultationFilter";

it("shows only the four consultations, in care order, with their fees and booking destinations", () => {
  expect(consultationEntries(filterCare(""))).toMatchObject([
    { href: "/book?consultation=aesthetic-skin", fee: "£75" },
    { href: "/book?consultation=menopause", fee: "£275" },
    { href: "/book?consultation=intimate-health", fee: "£150" },
    { href: "/contact#enquiry", fee: "Enquire" },
  ]);
});

it("respects search and keeps the assessment available outside the filter", () => {
  expect(consultationEntries(filterCare("perimenopause"))).toMatchObject([
    { href: "/book?consultation=menopause" },
  ]);
  expect(consultationEntries(filterCare("Morpheus8"))).toEqual([]);
  expect(filterCare("", "womens-health")[0].entries.map(entry => entry.href))
    .toContain("/womens-health-assessment");
});
