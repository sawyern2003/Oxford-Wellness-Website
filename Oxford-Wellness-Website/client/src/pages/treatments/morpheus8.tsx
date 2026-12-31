import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { morpheus8Data } from "@/data/treatments/morpheus8";
import { morpheus8Concern, STATIC_PORTRAIT_DISCLOSURE } from "@/data/treatments/editorialCopy";
import device from "@/assets/treatments/morpheus8-handpiece.webp";
import portrait from "@/assets/treatments/morpheus8-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function Morpheus8Page() {
  return (
    <TreatmentEditorialPage
      data={morpheus8Data}
      layout="device"
      title="Morpheus8"
      descriptor="Radiofrequency microneedling"
      introduction="If you are considering treatment for acne scars, uneven texture or a change in firmness, start with a skin assessment with Dr Inga Taganova in North Oxford."
      device={{
        src: device,
        alt: "Watercolour study of a Morpheus8 radiofrequency handpiece",
        className: "te-device-morpheus8",
      }}
      portrait={{
        src: portrait,
        alt: "Watercolour profile of a woman with silver-streaked hair",
        caption: STATIC_PORTRAIT_DISCLOSURE,
      }}
      comparison="morpheus8"
      facts={[
        { label: "Preparation", value: "45–60 min", note: "Numbing cream" },
        { label: "Recovery", value: "2–5 days", note: "Typical redness" },
        {
          label: "Treatment fee",
          value: "From £450",
          note: <a href="#fees">Eyes or mouth area</a>,
        },
      ]}
      concernHeading={
        <>
          {morpheus8Concern.headingLead} <em>{morpheus8Concern.headingEmphasis}</em>
        </>
      }
      concernIntro={morpheus8Concern.intro}
      concernTiles={[
        {
          title: "Skin laxity",
          copy: "Loose skin on the face, neck or jowls",
          topic: "firmness",
          href: "/conditions/skin/sagging-skin",
        },
        {
          title: "Fine lines",
          copy: "Deep wrinkles and folds",
          topic: "lines",
          href: "/conditions/skin/lines-and-wrinkles",
        },
        {
          title: "Acne scarring",
          copy: "Acne scars and uneven texture",
          topic: "scars",
          href: "/conditions/skin/acne-scarring",
        },
        {
          title: "Uneven texture",
          copy: "Texture change, including larger pores",
          topic: "texture",
        },
      ]}
      howItWorks={{
        heading: (
          <>
            Beneath <em>the surface</em>
          </>
        ),
        paragraphs: [
          "The small tip of the Morpheus8 handpiece contains fine needles. As the tip moves across the area, the needles deliver radiofrequency energy into the skin. The resulting heat is intended to stimulate collagen remodelling.",
          "Numbing cream is applied first. You may feel warmth or a prickling sensation. Dr Inga adjusts the treatment to the area and to how your skin feels.",
          "A change in the feel of your skin and a change in the shape of your jawline can have different causes. Dr Inga will examine the area and explain what this treatment could realistically address.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Treatment <em>fees</em>
          </>
        ),
        intro: "The fee depends on the area treated. Dr Inga confirms this before you decide.",
        layout: "list",
        groups: [
          {
            title: "Face and neck",
            names: [
              "Morpheus8, eyes or around mouth",
              "Morpheus8, full face",
              "Morpheus8, face and neck",
              "Morpheus8, face, neck and décolletage",
            ],
          },
          {
            title: "Body",
            names: ["Morpheus8, tummy", "Morpheus8, stretch marks or large area"],
          },
          {
            title: "Additional treatment",
            names: ["Morpheus8 resurfacing, as an addition"],
          },
        ],
      }}
      feesLinkLabel="Full face £600 · See all fees"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "The consultation is a separate visit. Bring a list of medicines and details of previous treatments.",
        },
        {
          number: "02",
          title: "On the day",
          body: "Allow time for numbing cream as well as the procedure. The time needed depends on the area and is confirmed at the appointment. Tell Dr Inga how it feels throughout.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: "Plan for a few days of redness and possible swelling. Follow your aftercare, including sun protection. Contact the clinic if anything concerns you.",
        },
      ]}
      suitabilityHeading={
        <>
          Is Morpheus8 <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Morpheus8 is discussed for loose skin on the face, neck and jowls, deep wrinkles and folds, acne scars and uneven texture, large pores, stretch marks and body laxity. Results are not guaranteed.",
        "Suitability is confirmed after examination, including your skin, previous treatments and current medicines.",
      ]}
      risksHeading="Risks to discuss"
      risks={[
        morpheus8Data.downtime.description,
      ]}
      disclosures={[
        {
          title: "Aftercare and recovery",
          body: (
            <>
              <p>{morpheus8Data.downtime.description}</p>
              <p>
                Most patients benefit from a course of three sessions, spaced 4 to 6 weeks apart. Results develop over 3 to 6 months as collagen regenerates.
              </p>
            </>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/morpheus8-results-timeline", label: "Read the recovery note" }}
    />
  );
}
