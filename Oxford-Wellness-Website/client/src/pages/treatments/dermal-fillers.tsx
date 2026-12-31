import { Link } from "wouter";
import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { dermalFillersData } from "@/data/treatments/dermal-fillers";
import { dermalFillersConcern, STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";
import portrait from "@/assets/treatments/dermal-fillers-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function DermalFillersPage() {
  return (
    <TreatmentEditorialPage
      data={dermalFillersData}
      layout="portrait"
      title="Dermal Fillers"
      descriptor="Volume and contour"
      introduction="Dermal fillers use hyaluronic acid to restore volume, soften deeper folds and contour selected areas of the face."
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman with dark hair in a low bun, a gold stud and a cream collared shirt",
        caption: STATIC_PORTRAIT_CAPTION,
      }}
      comparison="dermal-fillers"
      facts={[
        { label: "Treatment", value: "30–45 min", note: "After numbing cream" },
        { label: "Downtime", value: "3–5 days", note: "Mild swelling or bruising" },
        { label: "Results", value: "Immediate", note: "Settles in 2 to 4 weeks" },
        {
          label: "Treatment fee",
          value: "From £250",
          note: <a href="#fees">0.5ml</a>,
        },
      ]}
      concernHeading={
        <>
          {dermalFillersConcern.headingLead} <em>{dermalFillersConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={dermalFillersConcern.intro}
      concernLayout="illustrated"
      concernTiles={[
        {
          title: "Jawline and chin",
          copy: "Definition of the jawline and chin, planned after a facial assessment.",
          topic: "jaw",
          href: "/conditions/skin/volume-loss",
        },
        {
          title: "Cheeks and folds",
          copy: "Cheek volume, nasolabial folds and marionette lines.",
          topic: "cheek-volume-smile-fold",
        },
        {
          title: "Temples and tear troughs",
          copy: "Temple hollowing or tear trough hollowing.",
          topic: "temple-under-eye-hollowing",
        },
      ]}
      concernNote={
        <p>
          Lip filler is planned on its own page. See{" "}
          <Link href="/treatments/lip-fillers-oxford">lip fillers</Link>.
        </p>
      }
      howItWorks={{
        heading: (
          <>
            How fillers <em>work</em>
          </>
        ),
        paragraphs: [
          "The plan follows a facial assessment. Hyaluronic acid filler can be dissolved later if needed.",
          "Longevity depends on the area treated and the product used. Cheek and jawline filler typically lasts 12 to 18 months.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Filler <em>fees</em>
          </>
        ),
        intro:
          "Fees follow the volume used. Lip filler has its own page and fee.",
        layout: "list",
        groups: [
          {
            title: "Dermal filler",
            names: ["Dermal filler, 0.5ml", "Dermal filler, 1ml", "Dermal filler, 2ml"],
          },
        ],
      }}
      omitFeeNames={["Lip filler, 0.7ml"]}
      feesLinkLabel="See filler fees"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A facial assessment agrees a tailored plan. The products used are hyaluronic acid fillers.",
        },
        {
          number: "02",
          title: "On the day",
          body: "Topical anaesthetic cream is applied. Treatment takes 30 to 45 minutes.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: dermalFillersData.downtime.description,
        },
      ]}
      suitabilityHeading={
        <>
          Are fillers <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Dermal fillers can help cheek volume and contour, nasolabial and marionette lines, tear trough hollowing, jawline and chin definition, or temple hollowing.",
        "The approach is conservative and patient-led. Suitability is confirmed after assessment.",
      ]}
      risksHeading="What to expect"
      risks={[
        "Most patients experience minimal downtime. Mild swelling and bruising may occur for 3 to 5 days. Avoid strenuous exercise, alcohol and excessive heat for 24 hours after treatment.",
        "Results are immediate. The final result is visible in 2 to 4 weeks once swelling settles. Cheek and jawline filler typically lasts 12 to 18 months.",
      ]}
      disclosures={[
        {
          title: "If filler needs dissolving",
          body: (
            <>
              <p>{dermalFillersData.faqs[3].a}</p>
              <p>
                See <a href="/treatments/filler-dissolving-oxford">filler dissolving</a> or{" "}
                <a href="/treatments/lip-fillers-oxford">lip fillers</a>.
              </p>
            </>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/profhilo-vs-dermal-fillers", label: "Profhilo and dermal fillers" }}
    />
  );
}
