import { itemsInCategory, publicPrice } from "@/data/catalogue";
import { firstVisits } from "@/data/firstVisits";
import { resolveBookPage, resolveConsultationKey, type ResolvedBooking } from "@/lib/booking";

export const consultations = itemsInCategory("consultations").map(item => ({
  ...item,
  price: publicPrice(item),
}));

export const firstAppointments = consultations.filter(appointment =>
  firstVisits.some(visit => visit.href === appointment.detailUrl),
);

export const otherAppointments = [
  ...consultations.filter(item => !firstAppointments.includes(item)),
  ...itemsInCategory("other").map(item => ({ ...item, price: publicPrice(item) })),
];

export function resolvePricingBooking(search: string): ResolvedBooking & { price?: string } {
  const booking = resolveBookPage(search);
  const key = resolveConsultationKey(new URLSearchParams(search).get("consultation"));
  const appointment = consultations.find(item => item.bookingUrl === `/book?consultation=${key}`);
  return appointment ? { ...booking, heading: appointment.name, price: appointment.price } : booking;
}
