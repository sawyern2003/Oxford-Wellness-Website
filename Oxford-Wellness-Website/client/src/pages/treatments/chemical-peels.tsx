import TreatmentEditorialPage from "@/components/treatments/editorial/TreatmentEditorialPage";
import { chemicalPeelsData } from "@/data/treatments/chemical-peels";
import { chemicalPeelsConcern, STATIC_PORTRAIT_DISCLOSURE } from "@/data/treatments/editorialCopy";
import stillLife from "@/assets/treatments/peels-still-life.webp";
import portrait from "@/assets/treatments/chemical-peels-portrait.webp";
import room from "@/assets/treatments/consultation-room.webp";

export default function ChemicalPeelsPage() {
  return (
    <TreatmentEditorialPage
      data={chemicalPeelsData}
      layout="still-life"
      title="Chemical Peels"
      descriptor="Skin tone & texture"
      introduction={chemicalPeelsData.howItWorks.intro ?? chemicalPeelsData.metaDescription}
      stillLife={{
        src: stillLife,
        alt: "Watercolour of an amber bottle, ceramic dish, folded cloth and soft brush",
      }}
      portrait={{
        src: portrait,
        alt: "Watercolour portrait of a woman with dark hair and a sage blouse",
        caption: STATIC_PORTRAIT_DISCLOSURE,
      }}
      comparison="chemical-peels"
      facts={[]}
      concernHeading={
        <>
          {chemicalPeelsConcern.headingLead} <em>{chemicalPeelsConcern.headingEmphasis}</em>
        </>
      }
      concernIntro={chemicalPeelsConcern.intro}
      concernTiles={[
        {
          title: "Breakouts",
          copy: "Acne, congestion and marks left after spots",
          topic: "breakouts",
          href: "/conditions/skin/acne-scarring",
        },
        {
          title: "Uneven tone",
          copy: "Pigmentation and sun damage",
          topic: "tone",
          href: "/conditions/skin/pigmentation-and-sun-damage",
        },
        {
          title: "Skin texture",
          copy: "Rough patches or a dull complexion",
          topic: "texture",
        },
        {
          title: "Fine lines",
          copy: "Fine lines and wrinkles",
          topic: "lines",
          href: "/conditions/skin/lines-and-wrinkles",
        },
      ]}
      pricing={{
        heading: (
          <>
            Choosing <em>a peel</em>
          </>
        ),
        intro:
          "The clinic offers two medical-grade formulations. Fees are confirmed before treatment. Which peel is suitable, and what recovery to expect, is confirmed at consultation.",
      }}
      feesLinkLabel="Compare peel fees"
      visitHeading={
        <>
          Your <em>appointment</em>
        </>
      }
      visitSteps={[
        {
          number: "01",
          title: "Before your visit",
          body: "A skincare regimen is often recommended for two to four weeks beforehand. Avoid the sun, and do not peel tanned or sunburnt skin. If you have a history of cold sores, antiviral medication may be prescribed.",
        },
        {
          number: "02",
          title: "On the day",
          body: "Dr Inga assesses and cleanses the skin, then applies the peel. The time needed is confirmed at the appointment. You may feel tingling, warmth or mild stinging.",
        },
        {
          number: "03",
          title: "Afterwards",
          body: "Mild redness is common afterwards. Visible peeling varies by peel strength and skin type. Use SPF 50 and follow the aftercare you are given.",
        },
      ]}
      suitabilityHeading={
        <>
          Is a peel <em>right for you?</em>
        </>
      }
      suitabilityIntro={[
        "Chemical peels can be performed on most skin types, but certain skin tones and conditions require caution. Darker skin is more prone to post-inflammatory hyperpigmentation, so lighter peels and careful technique are essential.",
        "Peels are not suitable if you are pregnant or breastfeeding, if you have active cold sores or skin infections, if you have used oral retinoids recently, or if you have very sensitive or inflamed skin.",
      ]}
      risksHeading="Risks to discuss"
      risks={[
        "Chemical peels are generally safe when performed by an experienced practitioner, but risks exist. The most common complication is post-inflammatory hyperpigmentation, particularly in darker skin tones. Other risks include prolonged redness, infection, scarring and uneven peeling.",
      ]}
      disclosures={[
        {
          title: "Aftercare and recovery",
          body: (
            <>
              <ul>
                <li>Avoid sun exposure completely for at least two weeks, and use high-SPF sunscreen daily thereafter</li>
                <li>Keep the skin well moisturised with gentle, fragrance-free products</li>
                <li>Avoid harsh skincare, exfoliants, retinoids and active ingredients until your clinician advises otherwise</li>
                <li>Avoid picking or pulling at peeling skin</li>
                <li>Avoid hot showers, saunas, swimming pools and strenuous exercise for several days</li>
              </ul>
              <p>
                Peeling skin should never be picked or pulled. Let it shed naturally. Picking increases the risk of scarring and pigmentation.
              </p>
              <p>
                Results develop as the skin heals. A series of treatments often gives the best result. The number of peels and the interval between them are confirmed at consultation.
              </p>
            </>
          ),
        },
      ]}
      invitation={{ src: room, alt: "" }}
      journal={{ href: "/blog/chemical-peels-oxford", label: "Read the journal note" }}
    />
  );
}
