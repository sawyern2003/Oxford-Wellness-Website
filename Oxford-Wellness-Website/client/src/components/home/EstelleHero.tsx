import { useMemo, useState } from "react";
import deskPhoto from "@/assets/dr-inga-taganova-desk.jpg";
import {
  CLINIKO_APPOINTMENT_TYPES,
  clinikoBookingsUrl,
  getConsultationBookingUrl,
} from "@/data/bookingUrls";

type Tab = "womens" | "skin";
type Format = "in-person" | "video";

/**
 * Section 1: Estelle Manor full-bleed 100vh photographic hero
 * with bottom-centered hairline booking bar.
 */
export default function EstelleHero() {
  const [tab, setTab] = useState<Tab>("womens");
  const [format, setFormat] = useState<Format>("in-person");

  const bookUrl = useMemo(() => {
    if (tab === "skin") return getConsultationBookingUrl("aesthetic-skin");
    const id =
      format === "video"
        ? CLINIKO_APPOINTMENT_TYPES.womensHealthAssessmentVideo
        : CLINIKO_APPOINTMENT_TYPES.womensHealthAssessmentInPerson;
    return clinikoBookingsUrl({ appointmentTypeIds: id });
  }, [tab, format]);

  const appointmentLabel =
    tab === "skin"
      ? "Aesthetic & Skin Consultation (£75 · 45 min)"
      : "Women's Health Assessment (£99 · 20 min)";

  const formatLabel =
    tab === "skin"
      ? "In person · North Oxford"
      : format === "video"
        ? "Video"
        : "In person · North Oxford";

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <img
        src={deskPhoto}
        alt="Dr Inga Taganova at the clinic desk"
        width={1086}
        height={1448}
        className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/50"
        aria-hidden
      />

      <div className="absolute inset-x-0 bottom-8 z-10 px-4 sm:bottom-11 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center">
          <div className="mb-3 flex gap-6 text-[12px] font-medium tracking-normal text-white">
            <button
              type="button"
              className={
                tab === "womens"
                  ? "border-b border-white pb-1"
                  : "border-b border-transparent pb-1 opacity-70 hover:opacity-100"
              }
              onClick={() => {
                setTab("womens");
                setFormat("in-person");
              }}
            >
              Women&apos;s health
            </button>
            <button
              type="button"
              className={
                tab === "skin"
                  ? "border-b border-white pb-1"
                  : "border-b border-transparent pb-1 opacity-70 hover:opacity-100"
              }
              onClick={() => setTab("skin")}
            >
              Skin consultation
            </button>
          </div>

          <div className="flex w-full flex-col overflow-hidden border border-white/45 bg-[rgba(20,28,40,0.35)] backdrop-blur-[8px] md:flex-row md:items-stretch">
            <div className="flex flex-1 flex-col justify-center border-b border-white/25 px-4 py-3 md:border-b-0 md:border-r md:px-5">
              <p className="text-[11px] font-medium text-white/70">Appointment</p>
              <p className="mt-1 font-serif text-[15px] leading-snug text-white md:text-base">
                {appointmentLabel}
              </p>
            </div>
            <div className="flex flex-1 flex-col justify-center border-b border-white/25 px-4 py-3 md:border-b-0 md:border-r md:px-5">
              <p className="text-[11px] font-medium text-white/70">Format</p>
              {tab === "womens" ? (
                <button
                  type="button"
                  className="mt-1 text-left font-serif text-[15px] text-white md:text-base"
                  onClick={() =>
                    setFormat((f) => (f === "in-person" ? "video" : "in-person"))
                  }
                >
                  {formatLabel}
                  <span className="ml-2 text-[11px] text-white/60">(tap to switch)</span>
                </button>
              ) : (
                <p className="mt-1 font-serif text-[15px] text-white md:text-base">{formatLabel}</p>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-center border-b border-white/25 px-4 py-3 md:border-b-0 md:border-r md:px-5">
              <p className="text-[11px] font-medium text-white/70">Clinician</p>
              <p className="mt-1 font-serif text-[15px] text-white md:text-base">
                Dr Inga Taganova, GP
              </p>
            </div>
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="js-book-cta flex shrink-0 items-center justify-center bg-[#7EA4CD] px-6 py-4 text-center text-[13px] font-medium text-white transition-colors hover:bg-[#6b93bc] md:min-w-[11rem] md:py-0"
            >
              Book consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
