import CareLine from "@/components/home/CareLine";

/**
 * Section 2: centered Cormorant intro on warm paper + Nicholas's signature care line.
 */
export default function EditorialIntro() {
  return (
    <section className="bg-[#FAF6F0] px-6 pb-16 pt-[7.5rem] md:pb-20 md:pt-32">
      <p
        className="mx-auto max-w-[680px] text-center font-serif font-normal text-[#293C56]"
        style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)", lineHeight: 1.38 }}
      >
        A private GP clinic for women in North Oxford. Thoughtful, unhurried care for{" "}
        <em>women&apos;s health</em>, <em>skin</em> and <em>longevity</em> with Dr Inga Taganova.
      </p>

      <div className="mt-16 md:mt-20">
        <CareLine />
      </div>
    </section>
  );
}
