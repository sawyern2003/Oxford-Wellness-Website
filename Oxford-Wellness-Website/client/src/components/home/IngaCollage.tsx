import { Link } from "wouter";
import deskPhoto from "@/assets/dr-inga-taganova-desk.jpg";
import ingaWatercolour from "@/assets/dr-inga-watercolour.png";

/**
 * Section 4: left Dr Inga intro + right overlapping photo / watercolour card.
 * No Nicholas or Richard imagery.
 */
export default function IngaCollage() {
  return (
    <section className="bg-[#FAF6F0] py-[7.5rem]">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-4 lg:pr-4">
          <p className="mb-4 font-serif italic text-[15px] text-[#7EA4CD]">Your doctor</p>
          <h2
            className="mb-6 font-serif font-normal text-[#293C56]"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.15 }}
          >
            Dr Inga Taganova
          </h2>
          <p className="mb-4 max-w-[36ch] text-[15px] leading-relaxed text-[#3a4556]">
            A GP with a background in gynaecology. She sees every patient herself at Belsyre Court,
            taking time to understand what has changed before any treatment is considered.
          </p>
          <p className="mb-8 max-w-[36ch] text-[15px] leading-relaxed text-[#3a4556]">
            Care is personal and unhurried: women&apos;s health, skin and longevity, considered
            together in North Oxford.
          </p>
          <Link
            href="/about"
            className="inline-flex h-11 items-center border border-[#293C56] px-6 text-sm font-medium text-[#293C56] transition-colors hover:bg-[#293C56] hover:text-[#FAF6F0]"
          >
            About Dr Inga
          </Link>
        </div>

        <div className="relative lg:col-span-8">
          <div className="relative ml-auto aspect-[4/5] w-full max-w-xl overflow-hidden lg:max-w-none lg:w-[88%]">
            <img
              src={deskPhoto}
              alt="Consultation at the clinic"
              width={860}
              height={1075}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="absolute -bottom-6 left-0 w-[46%] max-w-[280px] bg-white p-5 shadow-[0_12px_40px_-24px_rgba(41,60,86,0.35)] md:left-4 lg:-bottom-8 lg:left-0">
            <img
              src={ingaWatercolour}
              alt="Dr Inga Taganova watercolour"
              width={545}
              height={819}
              className="h-auto w-full mix-blend-multiply"
              loading="lazy"
              decoding="async"
            />
            <p className="mt-3 text-center text-[12px] text-[#3a4556]">
              Belsyre Court, North Oxford
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
