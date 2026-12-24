import { Link } from "wouter";
import { PAIN_PATH_PREFIX } from "@/lib/brand";

export default function PainDoctorBanner() {
  return (
    <aside className="practice-pain theme-pain bg-background text-primary">
      <div className="container-wide">
        <Link
          href={PAIN_PATH_PREFIX}
          className="group flex flex-col items-center justify-center gap-x-8 gap-y-2 border-y border-primary/20 py-8 text-center lg:flex-row lg:py-10"
        >
          <span className="font-serif text-3xl italic">The Oxford Pain Doctor</span>
          <span className="text-sm leading-relaxed">
            Separate chronic pain consultations with <span className="whitespace-nowrap">Dr Richard Sawyer</span>
            <span aria-hidden className="ml-3 inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
