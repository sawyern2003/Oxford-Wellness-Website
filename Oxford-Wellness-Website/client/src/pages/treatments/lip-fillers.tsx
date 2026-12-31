import { Link } from "wouter";
import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { lipFillersData } from "@/data/treatments/lip-fillers";
import { lipFillersConcern, STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";
import portrait from "@/assets/treatments/lip-fillers-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function LipFillersPage() {
  return (
    <TreatmentEditorialPage
      data={lipFillersData}
      layout="portrait"
      title="Lip Fillers"
      descriptor="Shape, volume and hydration"
      introduction="Lip filler uses hyaluronic acid to add volume, shape and hydration to the lips. Dr Inga Taganova uses a conservative approach."
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman in a blue shirt with chestnut hair and a gold hoop earring",
        caption: STATIC_PORTRAIT_CAPTION,
      }}
      comparison="lip-fillers"
      facts={[
        { label: "Results last", value: "6–12 months", note: "Reviewed if you return" },
        {
          label: "Treatment fee",
          value: "£320",
          note: <a href="#fees">Lip filler</a>,
        },
      ]}
      concernHeading={
        <>
          {lipFillersConcern.headingLead} <em>{lipFillersConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={lipFillersConcern.intro}
      concernLayout="text"
      concernTiles={[
        {
          title: "Fullness",
          copy: "Subtle volume and definition, without an overfilled look.",
          links: [
            { name: "Thin lips", href: "/conditions/skin/thin-lips" },
            { name: "Volume loss", href: "/conditions/skin/volume-loss" },
          ],
        },
        {
          title: "Change with age",
          copy: "Lips that have lost fullness over time.",
        },
        {
          title: "Asymmetry or lip lines",
          copy: "Uneven lips or fine vertical lip lines.",
        },
      ]}
      concernNote={
        <p>
          If previous filler needs review, see{" "}
          <Link href="/treatments/filler-dissolving-oxford">filler dissolving</Link>.
        </p>
      }
      howItWorks={{
        heading: (
          <>
            How lip filler <em>works</em>
          </>
        ),
        paragraphs: [
          "A consultation discusses your goals and assesses lip anatomy. Volume is planned conservatively.",
          "Hyaluronic acid lip filler can be dissolved if needed. Dermal fillers for other areas of the face are planned separately.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Lip filler <em>fee</em>
          </>
        ),
        intro: "The listed treatment fee is £320. Volume is confirmed at consultation.",
        layout: "list",
      }}
      feeLabels={{ "Lip filler, 0.7ml": "Lip filler" }}
      feesLinkLabel="See the lip filler fee"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A consultation discusses your goals and assesses lip anatomy.",
        },
        {
          number: "02",
          title: "On the day",
          body: "Topical anaesthetic cream is applied. Treatment uses a fine needle or cannula. The time needed is confirmed at the appointment.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: "Swelling and bruising are common afterwards. Avoid strenuous exercise, alcohol and excessive heat for 24 hours.",
        },
      ]}
      suitabilityHeading={
        <>
          Is lip filler <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Lip filler can help subtle volume and definition, lips that have lost fullness with age, asymmetry, or fine vertical lip lines.",
        "The approach is conservative. Suitability is confirmed after examination.",
      ]}
      risksHeading="What to expect"
      risks={[
        "Swelling and bruising are common afterwards. Avoid strenuous exercise, alcohol and excessive heat for 24 hours.",
        "Early swelling is expected. The result is reviewed as that swelling settles.",
      ]}
      disclosures={[
        {
          title: "If you are unhappy with the result",
          body: (
            <>
              <p>{lipFillersData.faqs[4].a}</p>
              <p>
                See <a href="/treatments/filler-dissolving-oxford">filler dissolving</a> or{" "}
                <a href="/treatments/dermal-fillers-oxford">dermal fillers</a>.
              </p>
            </>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/lip-filler-natural-results", label: "Read the journal note" }}
    />
  );
}
