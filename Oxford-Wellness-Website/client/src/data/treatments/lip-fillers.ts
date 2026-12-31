import { TreatmentLandingPageData } from "@/components/treatments/TreatmentLandingPage";

export const lipFillersData: TreatmentLandingPageData = {
  slug: "lip-fillers-oxford",
  h1: "Lip Fillers in Oxford",
  title: "Lip Fillers Oxford | Natural Lip Enhancement | Expert Doctor",
  metaDescription: "Expert lip fillers in Oxford. Natural lip enhancement with hyaluronic acid. GMC doctor-led clinic. Subtle, beautiful results.",
  canonical: "https://www.theoxfordwellnessdoctor.com/treatments/lip-fillers-oxford",
  
  priceLabel: "Lip filler",
  priceValue: "£320",
  
  whoIsFor: {
    heading: "Who are lip fillers for?",
    items: [
      "Those wanting subtle volume and definition",
      "Lips that have lost fullness with age",
      "Asymmetric or uneven lips",
      "Fine vertical lip lines",
      "Those seeking a natural, balanced enhancement"
    ]
  },
  
  howItWorks: {
    heading: "How it works",
    intro: "Lip filler uses hyaluronic acid to add volume, shape, and hydration to the lips. Dr Inga Taganova uses a conservative approach focused on natural-looking results.",
    steps: [
      "Consultation to discuss your goals and assess lip anatomy.",
      "Topical anaesthetic cream applied. Treatment uses a fine needle or cannula. The time needed is confirmed at the appointment.",
      "Swelling and bruising are common afterwards. The result is reviewed as swelling settles."
    ],
    sessionsInfo: "Results typically last 6 to 12 months. Some patients return for top-ups; others prefer to let the filler gradually dissolve and reassess."
  },
  
  downtime: {
    heading: "Downtime",
    description: "Swelling and bruising are common afterwards. Avoid strenuous exercise, alcohol, and excessive heat for 24 hours. The result is reviewed as swelling settles."
  },
  
  trust: {
    heading: "Why choose The Oxford Wellness Doctor",
    items: [
      "Doctor-led clinic: all treatments performed by Dr Inga Taganova, a GMC-registered GP",
      "Located at Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ",
      "Over 30 years of medical experience",
      "Conservative, natural-looking approach, no overfilled or unnatural results",
      "Premium, fully reversible hyaluronic acid fillers"
    ]
  },
  
  faqs: [
    {
      q: "Will my lips look natural?",
      a: "Yes. Dr Inga Taganova's philosophy is that the best results are subtle and balanced. She uses a conservative approach focused on enhancing your natural lip shape rather than creating an overfilled appearance."
    },
    {
      q: "Does lip filler hurt?",
      a: "A topical anaesthetic cream is applied before treatment, and the filler products contain lidocaine (a local anaesthetic). Most patients report only mild discomfort during the procedure."
    },
    {
      q: "How long do lip fillers last?",
      a: "Lip filler typically lasts 6 to 12 months. The lips are a mobile area with high blood flow, so filler breaks down more quickly here than in other areas of the face."
    },
    {
      q: "Can lip filler be dissolved?",
      a: "Hyaluronic acid lip filler can be dissolved with a dissolving treatment if needed. Dissolving is assessed separately and does not restore a previous appearance."
    },
    {
      q: "What if I don't like the result?",
      a: "Hyaluronic acid filler is fully reversible. If you're unhappy with the result, it can be dissolved. However, Dr Inga Taganova's conservative approach minimises this risk by building volume gradually."
    }
  ],
  
  pricing: [
    { name: "Lip filler, 0.7ml", price: "£320" }
  ],
  
  consultation: {
    name: "Aesthetic & Skin Consultation (45 min)",
    price: "£75"
  },
  
  procedureSchema: {
    name: "Lip Fillers Oxford",
    description: "Hyaluronic acid lip filler injections for natural lip enhancement. Delivered by GMC-registered Dr Inga Taganova in Oxford.",
    bodyLocation: "Lips"
  }
};
