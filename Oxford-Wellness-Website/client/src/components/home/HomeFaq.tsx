import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FadeIn from "@/components/animations/FadeIn";
import { easeReveal } from "@/lib/motion";

const faqs = [
  {
    q: "Who will I see?",
    a: "Every consultation and treatment is with Dr Inga Taganova, a GP with a background in gynaecology. She sees patients herself at Belsyre Court.",
  },
  {
    q: "How do I know where to begin?",
    a: "If you are unsure, start with the £99 Women's Health Assessment by video or in person. For skin concerns, book the £75 Aesthetic and Skin Consultation.",
  },
  {
    q: "Where is the clinic?",
    a: "Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ, a short walk from St Giles' in the centre of Oxford.",
  },
  {
    q: "Is weight management available?",
    a: "Yes. Weight management is an in-person, advice-only consultation with Dr Inga. It does not include blood tests, diagnosis, prescribing or prescriber referral.",
  },
];

/**
 * Chapter 8: quiet hairline FAQ (davidwhyte.com/experience/ style).
 */
export default function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="editorial-chapter paper-cream">
      <div className="container-page max-w-3xl">
        <FadeIn className="mb-12 md:mb-16">
          <h2
            className="text-primary tracking-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.25rem)", lineHeight: 1.12 }}
          >
            Common questions
          </h2>
        </FadeIn>

        <div className="border-t border-[rgba(41,60,86,0.14)]">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b border-[rgba(41,60,86,0.14)]">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-6 py-6 text-left md:py-7"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span
                    className="pr-4 font-serif font-normal text-primary"
                    style={{ fontSize: "clamp(1.15rem, 1.8vw, 1.45rem)", lineHeight: 1.3 }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className="mt-1 shrink-0 text-xl leading-none text-[#7EA4CD] transition-transform duration-500"
                    style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: easeReveal }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-[15px] leading-relaxed text-muted-foreground">
                        {faq.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
