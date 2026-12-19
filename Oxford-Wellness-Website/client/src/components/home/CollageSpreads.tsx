import { Link } from "wouter";
import deskPhoto from "@/assets/dr-inga-taganova-desk.jpg";
import belsyreInterior from "@/assets/belsyre-court-interior.jpg";
import belsyreExterior from "@/assets/belsyre-court-exterior.jpg";
import menuSkin from "@/assets/treatments/menu-skincare-portrait.jpg";
import journeyTeacups from "@/assets/journey-teacups.png";
import journeyBotanical from "@/assets/journey-botanical.png";

const plate = "border-[10px] border-white shadow-[0_18px_50px_-30px_rgba(41,60,86,0.45)]";

/**
 * Section 6: alternating white-bordered overlapping photo collages
 * with centered copy, Discover more, and floating watercolour vignettes.
 */
export default function CollageSpreads() {
  return (
    <div className="bg-[#FAF6F0]">
      {/* Spread A — estelle-06: images left, copy right */}
      <section className="relative py-[6.875rem]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
          <div className="relative min-h-[420px] lg:col-span-6 lg:min-h-[520px]">
            <div className={`relative z-10 ml-[4%] aspect-[4/5] w-[76%] overflow-hidden ${plate}`}>
              <img
                src={belsyreInterior}
                alt="Calm clinic interior"
                width={900}
                height={1125}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div
              className={`absolute bottom-[-4%] right-[2%] z-20 aspect-[5/4] w-[54%] overflow-hidden ${plate}`}
            >
              <img
                src={deskPhoto}
                alt="Consultation room"
                width={640}
                height={512}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="relative z-10 text-center lg:col-span-5 lg:col-start-8">
            <h2
              className="mb-5 font-serif font-normal text-[#293C56]"
              style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
            >
              Women&apos;s health & intimate care
            </h2>
            <p className="mx-auto mb-8 max-w-[38ch] text-[15px] leading-relaxed text-[#3a4556]">
              Menopause, perimenopause and intimate wellness, considered carefully after an
              unhurried conversation with Dr Inga, a GP with a background in gynaecology.
            </p>
            <Link
              href="/treatments#womens-health"
              className="inline-flex h-11 items-center border border-[#293C56] px-6 text-sm font-medium text-[#293C56] transition-colors hover:bg-[#293C56] hover:text-[#FAF6F0]"
            >
              Discover more
            </Link>
          </div>
        </div>

        <img
          src={journeyTeacups}
          alt=""
          aria-hidden
          width={180}
          height={140}
          className="pointer-events-none absolute bottom-8 right-[3%] hidden w-[7.5rem] opacity-90 lg:block"
          loading="lazy"
          decoding="async"
        />
      </section>

      {/* Spread B — estelle-08: images left-weighted with copy to the right of collage */}
      <section className="relative py-[6.875rem]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
          <div className="relative min-h-[420px] lg:col-span-6 lg:min-h-[520px]">
            <div className={`relative z-10 ml-auto aspect-[4/5] w-[78%] overflow-hidden ${plate}`}>
              <img
                src={belsyreExterior}
                alt="Belsyre Court exterior"
                width={900}
                height={1125}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div
              className={`absolute bottom-[-4%] left-0 z-20 aspect-[5/3] w-[58%] overflow-hidden ${plate}`}
            >
              <img
                src={menuSkin}
                alt=""
                width={640}
                height={384}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="relative z-10 text-center lg:col-span-5 lg:col-start-8">
            <h2
              className="mb-5 font-serif font-normal text-[#293C56]"
              style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
            >
              Skin & regenerative care
            </h2>
            <p className="mx-auto mb-8 max-w-[38ch] text-[15px] leading-relaxed text-[#3a4556]">
              Doctor-led skin consultations and regenerative treatments considered for texture,
              firmness and a natural refreshment of the face.
            </p>
            <Link
              href="/treatments#skin"
              className="inline-flex h-11 items-center border border-[#293C56] px-6 text-sm font-medium text-[#293C56] transition-colors hover:bg-[#293C56] hover:text-[#FAF6F0]"
            >
              Discover more
            </Link>
          </div>
        </div>

        <img
          src={journeyBotanical}
          alt=""
          aria-hidden
          width={160}
          height={160}
          className="pointer-events-none absolute bottom-12 left-[2%] hidden w-[6.5rem] opacity-90 lg:block"
          loading="lazy"
          decoding="async"
        />
      </section>
    </div>
  );
}
