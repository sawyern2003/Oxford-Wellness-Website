import typeWomensHealth from "@/assets/treatments/type-womens-health.jpg";
import typeAntiWrinkle from "@/assets/treatments/type-anti-wrinkle.jpg";
import typeFillers from "@/assets/treatments/type-fillers.jpg";
import typeRejuvenation from "@/assets/treatments/type-rejuvenation.jpg";
import typeWeightBody from "@/assets/treatments/type-weight-body.jpg";
import typeSkinBoosters from "@/assets/treatments/type-skin-boosters.jpg";
import menuMorpheus8 from "@/assets/treatments/menu-morpheus8.jpg";
import menuSkincarePortrait from "@/assets/treatments/menu-skincare-portrait.jpg";
import menuSkinAesthetics from "@/assets/treatments/menu-skin-aesthetics.jpg";
import menuWeightBody from "@/assets/treatments/menu-weight-body.jpg";
import menuWeightScale from "@/assets/treatments/menu-weight-scale.jpg";
import menuWomensFigure from "@/assets/treatments/menu-womens-health-figure.jpg";
import menuWomensHealth from "@/assets/treatments/menu-womens-health.jpg";
import skinMorpheus8 from "@/assets/treatments/skin-morpheus8.jpg";
import journeyBotanical from "@/assets/journey-botanical.png";
import journeyDoorway from "@/assets/journey-doorway.png";
import journeyLine from "@/assets/journey-line.png";
import journeyNotebook from "@/assets/journey-notebook.png";
import journeyTeacups from "@/assets/journey-teacups.png";
import womensWellness from "@/assets/womens-wellness.png";
import medicalAesthetics from "@/assets/medical-aesthetics.png";
import regenerativeMedicine from "@/assets/regenerative-medicine.png";
import lifestyleCalmBlue from "@/assets/lifestyle-calm-blue.png";
import lifestyleEasePortrait from "@/assets/lifestyle-ease-portrait.png";
import lifestyleWindowChair from "@/assets/lifestyle-window-chair.jpg";
import lifestyleReadingNook from "@/assets/lifestyle-reading-nook.png";
import lifestylePortraitWarm from "@/assets/lifestyle-portrait-warm.png";
import lifestyleKitchenMorning from "@/assets/lifestyle-kitchen-morning.png";
import blogMenopauseSkin from "@/assets/blog/menopause-skin-changes-oestrogen.png";
import blogAntiWrinkle from "@/assets/blog/anti-wrinkle-first-time-guide.png";
import blogOver50 from "@/assets/blog/aesthetic-treatments-over-50.png";

export type ConcernLink = {
  label: string;
  href: string;
};

export type ConcernFaq = {
  q: string;
  a: string;
};

export type ConcernPageData = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  intro: string;
  signsHeading: string;
  signs: string[];
  consultationHeading: string;
  consultationBody: string[];
  relatedHeading: string;
  related: ConcernLink[];
  faqs: ConcernFaq[];
  cardImage?: string | null;
  cardAlt?: string;
  cardWidth?: number;
  cardHeight?: number;
};

const CARD_W = 600;
const CARD_H = 800;

export const concernsHubIntro =
  "Many people arrive with a symptom rather than a treatment name. This guide gathers common concerns and shows how a consultation with Dr Inga Taganova, GP, can help you make sense of what you are noticing.";

export const concerns: ConcernPageData[] = [
  {
    slug: "hot-flushes-night-sweats",
    name: "Hot flushes and night sweats",
    title: "Hot Flushes and Night Sweats | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led help for hot flushes and night sweats in Oxford. How a consultation with Dr Inga Taganova, GP, can clarify midlife change and next steps.",
    intro:
      "Sudden heat, flushed skin and night sweats that break sleep are among the most familiar midlife changes. They can feel disruptive at work, at home and overnight. A calm, doctor-led consultation helps you understand what may be driving them and which options are worth considering.",
    signsHeading: "Common signs",
    signs: [
      "Sudden waves of heat in the face, neck or chest",
      "Flushing that comes with or without sweating",
      "Night sweats that wake you or soak bedding",
      "Feeling unsettled or anxious as a flush begins",
      "Broken sleep that leaves you tired the next day",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, takes a careful history of your symptoms, cycle changes and wider health. The aim is to understand the pattern, rule in or out other contributors, and discuss options that fit your preferences and medical background.",
      "Nothing is decided in advance of that conversation. You leave with a clearer picture of what is happening and a plan you have agreed together.",
    ],
    relatedHeading: "Related consultations",
    related: [
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
      { label: "Perimenopause consultation", href: "/perimenopause-oxford" },
      { label: "Women's health consultation", href: "/womens-health-oxford" },
    ],
    faqs: [
      {
        q: "Are hot flushes always menopause?",
        a: "They are common in perimenopause and menopause, but other factors can contribute. A consultation looks at the whole picture rather than assuming a single cause.",
      },
      {
        q: "Can night sweats affect my daytime energy?",
        a: "Yes. Broken sleep often shows up as fatigue, irritability or difficulty concentrating the next day. Addressing night sweats and sleep together is often useful.",
      },
      {
        q: "Do I need a treatment on the first visit?",
        a: "No. The first appointment is for assessment and discussion. Any next steps are agreed with you afterwards.",
      },
    ],
    cardImage: typeWomensHealth,
    cardAlt: "Watercolour of an olive branch and blossom",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "sleep",
    name: "Sleep",
    title: "Sleep Concerns in Midlife | The Oxford Wellness Doctor",
    metaDescription:
      "Support for midlife sleep change in Oxford. Learn how a consultation with Dr Inga Taganova, GP, explores night sweats, waking and daytime fatigue.",
    intro:
      "Sleep often shifts in midlife. You may fall asleep easily and wake at 3am, or struggle to settle because of night sweats or a busy mind. When rest is fragmented, everything else feels harder. A consultation gives space to untangle what is disrupting sleep and what may help.",
    signsHeading: "Common signs",
    signs: [
      "Difficulty falling or staying asleep",
      "Waking hot or sweaty during the night",
      "Early morning waking with a racing mind",
      "Daytime fatigue or reliance on caffeine",
      "Irritability or low mood linked to poor rest",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, looks at sleep alongside hormones, stress, alcohol, screens and other health factors. The consultation is practical and specific to your pattern of nights.",
      "You may leave with lifestyle guidance, a plan for further review, or discussion of clinic options that relate to the underlying drivers of poor sleep.",
    ],
    relatedHeading: "Related consultations",
    related: [
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
      { label: "Perimenopause consultation", href: "/perimenopause-oxford" },
      { label: "Longevity consultation", href: "/longevity-medicine-oxford" },
    ],
    faqs: [
      {
        q: "Is midlife insomnia always hormonal?",
        a: "Hormonal change is a common contributor, but sleep is also shaped by stress, caffeine, alcohol, pain and routine. A consultation considers those factors together.",
      },
      {
        q: "Should I track my sleep before I come?",
        a: "A simple note of bedtimes, waking and night sweats for a week or two can be helpful, but it is not required.",
      },
      {
        q: "Will I be offered a quick fix?",
        a: "The focus is on understanding your sleep and agreeing realistic next steps. There is no pressure toward a particular treatment.",
      },
    ],
    cardImage: lifestyleReadingNook,
    cardAlt: "Quiet reading nook in soft light",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "low-libido",
    name: "Low libido",
    title: "Low Libido in Midlife | The Oxford Wellness Doctor",
    metaDescription:
      "Confidential help for low libido in midlife. How a consultation with Dr Inga Taganova, GP, explores desire, comfort and related changes in Oxford.",
    intro:
      "A change in desire can feel lonely to talk about, yet it is common in midlife. Low libido may sit alongside dryness, discomfort, fatigue or relationship strain. A confidential consultation gives you room to describe what has changed without rush or judgement.",
    signsHeading: "Common signs",
    signs: [
      "Less interest in sex than before",
      "Desire that feels distant or effortful",
      "Avoiding intimacy because of discomfort",
      "Feeling disconnected from your body",
      "Worry about what the change means for your relationship",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, explores desire in the context of hormones, sleep, mood, intimate comfort and life load. The conversation is private and paced to what you want to share.",
      "Where physical comfort is part of the picture, related clinic options can be discussed. Any treatment is considered only after assessment.",
    ],
    relatedHeading: "Related consultations and treatments",
    related: [
      { label: "Intimate health consultation", href: "/sexual-wellness-oxford" },
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
      { label: "Forma V", href: "/treatments/votiva-forma-v-oxford" },
    ],
    faqs: [
      {
        q: "Is low libido a normal part of ageing?",
        a: "Desire can change for many reasons in midlife. It is common, and it is also something you can discuss and address if it matters to you.",
      },
      {
        q: "Do I need to bring my partner?",
        a: "No. Most people attend alone. You can bring someone if you prefer.",
      },
      {
        q: "What if the issue is mainly discomfort?",
        a: "That is important to say. Intimate comfort and desire often interact, and the consultation can look at both.",
      },
    ],
    cardImage: lifestyleWindowChair,
    cardAlt: "Quiet corner by a window",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "vaginal-dryness",
    name: "Vaginal dryness",
    title: "Vaginal Dryness | The Oxford Wellness Doctor",
    metaDescription:
      "Confidential care for vaginal dryness in Oxford. How a consultation with Dr Inga Taganova, GP, assesses comfort and discusses suitable next steps.",
    intro:
      "Vaginal dryness and related discomfort can make everyday life and intimacy harder. Many women wait a long time before seeking help. A private consultation with Dr Inga Taganova, GP, focuses on what you are noticing and which approaches may restore comfort.",
    signsHeading: "Common signs",
    signs: [
      "Dryness, burning or irritation",
      "Discomfort during intimacy",
      "A feeling of fragility or tightness",
      "Recurrent irritation that does not settle",
      "Avoiding activities that used to feel easy",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "The consultation is confidential and practical. Dr Inga assesses symptoms, timing and any related midlife changes, then discusses options that may include supportive care in clinic where suitable.",
      "Procedures such as Forma V or Neauvia N Rose are only considered after assessment. Suitability is never assumed from a webpage.",
    ],
    relatedHeading: "Related consultations and treatments",
    related: [
      { label: "Intimate health consultation", href: "/sexual-wellness-oxford" },
      { label: "Forma V", href: "/treatments/votiva-forma-v-oxford" },
      { label: "Neauvia N Rose", href: "/treatments/neauvia-n-rose-intimate-rejuvenation-oxford" },
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
    ],
    faqs: [
      {
        q: "Is vaginal dryness only a menopause issue?",
        a: "It is common around menopause, but it can appear earlier or for other reasons. A consultation looks at your individual history.",
      },
      {
        q: "Will I need an examination?",
        a: "Sometimes an examination helps. It is discussed first and only proceeds with your consent.",
      },
      {
        q: "How soon might I notice a difference?",
        a: "That depends on the approach agreed. Dr Inga will explain what is realistic for your situation.",
      },
    ],
    cardImage: lifestyleCalmBlue,
    cardAlt: "Soft blue calm interior",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "brain-fog",
    name: "Brain fog",
    title: "Brain Fog in Midlife | The Oxford Wellness Doctor",
    metaDescription:
      "Help for midlife brain fog in Oxford. How a consultation with Dr Inga Taganova, GP, explores concentration, memory lapses and related symptoms.",
    intro:
      "Brain fog can feel unsettling: misplaced words, lost threads in meetings, a sense that thinking takes more effort. In midlife it often arrives with sleep change, hot flushes or fatigue. A consultation helps separate what is common from what needs a closer look.",
    signsHeading: "Common signs",
    signs: [
      "Difficulty finding words or finishing thoughts",
      "Short-term memory lapses that feel new",
      "Trouble concentrating for sustained periods",
      "Mental fatigue by mid-afternoon",
      "Worry that something more serious is wrong",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews cognitive symptoms alongside sleep, mood, cycle change and general health. The aim is a clear, grounded explanation and a plan that matches what you are experiencing.",
      "Where further review is needed, that is discussed openly. Where midlife change is the likely driver, you leave with practical next steps.",
    ],
    relatedHeading: "Related consultations",
    related: [
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
      { label: "Perimenopause consultation", href: "/perimenopause-oxford" },
      { label: "Women's health consultation", href: "/womens-health-oxford" },
      { label: "Longevity consultation", href: "/longevity-medicine-oxford" },
    ],
    faqs: [
      {
        q: "Does brain fog mean I am developing dementia?",
        a: "In midlife, concentration change is often linked to sleep and hormonal transition. A consultation helps place your symptoms in context and advise if further assessment is needed.",
      },
      {
        q: "Can improving sleep help my thinking?",
        a: "Often yes. Sleep and cognitive clarity are closely linked, which is why both are considered together.",
      },
      {
        q: "What should I bring to the appointment?",
        a: "A brief note of when symptoms started and what makes them better or worse is useful. Bring any recent test results if you have them.",
      },
    ],
    cardImage: lifestyleEasePortrait,
    cardAlt: "Calm portrait in soft natural light",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "weight-changes-midlife",
    name: "Weight changes in midlife",
    title: "Weight Changes in Midlife | The Oxford Wellness Doctor",
    metaDescription:
      "In-person advice for midlife weight changes in Oxford. A consultation with Dr Inga Taganova, GP, focused on understanding change without blood tests or diagnosis.",
    intro:
      "Many women notice weight redistribute in midlife even when habits have barely changed. Clothes fit differently. Energy dips. The conversation around weight can feel loaded. An in-person consultation offers measured advice for understanding what you are seeing.",
    signsHeading: "Common signs",
    signs: [
      "Weight gain around the middle despite similar habits",
      "Clothes fitting differently across the torso",
      "Slower recovery after exercise",
      "Frustration that previous approaches no longer work",
      "A sense that body composition has shifted with midlife",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "This is an in-person advice consultation with Dr Inga Taganova, GP. It focuses on listening to your history, discussing midlife body change, and practical advice that fits your day-to-day life.",
      "There are no blood tests and no diagnosis in this appointment. It is advice only. If other clinic pathways may be relevant later, that can be discussed without pressure.",
    ],
    relatedHeading: "Related consultations",
    related: [
      { label: "Women's health consultation", href: "/womens-health-oxford" },
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
      { label: "Longevity consultation", href: "/longevity-medicine-oxford" },
      { label: "Personalised treatment plans", href: "/personalised-treatment-plans" },
    ],
    faqs: [
      {
        q: "Is this a weight-loss programme?",
        a: "No. It is an in-person advice consultation about midlife weight change. It does not include blood tests or diagnosis.",
      },
      {
        q: "Why do habits that worked before stop working?",
        a: "Sleep, stress, muscle mass and hormonal transition all influence how the body holds weight. The consultation explores those connections in plain language.",
      },
      {
        q: "Will I be weighed or measured?",
        a: "Only if you want to be, and only as part of a conversation you are comfortable with. The focus is advice, not a target.",
      },
    ],
    cardImage: typeWeightBody,
    cardAlt: "Watercolour of an olive branch",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "fatigue",
    name: "Fatigue",
    title: "Fatigue in Midlife | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led help for midlife fatigue in Oxford. How a consultation with Dr Inga Taganova, GP, explores energy, sleep and related women's health concerns.",
    intro:
      "Midlife fatigue is more than a busy week. It can feel like a deep drain that rest does not fix. When energy falls away, work, family and exercise all suffer. A consultation looks for patterns across sleep, hormones, mood and daily load.",
    signsHeading: "Common signs",
    signs: [
      "Persistent tiredness despite reasonable sleep opportunity",
      "Afternoon crashes that feel out of proportion",
      "Needing more recovery after ordinary days",
      "Low motivation linked to physical exhaustion",
      "Fatigue that arrived with other midlife changes",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, takes a structured history of your energy, sleep, cycle and wider health. The goal is to understand contributors you can act on and to identify when further review is wise.",
      "You leave with a clearer explanation and agreed next steps, which may include lifestyle guidance or related clinic consultations.",
    ],
    relatedHeading: "Related consultations",
    related: [
      { label: "Women's health consultation", href: "/womens-health-oxford" },
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
      { label: "Perimenopause consultation", href: "/perimenopause-oxford" },
      { label: "Vitamin B12 injection", href: "/treatments/vitamin-b12-injection-oxford" },
    ],
    faqs: [
      {
        q: "When is fatigue a reason to seek medical advice?",
        a: "If tiredness is new, persistent or affecting daily life, it is worth a review. A consultation helps decide what can be addressed in clinic and what needs wider investigation.",
      },
      {
        q: "Can poor sleep alone explain my fatigue?",
        a: "It often plays a large part, but it is rarely the only factor. Looking at sleep, hormones and daily demands together is usually more useful.",
      },
      {
        q: "Will I leave with a long list of supplements?",
        a: "Not as a default. Recommendations are specific to your history and kept proportionate.",
      },
    ],
    cardImage: lifestyleKitchenMorning,
    cardAlt: "Quiet morning light in a kitchen",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "menopause-skin-changes",
    name: "Menopause skin changes",
    title: "Menopause Skin Changes | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led care for menopause skin changes in Oxford. Dryness, dullness and midlife texture change with Dr Inga Taganova, GP.",
    intro:
      "Skin often tells the story of midlife: dryness, dullness, fine texture change, a face that looks more tired than you feel. These shifts are common and treatable with a careful plan. A consultation connects what you see in the mirror with what is happening hormonally and practically.",
    signsHeading: "Common signs",
    signs: [
      "Dryness or tightness that skincare alone does not settle",
      "Dullness or loss of glow",
      "Finer creasing and changes in firmness",
      "Uneven tone or new sensitivity",
      "A sense that your usual routine no longer works",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, assesses skin change in the context of menopause and your wider health. You discuss what bothers you most and which clinic approaches may suit, from skin quality treatments to a broader menopause review.",
      "Any procedure is considered after assessment. The plan stays proportionate to your goals.",
    ],
    relatedHeading: "Related consultations and treatments",
    related: [
      { label: "Menopause and skin", href: "/menopause-skin" },
      { label: "Skin clinic", href: "/skin-clinic-oxford" },
      { label: "Profhilo", href: "/treatments/profhilo-oxford" },
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
    ],
    faqs: [
      {
        q: "Why does midlife change the skin so noticeably?",
        a: "Collagen, oil production and hydration all shift with hormonal transition. That shows up as dryness, dullness and changes in firmness.",
      },
      {
        q: "Do I need a full aesthetics plan?",
        a: "Not necessarily. Some people need skincare guidance and a single supportive treatment. Others prefer a wider plan. The consultation decides with you.",
      },
      {
        q: "Can skin changes improve without injectables?",
        a: "Often yes. Routine, peels and energy-based treatments can help. Injectables are discussed only when they may add something useful.",
      },
    ],
    cardImage: blogMenopauseSkin,
    cardAlt: "Editorial illustration of midlife skin change",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "lines-and-wrinkles",
    name: "Lines and wrinkles",
    title: "Lines and Wrinkles | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led care for forehead lines, frown lines and crow's feet in Oxford with Dr Inga Taganova, GP.",
    intro:
      "Expression lines around the forehead, brows and eyes can make the face look more tired than you feel. A consultation looks at what is driving the lines and which clinic options may soften them, without changing how you look to yourself.",
    signsHeading: "Common signs",
    signs: [
      "Forehead lines that stay visible at rest",
      "Frown lines between the brows",
      "Crow's feet that deepen with smiling",
      "A tired look even after good sleep",
      "Makeup settling into fine creases",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, assesses expression patterns, skin quality and your goals. Treatment is discussed only after that conversation.",
      "Options may include clinic injectables, Forma, peels or Morpheus8 where suitable. Nothing is assumed from a webpage.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Lines and wrinkles", href: "/treatments/anti-wrinkle-injections-oxford" },
      { label: "Forma", href: "/treatments/forma-facelift-oxford" },
      { label: "Chemical peels", href: "/treatments/chemical-peels-oxford" },
      { label: "Morpheus8", href: "/treatments/morpheus8-oxford" },
    ],
    faqs: [
      {
        q: "Will I look frozen?",
        a: "The aim is a rested, natural look. Dosing and placement are conservative and agreed with you.",
      },
      {
        q: "How soon will I see a change?",
        a: "That depends on the approach. Dr Inga will explain realistic timing for any option discussed.",
      },
    ],
    cardImage: typeAntiWrinkle,
    cardAlt: "Watercolour of a blue flax flower and fern",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "volume-loss",
    name: "Volume loss",
    title: "Facial Volume Loss | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led care for facial volume loss in Oxford. Dermal fillers and lip fillers discussed after assessment with Dr Inga Taganova, GP.",
    intro:
      "Cheeks, temples or lips can lose fullness with midlife change. The face may look flatter or more hollow. A consultation explores where volume has shifted and whether hyaluronic acid fillers may help restore balance.",
    signsHeading: "Common signs",
    signs: [
      "Flattening through the cheeks or mid-face",
      "Hollows under the eyes or at the temples",
      "Lips that look thinner than before",
      "Shadows that make the face look tired",
      "A sense that facial proportions have shifted",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews facial structure, skin quality and your preferences. Fillers are medical devices that require careful placement.",
      "Any treatment is considered only after assessment. The plan stays proportionate to your goals.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Dermal fillers", href: "/treatments/dermal-fillers-oxford" },
      { label: "Lip fillers", href: "/treatments/lip-fillers-oxford" },
    ],
    faqs: [
      {
        q: "Will fillers change my face shape dramatically?",
        a: "The approach here is conservative. The aim is balance and a natural look, not a different face.",
      },
      {
        q: "How long do results last?",
        a: "Duration varies by product and area. Dr Inga will explain what is realistic for you.",
      },
    ],
    cardImage: typeFillers,
    cardAlt: "Watercolour of a dusty-rose peony",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "pigmentation-and-sun-damage",
    name: "Pigmentation and sun damage",
    title: "Pigmentation and Sun Damage | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led care for pigmentation and sun-related skin change in Oxford with Lumecca IPL and chemical peels.",
    intro:
      "Uneven tone, freckling and sun-related marks can build over years. A consultation assesses what is safe to treat and which approaches may even the skin surface.",
    signsHeading: "Common signs",
    signs: [
      "Brown or darker patches on the face or chest",
      "Freckling that has become more noticeable",
      "Uneven tone after sun exposure",
      "Dullness linked to surface pigment",
      "Makeup that cannot quite even the skin",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, examines the type of pigment and your skin history. Some marks respond better to light-based treatment; others to peels.",
      "Suitability, downtime and a realistic plan are discussed before any procedure.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Lumecca IPL", href: "/treatments/lumecca-ipl-oxford" },
      { label: "Chemical peels", href: "/treatments/chemical-peels-oxford" },
    ],
    faqs: [
      {
        q: "Can all pigmentation be cleared?",
        a: "Not always. Some pigment is deeper or mixed. A consultation sets honest expectations.",
      },
      {
        q: "Do I need sun protection afterwards?",
        a: "Yes. Protecting the skin from further sun is part of keeping results.",
      },
    ],
    cardImage: blogOver50,
    cardAlt: "Editorial skin care illustration",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "rosacea-and-redness",
    name: "Rosacea and redness",
    title: "Rosacea and Redness | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led assessment of facial redness and rosacea concerns in Oxford. Lumecca IPL discussed after consultation.",
    intro:
      "Persistent redness, flushing or visible vessels can be frustrating and hard to cover. A consultation looks at triggers, skin sensitivity and whether clinic light-based treatment may help.",
    signsHeading: "Common signs",
    signs: [
      "Persistent redness across the cheeks or nose",
      "Flushing that lasts longer than it used to",
      "Visible small vessels on the face",
      "Skin that feels hot or reactive",
      "Makeup that sits poorly over redness",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews your history, triggers and skin type. Lumecca IPL may be discussed where clinically suitable.",
      "Not every redness pattern is treated the same way. The consultation decides what is appropriate for you.",
    ],
    relatedHeading: "Related treatments",
    related: [{ label: "Lumecca IPL", href: "/treatments/lumecca-ipl-oxford" }],
    faqs: [
      {
        q: "Is this a diagnosis of rosacea?",
        a: "A consultation assesses your pattern. Formal diagnosis and ongoing medical care may involve your usual GP where needed.",
      },
      {
        q: "Will one treatment settle redness?",
        a: "Some people need a course. Dr Inga will explain what is realistic after seeing your skin.",
      },
    ],
    cardImage: menuSkincarePortrait,
    cardAlt: "Watercolour portrait with eyes closed",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "acne-scarring",
    name: "Acne scarring",
    title: "Acne Scarring | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led care for acne scarring in Oxford. Morpheus8 and chemical peels discussed after assessment.",
    intro:
      "Texture left by past acne can linger long after spots settle. A consultation assesses scar type and which clinic approaches may soften the surface.",
    signsHeading: "Common signs",
    signs: [
      "Pitted or uneven texture on the cheeks or temples",
      "Shallow depressions that catch the light",
      "Rough patches where acne used to sit",
      "Makeup that highlights texture",
      "A sense that the skin never fully smoothed",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews scar type, skin tone and downtime tolerance. Morpheus8 or peels may be discussed where suitable.",
      "Improvement is usually gradual. Expectations are set clearly before any course begins.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Morpheus8", href: "/treatments/morpheus8-oxford" },
      { label: "Chemical peels", href: "/treatments/chemical-peels-oxford" },
    ],
    faqs: [
      {
        q: "Can scars be removed completely?",
        a: "Complete removal is uncommon. The aim is softer texture and a more even surface.",
      },
      {
        q: "Is there downtime?",
        a: "Energy-based treatments and peels can involve short recovery. This is explained before you decide.",
      },
    ],
    cardImage: menuMorpheus8,
    cardAlt: "Morpheus8 treatment illustration",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "sagging-skin",
    name: "Sagging skin",
    title: "Sagging Skin | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led care for facial skin laxity in Oxford. Morpheus8, Forma and Profhilo discussed after consultation.",
    intro:
      "Loss of firmness along the jaw, cheeks or neck is a common midlife concern. A consultation looks at skin quality and which non-surgical options may support firmness.",
    signsHeading: "Common signs",
    signs: [
      "Softer definition along the jawline",
      "Crepey texture on the lower face or neck",
      "Cheeks that feel less lifted",
      "Skin that looks tired rather than simply lined",
      "A wish for firmer skin without surgery",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, assesses laxity, skin thickness and your goals. Morpheus8, Forma or Profhilo may be discussed where suitable.",
      "Results build over weeks to months. The plan stays realistic and proportionate.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Morpheus8", href: "/treatments/morpheus8-oxford" },
      { label: "Forma", href: "/treatments/forma-facelift-oxford" },
      { label: "Profhilo", href: "/treatments/profhilo-oxford" },
    ],
    faqs: [
      {
        q: "Is this a facelift alternative?",
        a: "These are non-surgical options. They can support firmness but do not replace surgery for advanced laxity.",
      },
      {
        q: "How many sessions might I need?",
        a: "That depends on the treatment and your starting point. A course is often discussed at consultation.",
      },
    ],
    cardImage: typeRejuvenation,
    cardAlt: "Watercolour of olive leaves and a blush flower",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "bladder-leaks",
    name: "Bladder leaks",
    title: "Bladder Leaks | The Oxford Wellness Doctor",
    metaDescription:
      "Confidential consultation for bladder leaks and related intimate concerns in Oxford with Dr Inga Taganova, GP.",
    intro:
      "Leaks with coughing, laughing or exercise can be difficult to talk about, yet they are common. A confidential consultation explores what you are noticing and which clinic pathways may be worth considering after assessment.",
    signsHeading: "Common signs",
    signs: [
      "Leaks when coughing, sneezing or laughing",
      "Urgency that is hard to ignore",
      "Avoiding exercise for fear of leaks",
      "Needing pads for everyday confidence",
      "Related changes in intimate comfort",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, takes a careful, private history. The aim is understanding, not pressure toward a particular procedure.",
      "Where Forma V or related intimate care may be relevant, that is discussed only after assessment. Suitability is never assumed online.",
    ],
    relatedHeading: "Related consultations and treatments",
    related: [
      { label: "Intimate health consultation", href: "/sexual-wellness-oxford" },
      { label: "Forma V", href: "/treatments/votiva-forma-v-oxford" },
    ],
    faqs: [
      {
        q: "Is this something I just have to live with?",
        a: "Not necessarily. Many people find it helpful to discuss symptoms and options in a calm clinical setting.",
      },
      {
        q: "Will I need an examination?",
        a: "Sometimes it helps. It is discussed first and only proceeds with your consent.",
      },
    ],
    cardImage: lifestyleCalmBlue,
    cardAlt: "Soft blue calm interior",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "vaginal-laxity",
    name: "Vaginal laxity",
    title: "Vaginal Laxity | The Oxford Wellness Doctor",
    metaDescription:
      "Confidential care for vaginal laxity concerns in Oxford. Forma V, Neauvia N Rose and intimate consultation after assessment.",
    intro:
      "A feeling of looseness or reduced support can follow birth, midlife change or both. A private consultation explores your symptoms and which clinic options may be suitable after careful assessment.",
    signsHeading: "Common signs",
    signs: [
      "A sense of reduced support or tone",
      "Change in sensation during intimacy",
      "Related dryness or discomfort",
      "Symptoms that began after birth or midlife",
      "Wanting a confidential medical conversation",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, listens to your history and discusses what may be contributing. Forma V or Neauvia N Rose are considered only when clinically appropriate.",
      "You leave with a clear explanation and agreed next steps, without pressure.",
    ],
    relatedHeading: "Related consultations and treatments",
    related: [
      { label: "Forma V", href: "/treatments/votiva-forma-v-oxford" },
      { label: "Neauvia N Rose", href: "/treatments/neauvia-n-rose-intimate-rejuvenation-oxford" },
      { label: "Intimate health consultation", href: "/sexual-wellness-oxford" },
    ],
    faqs: [
      {
        q: "Is a procedure always needed?",
        a: "No. Some people need advice and supportive care first. Procedures are only discussed when they may help.",
      },
      {
        q: "Is the consultation private?",
        a: "Yes. Appointments are confidential and paced to what you want to share.",
      },
    ],
    cardImage: typeFillers,
    cardAlt: "Watercolour of a dusty-rose peony",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "painful-sex",
    name: "Painful sex",
    title: "Painful Sex | The Oxford Wellness Doctor",
    metaDescription:
      "Confidential help for painful sex in Oxford. Intimate health consultation, Forma V and Neauvia N Rose after assessment.",
    intro:
      "Pain during intimacy can affect relationships, confidence and daily wellbeing. A confidential consultation focuses on what you are experiencing and which approaches may restore comfort.",
    signsHeading: "Common signs",
    signs: [
      "Pain or burning with penetration",
      "Dryness that makes intimacy difficult",
      "Avoiding sex because of discomfort",
      "Tightness or fragility that feels new",
      "Worry about what the change means",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, takes a private, practical history. Related options such as Forma V or Neauvia N Rose are discussed only after assessment.",
      "The goal is comfort and clarity, with a plan you agree together.",
    ],
    relatedHeading: "Related consultations and treatments",
    related: [
      { label: "Intimate health consultation", href: "/sexual-wellness-oxford" },
      { label: "Forma V", href: "/treatments/votiva-forma-v-oxford" },
      { label: "Neauvia N Rose", href: "/treatments/neauvia-n-rose-intimate-rejuvenation-oxford" },
    ],
    faqs: [
      {
        q: "Is painful sex a menopause issue?",
        a: "It is common around menopause, but it can have other causes. A consultation looks at your individual history.",
      },
      {
        q: "Do I need to bring my partner?",
        a: "No. Most people attend alone.",
      },
    ],
    cardImage: lifestyleWindowChair,
    cardAlt: "Quiet corner by a window",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "cellulite",
    name: "Cellulite",
    title: "Cellulite | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led assessment of cellulite concerns in Oxford. InMode FX discussed after consultation with Dr Inga Taganova, GP.",
    intro:
      "Dimpled texture on the thighs or buttocks is common and often stubborn. A consultation assesses the skin surface and whether InMode FX may help improve the look of cellulite.",
    signsHeading: "Common signs",
    signs: [
      "Dimpled texture on thighs or buttocks",
      "Uneven surface that shows in certain light",
      "Texture that persists despite exercise",
      "Self-consciousness in fitted clothing",
      "Wanting a non-surgical clinic option",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews the area, skin quality and your goals. InMode FX may be discussed where suitable.",
      "Improvement varies. Honest expectations are set before any course begins.",
    ],
    relatedHeading: "Related treatments",
    related: [{ label: "InMode FX", href: "/treatments/inmode-fx-skin-tightening-oxford" }],
    faqs: [
      {
        q: "Can cellulite be cleared completely?",
        a: "Complete clearance is uncommon. The aim is a smoother surface appearance where treatment is suitable.",
      },
      {
        q: "How many sessions might I need?",
        a: "A course is often discussed. Dr Inga will advise after seeing the area.",
      },
    ],
    cardImage: typeWeightBody,
    cardAlt: "Watercolour of an olive branch",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "loose-skin-body",
    name: "Loose skin on the body",
    title: "Loose Skin on the Body | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led care for body skin laxity in Oxford. Forma Plus and InMode FX discussed after consultation.",
    intro:
      "Skin on the abdomen, arms or other areas can feel less firm after weight change, birth or midlife. A consultation looks at which non-surgical options may support firmness.",
    signsHeading: "Common signs",
    signs: [
      "Softer skin on the abdomen or arms",
      "Crepey texture that bothers you in clothing",
      "Change after pregnancy or weight shift",
      "Wanting firmer skin without surgery",
      "Uneven firmness across an area",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, assesses the area and discusses Forma Plus or InMode FX where suitable.",
      "Results build gradually. The plan stays realistic for your starting point.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Forma Plus", href: "/treatments/forma-plus-body-contouring-oxford" },
      { label: "InMode FX", href: "/treatments/inmode-fx-skin-tightening-oxford" },
    ],
    faqs: [
      {
        q: "Is this a surgical alternative?",
        a: "These are non-surgical options. They support firmness but do not replace surgery for significant excess skin.",
      },
      {
        q: "Which areas can be treated?",
        a: "Common areas include the abdomen and arms. Suitability is confirmed at consultation.",
      },
    ],
    cardImage: typeWeightBody,
    cardAlt: "Watercolour of an olive branch",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "excessive-sweating",
    name: "Excessive sweating",
    title: "Excessive Sweating | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led underarm sweating treatment in Oxford with Dr Inga Taganova, GP, after clinical assessment.",
    intro:
      "Underarm sweating that soaks clothes or limits daily life can be exhausting. A consultation assesses whether clinic treatment of the underarms may be suitable for you.",
    signsHeading: "Common signs",
    signs: [
      "Underarm sweating that soaks clothing",
      "Needing to change shirts during the day",
      "Avoiding colours or fabrics that show marks",
      "Sweating out of proportion to temperature",
      "Self-consciousness in meetings or social settings",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews your history and examines suitability for underarm treatment.",
      "Treatment proceeds only when it is clinically appropriate and you have agreed the plan.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Excessive sweating treatment", href: "/treatments/excessive-sweating-treatment-oxford" },
    ],
    faqs: [
      {
        q: "Is this only for the underarms?",
        a: "The clinic treatment discussed here focuses on the underarms. Other areas need a separate clinical conversation.",
      },
      {
        q: "How long might results last?",
        a: "Duration varies. Dr Inga will explain what is typical after assessing you.",
      },
    ],
    cardImage: lifestyleCalmBlue,
    cardAlt: "Calm blue interior tone",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "teeth-grinding-jaw-tension",
    name: "Teeth grinding and jaw tension",
    title: "Teeth Grinding and Jaw Tension | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led jaw and grinding treatment in Oxford with Dr Inga Taganova, GP, after assessment.",
    intro:
      "Clenching, grinding or a heavy jaw can cause tension, headaches or dental wear. A consultation assesses the jaw muscles and whether clinic treatment may help.",
    signsHeading: "Common signs",
    signs: [
      "Jaw tightness on waking",
      "Teeth grinding noticed by a partner",
      "Temple or cheek tension through the day",
      "A square or heavy jawline that bothers you",
      "Headaches linked to clenching",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, examines jaw function and muscle bulk. Treatment of the jaw muscles is discussed only where suitable.",
      "Dental causes may still need your dentist. The consultation is clear about what clinic care can and cannot address.",
    ],
    relatedHeading: "Related treatments",
    related: [
      { label: "Jaw and grinding treatment", href: "/treatments/jaw-slimming-teeth-grinding-oxford" },
    ],
    faqs: [
      {
        q: "Will this replace a night guard?",
        a: "Not always. Some people still need dental protection. Dr Inga will discuss this with you.",
      },
      {
        q: "Is the aim a slimmer jaw or less tension?",
        a: "Both can be relevant. Your goals are clarified at consultation.",
      },
    ],
    cardImage: blogAntiWrinkle,
    cardAlt: "Editorial illustration for facial treatment",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "postpartum-recovery",
    name: "Postpartum recovery",
    title: "Postpartum Recovery | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led postpartum recovery support in Oxford, including intimate health and body firming after assessment.",
    intro:
      "Recovery after birth can involve body change, intimate comfort and energy that take time to settle. A consultation offers doctor-led guidance on what you are noticing and which clinic options may help.",
    signsHeading: "Common signs",
    signs: [
      "Abdominal skin that feels less firm",
      "Intimate discomfort or dryness after birth",
      "Fatigue that outlasts the early months",
      "Wanting a medical conversation about recovery",
      "Body confidence that has not returned",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews your recovery, timing since birth and priorities. Intimate care, Forma Plus or a broader postpartum plan may be discussed where suitable.",
      "Nothing is rushed. Suitability depends on healing and clinical assessment.",
    ],
    relatedHeading: "Related consultations and treatments",
    related: [
      { label: "Postpartum recovery", href: "/postpartum-recovery-oxford" },
      { label: "Intimate health consultation", href: "/sexual-wellness-oxford" },
      { label: "Forma Plus", href: "/treatments/forma-plus-body-contouring-oxford" },
    ],
    faqs: [
      {
        q: "How soon after birth can I be seen?",
        a: "Timing depends on healing and the concern. This is confirmed when you book and at consultation.",
      },
      {
        q: "Is this only for aesthetic concerns?",
        a: "No. Comfort, recovery and wellbeing are part of the conversation.",
      },
    ],
    cardImage: typeWomensHealth,
    cardAlt: "Watercolour of an olive branch and blossom",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
  {
    slug: "low-energy",
    name: "Low energy",
    title: "Low Energy | The Oxford Wellness Doctor",
    metaDescription:
      "Doctor-led help for low energy in midlife. Longevity, women's health, B12 and menopause consultations in Oxford.",
    intro:
      "Low energy can sit behind sleep change, midlife transition, nutrition gaps or simply carrying too much. A consultation looks for patterns and practical next steps rather than a single assumed cause.",
    signsHeading: "Common signs",
    signs: [
      "Feeling drained by ordinary days",
      "Needing more recovery than before",
      "Energy that dips sharply in the afternoon",
      "Motivation that falls with physical tiredness",
      "Low energy alongside other midlife changes",
    ],
    consultationHeading: "How a consultation helps",
    consultationBody: [
      "Dr Inga Taganova, GP, reviews energy alongside sleep, cycle, diet and wider health. Related pathways may include women's health, menopause, longevity or vitamin B12 where appropriate.",
      "You leave with a clearer explanation and agreed next steps.",
    ],
    relatedHeading: "Related consultations",
    related: [
      { label: "Longevity consultation", href: "/longevity-medicine-oxford" },
      { label: "Women's health consultation", href: "/womens-health-oxford" },
      { label: "Vitamin B12 injection", href: "/treatments/vitamin-b12-injection-oxford" },
      { label: "Menopause consultation", href: "/menopause-clinic-oxford" },
    ],
    faqs: [
      {
        q: "Is low energy always hormonal?",
        a: "Not always. Sleep, stress, nutrition and medical factors can all contribute. A consultation considers them together.",
      },
      {
        q: "Will I automatically have blood tests?",
        a: "Not by default. Further review is discussed when it may add useful information.",
      },
    ],
    cardImage: lifestylePortraitWarm,
    cardAlt: "Warm portrait in soft light",
    cardWidth: CARD_W,
    cardHeight: CARD_H,
  },
];

export function getConcern(slug: string): ConcernPageData | undefined {
  return concerns.find((c) => c.slug === slug);
}

export const CONCERN_PATHS = concerns.map((c) => `/concerns/${c.slug}`);

export type ConcernMegaGroup = {
  title: string;
  items: { name: string; href: string }[];
};

const bySlug = (slug: string) => {
  const c = getConcern(slug);
  return c ? { name: c.name, href: `/concerns/${c.slug}` } : null;
};

const pick = (...slugs: string[]) =>
  slugs.map(bySlug).filter((x): x is { name: string; href: string } => Boolean(x));

/** Each concern appears in exactly one mega-menu column. */
export const concernsMegaMenu: ConcernMegaGroup[] = [
  {
    title: "Midlife",
    items: pick(
      "hot-flushes-night-sweats",
      "sleep",
      "brain-fog",
      "fatigue",
      "low-energy",
      "weight-changes-midlife",
    ),
  },
  {
    title: "Skin",
    items: pick(
      "lines-and-wrinkles",
      "volume-loss",
      "pigmentation-and-sun-damage",
      "rosacea-and-redness",
      "acne-scarring",
      "sagging-skin",
      "menopause-skin-changes",
    ),
  },
  {
    title: "Intimate",
    items: pick(
      "low-libido",
      "vaginal-dryness",
      "bladder-leaks",
      "vaginal-laxity",
      "painful-sex",
      "postpartum-recovery",
    ),
  },
  {
    title: "Body",
    items: pick(
      "cellulite",
      "loose-skin-body",
      "excessive-sweating",
      "teeth-grinding-jaw-tension",
    ),
  },
];

/**
 * Hub carousel watercolours. Matched by theme; unique within each mega-menu
 * row (Midlife / Skin / Intimate / Body). Cross-row reuse only if needed.
 */
const CONCERN_HUB_ART: Record<string, { image: string; imageAlt: string }> = {
  // Midlife
  "hot-flushes-night-sweats": {
    image: journeyTeacups,
    imageAlt: "Watercolour of teacups on a quiet table",
  },
  sleep: {
    image: journeyNotebook,
    imageAlt: "Watercolour notebook study",
  },
  "brain-fog": {
    image: journeyLine,
    imageAlt: "Watercolour of a quiet path",
  },
  fatigue: {
    image: typeWomensHealth,
    imageAlt: "Watercolour of an olive branch and blossom",
  },
  "low-energy": {
    image: journeyDoorway,
    imageAlt: "Watercolour doorway study",
  },
  "weight-changes-midlife": {
    image: menuWeightScale,
    imageAlt: "Watercolour of a brass balance scale",
  },
  // Skin
  "lines-and-wrinkles": {
    image: typeAntiWrinkle,
    imageAlt: "Watercolour of a blue flax flower and fern",
  },
  "volume-loss": {
    image: typeFillers,
    imageAlt: "Watercolour of a dusty-rose peony",
  },
  "pigmentation-and-sun-damage": {
    image: typeSkinBoosters,
    imageAlt: "Watercolour of a pale blue hydrangea",
  },
  "rosacea-and-redness": {
    image: menuSkincarePortrait,
    imageAlt: "Watercolour portrait with eyes closed",
  },
  "acne-scarring": {
    image: menuSkinAesthetics,
    imageAlt: "Watercolour skin aesthetics study",
  },
  "sagging-skin": {
    image: menuMorpheus8,
    imageAlt: "Watercolour Morpheus8 study",
  },
  "menopause-skin-changes": {
    image: typeRejuvenation,
    imageAlt: "Watercolour of olive leaves and a blush flower",
  },
  // Intimate
  "low-libido": {
    image: menuWomensFigure,
    imageAlt: "Watercolour of a female figure with vine leaves",
  },
  "vaginal-dryness": {
    image: menuWomensHealth,
    imageAlt: "Watercolour study for women's health",
  },
  "bladder-leaks": {
    image: journeyBotanical,
    imageAlt: "Watercolour botanical study",
  },
  "vaginal-laxity": {
    image: skinMorpheus8,
    imageAlt: "Watercolour skin firmness study",
  },
  "painful-sex": {
    image: womensWellness,
    imageAlt: "Watercolour for women's wellness",
  },
  "postpartum-recovery": {
    image: typeWeightBody,
    imageAlt: "Watercolour of an olive branch",
  },
  // Body
  cellulite: {
    image: menuWeightBody,
    imageAlt: "Watercolour body care study",
  },
  "loose-skin-body": {
    image: medicalAesthetics,
    imageAlt: "Watercolour medical aesthetics study",
  },
  "excessive-sweating": {
    image: regenerativeMedicine,
    imageAlt: "Watercolour regenerative care study",
  },
  // Cross-row reuse: typeAntiWrinkle already used in Skin
  "teeth-grinding-jaw-tension": {
    image: typeAntiWrinkle,
    imageAlt: "Watercolour of a blue flax flower and fern",
  },
};

/**
 * Hub carousel cards with watercolour art for every concern.
 */
export function concernCatalogCards() {
  return concerns.map((c) => {
    const art = CONCERN_HUB_ART[c.slug];
    return {
      name: c.name,
      href: `/concerns/${c.slug}`,
      description: c.intro.split(". ").slice(0, 1)[0] + ".",
      image: art?.image ?? null,
      imageAlt: art?.imageAlt ?? "",
      imageWidth: CARD_W,
      imageHeight: CARD_H,
    };
  });
}
