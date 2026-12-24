import { activeCatalogue, publicPrice } from "./catalogue";

export function appointmentFee(id: string) {
  const appointment = activeCatalogue().find(item => item.id === id);
  return appointment ? publicPrice(appointment) : undefined;
}

export const firstVisits = [
  {
    name: "Women’s health assessment",
    href: "/womens-health-assessment",
    minutes: 20,
    fee: appointmentFee("consult-assessment"),
    testId: "hero-womens-health-assessment-btn",
  },
  {
    name: "Aesthetic & skin consultation",
    href: "/skin-consultation",
    minutes: 45,
    fee: appointmentFee("consult-aesthetic"),
    testId: "hero-skin-consultation-btn",
  },
  {
    name: "Menopause & perimenopause consultation",
    href: "/menopause-clinic-oxford",
    minutes: 60,
    fee: appointmentFee("consult-menopause"),
    testId: "hero-menopause-btn",
  },
  {
    name: "General health consultation",
    href: "/contact#enquiry",
    minutes: null,
    fee: appointmentFee("consult-general"),
    testId: "hero-general-health-btn",
  },
];
