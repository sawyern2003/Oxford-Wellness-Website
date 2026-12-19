import { useState } from "react";
import { Link } from "wouter";
import menuWomens from "@/assets/treatments/menu-womens-health.jpg";
import menuFigure from "@/assets/treatments/menu-womens-health-figure.jpg";
import menuSkin from "@/assets/treatments/skin-morpheus8.jpg";
import menuWeight from "@/assets/treatments/menu-weight-body.jpg";

const cards = [
  {
    title: "Women's health",
    body: "Menopause, perimenopause, intimate health and longevity, considered after an unhurried assessment.",
    image: menuWomens,
    href: "/treatments#womens-health",
    cta: "View women's health",
  },
  {
    title: "Menopause & perimenopause",
    body: "Doctor-led care for the changes of midlife, with treatment considered only when it is right for you.",
    image: menuFigure,
    href: "/menopause-clinic-oxford",
    cta: "View menopause care",
  },
  {
    title: "Doctor-led skin",
    body: "Skin consultations and regenerative treatments considered for texture, firmness and natural refreshment.",
    image: menuSkin,
    href: "/treatments#skin",
    cta: "View skin treatments",
  },
  {
    title: "Weight management",
    body: "In-person, advice-only consultation with Dr Inga. No blood tests, diagnosis or prescribing.",
    image: menuWeight,
    href: "/treatments/weight-loss-consultation-oxford",
    cta: "View weight management",
  },
];

/**
 * Section 5: left intro + stacked buttons; right horizontal 1/4 carousel.
 */
export default function HelpCarousel() {
  const [index, setIndex] = useState(0);
  const total = cards.length;
  const visible = [cards[index], cards[(index + 1) % total]];

  return (
    <section className="bg-[#FAF6F0] py-[6.875rem]">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-4">
          <h2
            className="mb-5 font-serif font-normal text-[#293C56]"
            style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
          >
            How we can help
          </h2>
          <p className="mb-8 max-w-[32ch] text-[15px] leading-relaxed text-[#3a4556]">
            Start from the change you notice most. Every consultation is with Dr Inga, a GP with a
            background in gynaecology.
          </p>
          <div className="flex max-w-xs flex-col gap-3">
            <Link
              href="/treatments"
              className="inline-flex h-11 items-center justify-center border border-[#293C56] px-5 text-sm font-medium text-[#293C56] transition-colors hover:bg-[#293C56] hover:text-[#FAF6F0]"
            >
              View all treatments
            </Link>
            <Link
              href="/book"
              className="inline-flex h-11 items-center justify-center bg-[#293C56] px-5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#293C56]/90"
            >
              Book a consultation
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {visible.map((card) => (
              <article key={card.title} className="flex flex-col">
                <div className="mb-4 aspect-[16/10] overflow-hidden">
                  <img
                    src={card.image}
                    alt=""
                    width={640}
                    height={400}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="mb-2 font-serif text-xl text-[#293C56]">{card.title}</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-[#3a4556]">{card.body}</p>
                <Link
                  href={card.href}
                  className="inline-flex h-10 w-fit items-center border border-[#293C56] px-4 text-[13px] font-medium text-[#293C56] transition-colors hover:bg-[#293C56] hover:text-[#FAF6F0]"
                >
                  {card.cta}
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-5 text-sm text-[#293C56]">
            <button
              type="button"
              aria-label="Previous"
              className="px-2 py-1 hover:opacity-60"
              onClick={() => setIndex((i) => (i - 1 + total) % total)}
            >
              ←
            </button>
            <span className="tabular-nums">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              aria-label="Next"
              className="px-2 py-1 hover:opacity-60"
              onClick={() => setIndex((i) => (i + 1) % total)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
