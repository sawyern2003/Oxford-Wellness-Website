import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { lumeccaIPLData } from "@/data/treatments/lumecca-ipl";
import { lumeccaConcern, STATIC_PORTRAIT_DISCLOSURE } from "@/data/treatments/editorialCopy";
import device from "@/assets/treatments/lumecca-handpiece.webp";
import portrait from "@/assets/treatments/lumecca-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function LumeccaIPLPage() {
  return (
    <TreatmentEditorialPage
      data={lumeccaIPLData}
      layout="device"
      title="Lumecca IPL"
      descriptor="Intense pulsed light"
      introduction="If pigmentation, redness or visible vessels are bothering you, start with a skin assessment with Dr Inga Taganova in North Oxford."
      device={{
        src: device,
        alt: "Watercolour study of a Lumecca IPL handpiece",
        className: "te-device-lumecca",
      }}
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman with auburn hair and natural freckles",
        caption: STATIC_PORTRAIT_DISCLOSURE,
      }}
      comparison="lumecca"
      facts={[
        { label: "Treatment", value: "15–30 min", note: "Depends on the area" },
        { label: "Recovery", value: "A few hours", note: "Typical redness" },
        {
          label: "Treatment fee",
          value: "From £175",
          note: <a href="#fees">Small area</a>,
        },
      ]}
      concernHeading={
        <>
          {lumeccaConcern.headingLead} <em>{lumeccaConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={lumeccaConcern.intro}
      concernTiles={[
        {
          title: "Facial redness",
          copy: "Rosacea and facial redness",
          topic: "redness",
          href: "/conditions/skin/rosacea-and-redness",
        },
        {
          title: "Sun damage",
          copy: "Sun spots and uneven tone",
          topic: "sun",
          href: "/conditions/skin/pigmentation-and-sun-damage",
        },
        {
          title: "Pigmentation",
          copy: "Pigmentation and age spots",
          topic: "tone",
          href: "/conditions/skin/pigmentation-and-sun-damage",
        },
        {
          title: "Superficial vessels",
          copy: "Spider veins and broken capillaries",
          topic: "vessels",
        },
      ]}
      howItWorks={{
        heading: (
          <>
            How Lumecca <em>works</em>
          </>
        ),
        paragraphs: [
          "Lumecca delivers intense pulsed light. The light is absorbed by pigment or by redness in the skin, and the treated area is then cleared gradually over the following days and weeks.",
          "Protective eyewear is worn. The handpiece delivers controlled pulses, which can feel like a warm snap. Treatment takes 15 to 30 minutes. Cooling gel is applied afterwards.",
          "Pigmented spots often darken before they flake over 7 to 10 days. Redness usually settles within a few hours. Outcomes vary, and IPL is not suitable for every skin tone.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Treatment <em>fees</em>
          </>
        ),
        intro: "Fees depend on the area treated. A patch test is booked separately where needed.",
        layout: "list",
        groups: [
          {
            title: "Face and neck",
            names: ["Lumecca IPL, full face", "Lumecca IPL, face and neck"],
          },
          {
            title: "Smaller areas",
            names: ["Lumecca IPL, hands", "Lumecca IPL, small area", "Lumecca IPL, medium area"],
          },
          {
            title: "Before treatment",
            names: ["IPL patch test"],
          },
        ],
      }}
      feesLinkLabel="See Lumecca fees"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A consultation and skin assessment come first. Avoid tanning. A patch test may be advised, and it is listed separately at £25.",
        },
        {
          number: "02",
          title: "On the day",
          body: "Eye protection is applied. The handpiece delivers light pulses over 15 to 30 minutes. You may feel a mild heat or snapping sensation.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: "Redness often settles within a few hours. Pigmented spots may darken, then flake over 7 to 10 days. Avoid the sun and wear SPF 50.",
        },
      ]}
      suitabilityHeading={
        <>
          Is Lumecca <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Lumecca IPL is discussed for pigmentation and sun damage, rosacea and facial redness, spider veins, and uneven tone. It is not a guarantee that every mark or vessel will clear.",
        "IPL is not suitable for very dark skin tones or tanned skin. The published clinic guide also advises against treatment in pregnancy, with active infection or inflammation in the area, or while taking medicines that increase sensitivity to light.",
      ]}
      risksHeading="Risks to discuss"
      risks={[
        lumeccaIPLData.downtime.description,
        "Usual effects include redness, mild swelling and temporary darkening of pigment. Less common risks include burns, blistering, scarring and new pigmentation. Careful skin assessment and sun avoidance reduce these risks.",
      ]}
      disclosures={[
        {
          title: "Sessions and aftercare",
          body: (
            <>
              <p>The number of sessions depends on the concern and your skin. Dr Inga will advise after assessment.</p>
              <p>
                Most patients return to work immediately. Do not pick at darkened pigment. Let it shed naturally.
              </p>
            </>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/lumecca-ipl-oxford", label: "Read the journal note" }}
    />
  );
}
