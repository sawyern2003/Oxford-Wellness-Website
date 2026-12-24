import { Link } from "wouter";
import PigmentImage from "./watercolour/PigmentImage";

export default function MeetDrInga() {
  return (
    <section className="bg-card text-primary" aria-labelledby="dr-inga-heading">
      <div className="container-page grid items-center gap-6 py-10 md:grid-cols-[.8fr_1.2fr] md:gap-16 md:py-16">
        <PigmentImage
          src="/images/home/inga-watercolour-760.webp"
          alt="Watercolour portrait of Dr Inga Taganova"
          width={760}
          height={1142}
          duration={1700}
          origin={[0.48, 0.3]}
          seed={2}
          className="mx-auto w-[54%] max-w-96 md:w-full"
        />
        <div>
          <h2 id="dr-inga-heading" className="home-display text-[clamp(2.5rem,4.3vw,4rem)]">Dr Inga Taganova</h2>
          <p className="mt-4 text-sm font-medium">GP · MRCGP · GMC 4727817</p>
          <blockquote className="my-7 border-y border-primary/20 py-7 font-serif text-[clamp(1.65rem,2.5vw,2.25rem)] italic leading-tight">
            “My approach has always been to look beyond individual symptoms and understand how everything fits together.”
          </blockquote>
          <p className="mb-6 max-w-[54ch] leading-relaxed">
            Dr Inga has over 30 years of medical experience and training in obstetrics
            and gynaecology. She sees patients at Belsyre Court on Woodstock Road.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/book" className="clinic-action js-book-cta">Book with Dr Inga</Link>
            <Link href="/about" className="clinic-link text-sm font-medium">About Dr Inga</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
