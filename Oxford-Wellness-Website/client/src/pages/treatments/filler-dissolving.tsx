import { Link } from "wouter";
import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { fillerDissolvingData } from "@/data/treatments/filler-dissolving";
import { fillerDissolvingConcern, STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";
import portrait from "@/assets/treatments/lip-fillers-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function FillerDissolvingPage() {
  return (
    <TreatmentEditorialPage
      data={fillerDissolvingData}
      layout="portrait"
      title="Filler Dissolving"
      descriptor="Review of hyaluronic acid filler"
      introduction="A dissolving treatment is used to break down hyaluronic acid-based filler. It does not restore a previous appearance. Assessment comes first."
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman in a blue shirt with chestnut hair and a gold hoop earring",
        caption: STATIC_PORTRAIT_CAPTION,
      }}
      comparison="filler-dissolving"
      heroNotice={{
        heading: "Urgent concerns",
        body: "Complications, including suspected vascular occlusion, need prompt medical assessment.",
      }}
      facts={[
        { label: "Downtime", value: "24–48 hours", note: "Mild swelling or tenderness" },
        { label: "Change visible", value: "24–48 hours", note: "Full breakdown, not swelling alone" },
        {
          label: "Treatment fee",
          value: "£275",
          note: <a href="#fees">Filler dissolving</a>,
        },
      ]}
      concernHeading={
        <>
          {fillerDissolvingConcern.headingLead} <em>{fillerDissolvingConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={fillerDissolvingConcern.intro}
      concernLayout="text"
      concernTiles={[
        {
          title: "Unwanted result",
          copy: "An overfilled appearance or filler that has moved.",
        },
        {
          title: "Lumps or asymmetry",
          copy: "Irregular texture or uneven placement.",
        },
        {
          title: "Before a new plan",
          copy: "A review before further filler or a different treatment.",
        },
      ]}
      concernNote={
        <p>
          Related pages: <Link href="/treatments/lip-fillers-oxford">lip fillers</Link>
          {" "}and{" "}
          <Link href="/treatments/dermal-fillers-oxford">dermal fillers</Link>.
        </p>
      }
      howItWorks={{
        heading: (
          <>
            How dissolving <em>works</em>
          </>
        ),
        paragraphs: [
          "This treatment is for hyaluronic acid filler. Other filler types cannot be dissolved this way.",
          "Filler begins dissolving within minutes. Some cases may need a second session. The interval before any new filler is confirmed after review.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Dissolving <em>fee</em>
          </>
        ),
        intro: "The fee for filler dissolving is £275. Whether dissolving is appropriate is confirmed at consultation.",
        layout: "list",
      }}
      feesLinkLabel="See the dissolving fee"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A consultation assesses the filler and your concerns. Dissolving only works on hyaluronic acid-based fillers.",
        },
        {
          number: "02",
          title: "On the day",
          body: "If suitable, treatment is injected into the target area. An ice pack is applied. The time needed is confirmed after assessment.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: fillerDissolvingData.downtime.description,
        },
      ]}
      suitabilityHeading={
        <>
          Is dissolving <em>appropriate?</em>
        </>
      }
      suitabilityIntro={[
        "Dissolving can help unwanted filler results, an overfilled appearance, migrated or misplaced filler, lumps or asymmetry, or preparation for new filler.",
        "It is not described as restoring a previous look. Dr Inga confirms whether it is suitable after assessment.",
      ]}
      risksHeading="What to expect"
      risks={[
        "Downtime is described as minimal, with mild swelling, redness or tenderness for 24 to 48 hours. Avoid strenuous exercise for 24 hours.",
        "Filler begins dissolving within minutes. Full breakdown is described as visible within 24 to 48 hours. Some cases may need a second session.",
      ]}
      disclosures={[
        {
          title: "After dissolving",
          body: (
            <>
              <p>The interval before any new filler is confirmed after review.</p>
              <p>
                Related pages: <a href="/treatments/dermal-fillers-oxford">dermal fillers</a> and{" "}
                <a href="/treatments/lip-fillers-oxford">lip fillers</a>.
              </p>
            </>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
    />
  );
}
