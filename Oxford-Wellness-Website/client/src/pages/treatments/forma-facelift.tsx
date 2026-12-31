import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { formaFaceliftData } from "@/data/treatments/forma-facelift";
import { formaConcern, STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";
import device from "@/assets/treatments/forma-handpiece.webp";
import portrait from "@/assets/treatments/forma-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function FormaFaceliftPage() {
  return (
    <TreatmentEditorialPage
      data={formaFaceliftData}
      layout="device"
      title="Forma"
      descriptor="Radiofrequency skin tightening"
      introduction="If facial skin feels less firm, or the jawline and neck have changed, start with a skin assessment with Dr Inga Taganova in North Oxford."
      device={{
        src: device,
        alt: "Watercolour study of a Forma radiofrequency handpiece",
        className: "te-device-forma",
      }}
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman with silver hair, pearl earrings and navy clothing",
        caption: STATIC_PORTRAIT_CAPTION,
      }}
      comparison="forma"
      facts={[
        { label: "Recovery", value: "None", note: "Redness usually settles quickly" },
        {
          label: "Treatment fee",
          value: "From £195",
          note: <a href="#fees">Single session</a>,
        },
      ]}
      concernHeading={
        <>
          {formaConcern.headingLead} <em>{formaConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={formaConcern.intro}
      concernTiles={[
        {
          title: "Loss of firmness",
          copy: "Skin laxity on the face",
          topic: "firmness",
          href: "/conditions/skin/sagging-skin",
        },
        {
          title: "Fine lines",
          copy: "Fine lines and wrinkles",
          topic: "lines",
          href: "/conditions/skin/lines-and-wrinkles",
        },
        {
          title: "Jawline definition",
          copy: "Jowls and a softer lower face",
          topic: "jaw",
          href: "/conditions/skin/sagging-skin",
        },
        {
          title: "Neck texture",
          copy: "Sagging neck and décolletage",
          topic: "neck",
          href: "/conditions/skin/sagging-skin",
        },
      ]}
      howItWorks={{
        heading: (
          <>
            How Forma <em>works</em>
          </>
        ),
        paragraphs: [
          "Forma uses radiofrequency energy to heat the deeper layers of skin. The aim is to stimulate collagen and elastin, with a tightening effect that develops gradually.",
          "The handpiece glides over the skin. There are no needles and no anaesthetic. Most people describe controlled warmth. The time needed is confirmed at the appointment.",
          "Some patients notice a subtle change after one or two sessions. Further change usually develops over the following weeks as collagen remodels. Outcomes vary.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Treatment <em>fees</em>
          </>
        ),
        intro: "Forma is offered as a single face session or as a course of six. Fees are confirmed before treatment.",
        notes: {
          "Forma, face, single session": "One face session, if you and Dr Inga decide to proceed.",
          "Forma, face, course of 6": "A published course price for six face sessions.",
        },
      }}
      feesLinkLabel="See Forma fees"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A consultation assesses your concerns and whether Forma is appropriate. Tell Dr Inga about implants, pregnancy and any skin irritation.",
        },
        {
          number: "02",
          title: "On the day",
          body: "The handpiece is moved over the treatment area. You should feel warmth rather than pain. The time needed is confirmed at the appointment.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: "There is no planned downtime. Mild warmth and temporary redness usually fade within an hour. You can return to work and apply make-up.",
        },
      ]}
      suitabilityHeading={
        <>
          Is Forma <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Forma is discussed for skin laxity, jowls, jawline definition, fine lines, and a sagging neck or décolletage. It is intended for people seeking a non-surgical option, and it is not a substitute for surgery where that is the more appropriate treatment.",
        "The published clinic guide notes that Forma is not suitable if you are pregnant, if you have a pacemaker or other implanted electronic device, or if you have an active infection or inflammatory condition in the treatment area.",
      ]}
      risksHeading="Risks to discuss"
      risks={[
        formaFaceliftData.downtime.description,
        "The published clinic guide describes Forma as generally well tolerated. Temporary redness and warmth are the usual effects. Burns, scarring and pigmentation changes are uncommon when treatment is performed with appropriate settings, but they remain possible.",
      ]}
      disclosures={[
        {
          title: "Course and review",
          body: (
            <p>
              Best results develop gradually. Dr Inga will advise on the number of sessions after assessment.
            </p>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/forma-skin-tightening-oxford", label: "Read the journal note" }}
    />
  );
}
