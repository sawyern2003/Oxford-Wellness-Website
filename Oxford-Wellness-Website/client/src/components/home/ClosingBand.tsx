import { Link } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import Flourish from "@/components/home/Flourish";

/**
 * Chapter 9: dramatic Oxford navy closing invitation.
 */
export default function ClosingBand() {
  return (
    <section
      className="editorial-chapter bg-[#293C56] text-[#F5ECDC]"
      data-cursor-theme="dark"
    >
      <div className="container-page text-center">
        <FadeIn>
          <div className="mx-auto mb-8 flex justify-center opacity-80" aria-hidden>
            <Flourish className="brightness-0 invert" />
          </div>
          <h2
            className="mx-auto mb-6 max-w-[16ch] text-[#F5ECDC] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1.05 }}
          >
            Begin with a conversation.
          </h2>
          <p className="mx-auto mb-10 max-w-md text-[15px] leading-relaxed text-[#F5ECDC]/75">
            Book a consultation with Dr Inga, or look through treatments and fees first.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              href="/book"
              className="js-book-cta editorial-book-btn inline-flex h-11 items-center border border-[#F5ECDC] bg-[#F5ECDC] px-8 text-sm font-medium text-[#293C56] transition-colors duration-500 hover:bg-transparent hover:text-[#F5ECDC]"
            >
              Book a consultation
            </Link>
            <a
              href="https://wa.me/447861933979"
              className="text-sm font-medium text-[#F5ECDC] underline decoration-[#F5ECDC]/35 underline-offset-4 hover:decoration-[#F5ECDC]"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="tel:+447739309380"
              className="text-sm font-medium text-[#F5ECDC] underline decoration-[#F5ECDC]/35 underline-offset-4 hover:decoration-[#F5ECDC]"
            >
              07739 309380
            </a>
          </div>
          <p className="mt-6 text-[13px] text-[#F5ECDC]/55">Calls only on 07739 309380</p>
        </FadeIn>
      </div>
    </section>
  );
}
