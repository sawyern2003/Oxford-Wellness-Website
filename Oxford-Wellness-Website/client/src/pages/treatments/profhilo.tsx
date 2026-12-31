import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { profhiloData } from "@/data/treatments/profhilo";
import { profhiloConcern, STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";
import portrait from "@/assets/treatments/profhilo-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function ProfhiloPage() {
  return (
    <TreatmentEditorialPage
      data={profhiloData}
      layout="portrait"
      title="Profhilo"
      descriptor="Hydration and firmness"
      introduction="Profhilo is pure hyaluronic acid used for skin quality, including hydration and firmness. It does not add volume."
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman with shoulder-length wavy brown hair, a gold hoop and a cream blouse",
        caption: STATIC_PORTRAIT_CAPTION,
      }}
      comparison="profhilo"
      facts={[
        { label: "Treatment", value: "15–20 min", note: "Per session" },
        { label: "Downtime", value: "None", note: "Bumps settle within hours" },
        { label: "Course", value: "2 sessions", note: "Four weeks apart" },
        {
          label: "Treatment fee",
          value: "£350",
          note: <a href="#fees">Single session</a>,
        },
      ]}
      concernHeading={
        <>
          {profhiloConcern.headingLead} <em>{profhiloConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={profhiloConcern.intro}
      concernLayout="illustrated"
      concernTiles={[
        {
          title: "Loss of firmness",
          copy: "Skin laxity and a change in firmness",
          topic: "firmness",
          href: "/conditions/skin/sagging-skin",
        },
        {
          title: "Fine lines",
          copy: "Fine lines from dehydration",
          topic: "lines",
          href: "/conditions/skin/lines-and-wrinkles",
        },
        {
          title: "Crepey texture",
          copy: "Crepey texture on the face",
          topic: "texture",
        },
        {
          title: "Face and neck",
          copy: "Including crepey texture on the neck",
          topic: "neck",
          href: "/conditions/midlife/menopause-skin-changes",
        },
      ]}
      howItWorks={{
        heading: (
          <>
            How Profhilo <em>works</em>
          </>
        ),
        paragraphs: [
          "Unlike fillers, Profhilo does not add volume or structure. It is used for skin quality rather than a filled appearance.",
          "The usual course is two sessions, four weeks apart. Improvements appear after treatment, with peak results after the second session.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Profhilo <em>fees</em>
          </>
        ),
        intro:
          "The standard protocol is two sessions, four weeks apart. Fees are confirmed before treatment.",
        notes: {
          "Profhilo, single session": "One appointment",
          "Profhilo, course of 2": "The usual two-session course",
        },
      }}
      feesLinkLabel="See Profhilo fees"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "Dr Inga assesses the skin and whether Profhilo is suitable. Two sessions, four weeks apart, are the usual course.",
        },
        {
          number: "02",
          title: "On the day",
          body: "Five injection points are used on each side of the face with the BAP technique. A session takes 15 to 20 minutes.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: profhiloData.downtime.description,
        },
      ]}
      suitabilityHeading={
        <>
          Is Profhilo <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Profhilo can help skin laxity, fine lines from dehydration, dull or dehydrated skin, crepey texture on the face and neck, or ageing hands.",
        "It is not a volumising filler. Suitability, including treatment of the hands, is confirmed after examination.",
      ]}
      risksHeading="What to expect"
      risks={[
        "No downtime is expected. Small bumps at injection points settle within a few hours. You can return to normal activities immediately, and make-up can be worn the same day.",
        "Improvements and the later peak after the second session are reviewed at follow-up. Results typically last around 6 months.",
      ]}
      disclosures={[
        {
          title: "The two-session course",
          body: (
            <>
              <p>{profhiloData.faqs[3].a}</p>
              <p>{profhiloData.faqs[4].a}</p>
            </>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/profhilo-vs-dermal-fillers", label: "Profhilo and dermal fillers" }}
    />
  );
}
