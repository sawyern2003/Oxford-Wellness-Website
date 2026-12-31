import { Link } from "wouter";
import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { skinBoostersData } from "@/data/treatments/skin-boosters";
import { skinBoostersConcern, STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";
import portrait from "@/assets/treatments/skin-boosters-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function SkinBoostersPage() {
  return (
    <TreatmentEditorialPage
      data={skinBoostersData}
      layout="portrait"
      title="Skin Boosters"
      descriptor="Hydration and skin quality"
      introduction="Skin boosters place hyaluronic acid or polynucleotides into the skin to support hydration and skin quality. They do not add volume."
      portrait={{
        src: portrait,
        alt: "Watercolour of a woman with dark curly hair in a high bun, gold hoops and a cream blouse",
        caption: STATIC_PORTRAIT_CAPTION,
      }}
      comparison="skin-boosters"
      facts={[
        { label: "Treatment", value: "20–30 min", note: "Across the planned area" },
        { label: "Course", value: "2–3 sessions", note: "Usual course" },
        {
          label: "Treatment fee",
          value: "From £250",
          note: <a href="#fees">Hyaluronic acid booster</a>,
        },
      ]}
      concernHeading={
        <>
          {skinBoostersConcern.headingLead} <em>{skinBoostersConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={skinBoostersConcern.intro}
      concernLayout="illustrated"
      concernTiles={[
        {
          title: "Crepey texture",
          copy: "A papery or uneven surface, without a wish for added volume.",
          topic: "texture",
        },
        {
          title: "Fine lines",
          copy: "Fine lines linked with dryness, rather than deeper folds.",
          topic: "lines",
          href: "/conditions/skin/lines-and-wrinkles",
        },
        {
          title: "Dull or dehydrated skin",
          copy: "A loss of radiance when hydration, not volume, is the concern.",
          topic: "dehydrated-cheek",
        },
      ]}
      concernNote={
        <p>
          Face, neck and hands can also be discussed. See{" "}
          <Link href="/conditions/midlife/menopause-skin-changes">menopause skin changes</Link>
          {" "}and{" "}
          <Link href="/conditions/skin/aged-hands">aged hands</Link>.
        </p>
      }
      howItWorks={{
        heading: (
          <>
            How skin boosters <em>work</em>
          </>
        ),
        paragraphs: [
          "Fillers add volume and structure. Skin boosters are used for hydration and skin quality, so they address different concerns.",
          "A course is planned after assessment. Maintenance can be discussed later.",
        ],
      }}
      pricing={{
        heading: (
          <>
            Skin booster <em>fees</em>
          </>
        ),
        intro:
          "The clinic offers a hyaluronic acid skin booster and polynucleotides. Which product is suitable is decided after assessment.",
        layout: "list",
        groups: [
          {
            title: "Hyaluronic acid",
            names: ["Hyaluronic acid skin booster"],
          },
          {
            title: "Polynucleotides",
            names: ["Polynucleotides, single session", "Polynucleotides, course of 3"],
          },
        ],
      }}
      feesLinkLabel="See skin booster fees"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A consultation assesses your skin and the treatment plan. Injections are given only if treatment is suitable.",
        },
        {
          number: "02",
          title: "On the day",
          body: "If treatment is suitable, small injections are placed across the planned area. Mild discomfort is usual, and numbing cream can be applied if needed.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: "Small bumps at injection points can last a few hours. Mild bruising is possible. Avoid make-up for 12 hours and strenuous exercise for 24 hours.",
        },
      ]}
      suitabilityHeading={
        <>
          Is this <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Skin boosters can help dehydrated or dull skin, fine lines from dryness, crepey texture, or a loss of radiance.",
        "They are not a substitute for filler when volume is the concern. Dr Inga confirms whether a hyaluronic acid booster or polynucleotides are appropriate after examining your skin.",
      ]}
      risksHeading="What to expect"
      risks={[
        "Small bumps at injection points can last a few hours. Mild bruising is possible. Aftercare includes avoiding make-up for 12 hours and strenuous exercise for 24 hours.",
        "Results and the interval between sessions are confirmed as part of the plan. Maintenance treatments can be discussed later.",
      ]}
      disclosures={[
        {
          title: "Aftercare",
          body: (
            <>
              <p>Avoid make-up for 12 hours and strenuous exercise for 24 hours.</p>
              <p>{skinBoostersData.faqs[1].a}</p>
            </>
          ),
        },
        {
          title: "Polynucleotides",
          body: <p>{skinBoostersData.faqs[3].a}</p>,
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/profhilo-vs-dermal-fillers", label: "Read about Profhilo and fillers" }}
    />
  );
}
