import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { jawSlimmingData } from "@/data/treatments/jaw-slimming";
import { jawSlimmingConcern, STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";
import portrait from "@/assets/treatments/jaw-slimming-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function JawSlimmingPage() {
  return (
    <TreatmentEditorialPage
      data={jawSlimmingData}
      layout="portrait"
      title="Jaw treatment"
      descriptor="Jaw slimming and teeth grinding"
      introduction="If you are considering a consultation for a wide jawline, teeth grinding or jaw tension, start with Dr Inga Taganova in North Oxford."
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman with long dark hair, pearl earrings and a sage green shirt",
        caption: STATIC_PORTRAIT_CAPTION,
      }}
      comparison="jaw-slimming"
      facts={[]}
      bookingLabel="Book a consultation"
      availabilityLabel="Check consultation availability"
      stickyBookLabel="Book a consultation"
      concernHeading={
        <>
          {jawSlimmingConcern.headingLead} <em>{jawSlimmingConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={jawSlimmingConcern.intro}
      concernLayout="text"
      concernTiles={[
        {
          title: "Jaw contour",
          copy: "A square or wide jawline, discussed as a cosmetic concern.",
        },
        {
          title: "Grinding and clenching",
          copy: "Teeth grinding or jaw clenching, discussed separately from contour.",
          href: "/conditions/body/teeth-grinding-jaw-tension",
        },
        {
          title: "Jaw discomfort",
          copy: "Tension or discomfort around the jaw. A change in contour does not by itself show relief of symptoms.",
        },
      ]}
      howItWorks={{
        heading: (
          <>
            How jaw treatment <em>works</em>
          </>
        ),
        paragraphs: [
          "Muscle-relaxing injections are placed into the masseter muscles to relax them. This can be considered for contour, grinding or tension.",
          "Cosmetic and functional concerns are assessed separately. Whether either applies is confirmed at consultation.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Jaw treatment <em>fee</em>
          </>
        ),
        intro:
          "The fee for masseter treatment is £295. A consultation comes first. Whether treatment is appropriate is confirmed after assessment.",
        layout: "list",
      }}
      feesLinkLabel="See the jaw treatment fee"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A consultation assesses the jaw and your concerns, including contour, grinding, clenching or discomfort.",
        },
        {
          number: "02",
          title: "On the day",
          body: "If treatment is suitable, injections are placed into the masseter muscles on each side. The time needed is confirmed after assessment.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: "Avoid strenuous exercise for 24 hours and do not massage the area. Chewing is expected to continue.",
        },
      ]}
      suitabilityHeading={
        <>
          Is this <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "A consultation can cover a square or wide jawline, teeth grinding and jaw clenching, or jaw tension and discomfort.",
        "Cosmetic and functional concerns can both be raised. A slimmer jawline is not presented as proof that grinding or discomfort has improved. Suitability is confirmed at consultation.",
      ]}
      risksHeading="What to expect"
      risks={[
        "Mild tenderness at injection sites may occur. Avoid strenuous exercise for 24 hours and do not massage the area. Chewing is expected to continue.",
        "Any change develops gradually and is reviewed over time. Maintenance can be discussed later.",
      ]}
      disclosures={[
        {
          title: "Chewing and daily function",
          body: <p>{jawSlimmingData.faqs[3].a}</p>,
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/jaw-slimming-treatment-oxford", label: "Read the journal note" }}
      closingCopy="Meet Dr Inga Taganova, GP, at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ. You can come to discuss jaw contour, grinding or discomfort, and decide in your own time."
    />
  );
}
