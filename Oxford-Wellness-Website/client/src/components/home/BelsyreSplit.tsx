import {
  CLINIKO_APPOINTMENT_TYPES,
  clinikoBookingsUrl,
  getConsultationBookingUrl,
} from "@/data/bookingUrls";
import { whatsappHref } from "@/lib/whatsapp";
import belsyreBuilding from "@/assets/belsyre-court-building.jpg";

const whaUrl = clinikoBookingsUrl({
  appointmentTypeIds: CLINIKO_APPOINTMENT_TYPES.womensHealthAssessmentInPerson,
});
const skinUrl = getConsultationBookingUrl("aesthetic-skin");
const whatsapp = whatsappHref("Hi, I'd like to book a consultation at Belsyre Court");

/**
 * Section 8: Belsyre Court location + £99 / £75 consultation split + architectural plate.
 */
export default function BelsyreSplit() {
  return (
    <section className="bg-[#FAF6F0] py-[7.5rem]">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-5">
          <h2
            className="mb-5 font-serif font-normal text-[#293C56]"
            style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
          >
            Belsyre Court
          </h2>
          <p className="mb-3 max-w-[40ch] text-[15px] leading-relaxed text-[#3a4556]">
            A calm private clinic on Woodstock Road in North Oxford. Appointments with Dr Inga
            Taganova, GP, for women&apos;s health and doctor-led skin care.
          </p>
          <p className="mb-8 max-w-[40ch] text-[14px] leading-relaxed text-[#3a4556]">
            57 Woodstock Road, Oxford OX2 6HJ
          </p>

          <div className="mb-8 space-y-5">
            <div className="border-t border-[rgba(41,60,86,0.18)] pt-4">
              <p className="font-serif text-3xl text-[#293C56]">£99</p>
              <p className="mt-1 text-sm leading-snug text-[#3a4556]">
                Women&apos;s Health Assessment · 20 minutes
              </p>
              <a
                href={whaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="js-book-cta mt-2 inline-block text-sm font-medium text-[#7EA4CD] underline-offset-4 hover:underline"
              >
                Book assessment
              </a>
            </div>
            <div className="border-t border-[rgba(41,60,86,0.18)] pt-4">
              <p className="font-serif text-3xl text-[#293C56]">£75</p>
              <p className="mt-1 text-sm leading-snug text-[#3a4556]">
                Aesthetic & Skin Consultation · 45 minutes
              </p>
              <a
                href={skinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="js-book-cta mt-2 inline-block text-sm font-medium text-[#7EA4CD] underline-offset-4 hover:underline"
              >
                Book consultation
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#3a4556]">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#293C56] underline-offset-4 hover:underline"
            >
              WhatsApp
            </a>
            <span aria-hidden className="text-[rgba(41,60,86,0.25)]">
              ·
            </span>
            <a href="tel:+447739309380" className="font-medium text-[#293C56] underline-offset-4 hover:underline">
              07739 309380
            </a>
            <span className="w-full text-[12px] text-[#6b7380]">Calls only · no texts</span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="aspect-[5/4] w-full overflow-hidden">
            <img
              src={belsyreBuilding}
              alt="Belsyre Court, North Oxford"
              width={1200}
              height={960}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
