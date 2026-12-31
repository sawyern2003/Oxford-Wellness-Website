import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { antiWrinkleData } from "@/data/treatments/anti-wrinkle";
import { antiWrinkleConcern, STATIC_PORTRAIT_DISCLOSURE } from "@/data/treatments/editorialCopy";
import portrait from "@/assets/treatments/anti-wrinkle-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function AntiWrinklePage() {
  return (
    <TreatmentEditorialPage
      data={antiWrinkleData}
      layout="portrait"
      title="Anti-wrinkle"
      descriptor="Forehead, frown and crow’s feet"
      introduction="If you are considering treatment for expression lines, start with a consultation with Dr Inga Taganova in North Oxford."
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman with light brown hair, pearl earrings and a pale blue shirt",
        caption: STATIC_PORTRAIT_DISCLOSURE,
      }}
      comparison="anti-wrinkle"
      facts={[
        { label: "Downtime", value: "None", note: "Usual daily activity" },
        { label: "Results last", value: "3–4 months", note: "Reviewed at follow-up" },
        {
          label: "Treatment fee",
          value: "From £230",
          note: <a href="#fees">One area</a>,
        },
      ]}
      concernHeading={
        <>
          {antiWrinkleConcern.headingLead} <em>{antiWrinkleConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={antiWrinkleConcern.intro}
      concernLayout="text"
      concernTiles={[
        {
          title: "Forehead, frown and eyes",
          copy: "Forehead lines, frown lines and crow’s feet.",
          href: "/conditions/skin/lines-and-wrinkles",
        },
        {
          title: "Other areas",
          copy: "Bunny lines, a dimpled chin or downturned mouth corners.",
        },
      ]}
      howItWorks={{
        heading: (
          <>
            How the treatment <em>works</em>
          </>
        ),
        paragraphs: [
          "A consultation assesses your concerns and the areas to be treated.",
          "If treatment is suitable, small injections are placed into the target muscles. Timing of results is discussed at consultation.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Treatment <em>fees</em>
          </>
        ),
        intro:
          "Fees depend on the number of areas treated. Additions such as bunny lines are listed separately. A consultation comes first.",
        layout: "list",
        groups: [
          {
            title: "Areas treated",
            names: ["One area", "Two areas", "Three areas"],
          },
          {
            title: "Other fees",
            names: [
              "Dimpled chin, standalone",
              "Bunny lines, as an addition",
              "Dimpled chin, as an addition",
              "Downturned mouth, as an addition",
            ],
          },
        ],
      }}
      omitFeeNames={["Masseter / jaw treatment"]}
      feesLinkLabel="See treatment fees"
      availabilityLabel="Check consultation availability"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A consultation assesses your concerns and treatment areas. Prescription treatment is not booked as a walk-in.",
        },
        {
          number: "02",
          title: "On the day",
          body: "If treatment is suitable, small injections are placed into the target muscles. The time needed is confirmed after assessment.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: antiWrinkleData.downtime.description,
        },
      ]}
      suitabilityHeading={
        <>
          Is this <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Treatment can help forehead lines, frown lines between the eyebrows, crow’s feet, bunny lines, a dimpled chin or downturned mouth corners.",
        "Dr Inga uses a conservative approach intended to preserve natural facial movement. Suitability is confirmed at consultation.",
      ]}
      risksHeading="What to discuss"
      risks={[
        "No downtime is expected. Avoid lying flat for 4 hours and strenuous exercise for 24 hours. Mild bruising at injection sites may occur but is uncommon.",
        "Results typically last 3 to 4 months. Many patients schedule maintenance 3 to 4 times per year.",
      ]}
      disclosures={[
        {
          title: "How long results last",
          body: <p>{antiWrinkleData.faqs[2].a}</p>,
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/anti-wrinkle-injections-oxford", label: "Read the journal note" }}
      closingCopy="Meet Dr Inga Taganova, GP, at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ. You can come for advice and decide in your own time."
    />
  );
}
