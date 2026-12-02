import { Link } from "wouter";
import {
  ASSESSMENT_ROUTES,
  ROUTES_FOOTNOTE,
  serviceLine,
  type ConcernKey,
} from "@/data/assessmentNextSteps";
import { cn } from "@/lib/utils";

type Variant = "full" | "compact";

export default function AssessmentNextSteps({
  variant = "full",
  highlight,
  className,
  id = "what-happens-after",
}: {
  variant?: Variant;
  highlight?: ConcernKey | null;
  className?: string;
  id?: string;
}) {
  const compact = variant === "compact";

  return (
    <section
      id={id}
      className={cn(
        compact ? "py-10 md:py-12" : "border-t border-[#293C56]/10 bg-white py-12 sm:py-16",
        className,
      )}
      aria-labelledby={`${id}-heading`}
    >
      <div className={cn(compact ? "container-page" : "mx-auto max-w-5xl px-4 sm:px-6")}>
        <p className="label-quiet mb-3">What we offer</p>
        <h2
          id={`${id}-heading`}
          className={cn(
            "mb-3 font-sans font-medium tracking-[-0.02em] text-[#1a2433]",
            compact ? "text-2xl md:text-3xl" : "text-2xl sm:text-3xl",
          )}
        >
          What happens after your assessment
        </h2>
        <p
          className={cn(
            "mb-8 max-w-2xl text-[#3a4556]",
            compact ? "text-[15px] leading-relaxed" : "text-[16px] leading-relaxed",
          )}
        >
          Your 20-minute assessment points you to the right next step. These are the three main
          routes at The Oxford Wellness Doctor.
        </p>

        <div className={cn("grid gap-4", compact ? "md:grid-cols-3 md:gap-5" : "md:grid-cols-3 md:gap-6")}>
          {ASSESSMENT_ROUTES.map((route) => {
            const services = route.serviceIds
              .map((sid) => serviceLine(sid))
              .filter((line): line is NonNullable<typeof line> => !!line);
            const shown = compact ? services.slice(0, 2) : services;
            const active = highlight === route.key;

            return (
              <article
                key={route.key}
                id={`route-${route.key}`}
                className={cn(
                  "flex flex-col rounded-xl border p-5 sm:p-6 transition-colors",
                  active
                    ? "border-[#293C56] bg-[#F5ECDC]/55 shadow-sm"
                    : "border-[#293C56]/15 bg-white",
                )}
              >
                <h3 className="mb-2 font-sans text-lg font-medium tracking-[-0.02em] text-[#1a2433]">
                  {route.name}
                </h3>
                <p className="mb-4 text-[14px] leading-relaxed text-[#3a4556]">{route.whoFor}</p>
                <ul className="mb-5 flex-grow space-y-2.5">
                  {shown.map((line) => (
                    <li key={line.catalogueId} className="text-[14px] leading-snug text-[#1a2433]">
                      <span className="font-medium">{line.name}</span>
                      <span className="mt-0.5 block text-[13px] text-[#3a4556]">{line.price}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={route.href}
                  className="text-[14px] font-medium text-[#293C56] underline decoration-[#293C56]/30 underline-offset-4 hover:decoration-[#293C56]"
                >
                  {route.linkLabel}
                </Link>
              </article>
            );
          })}
        </div>

        <p
          className={cn(
            "mt-8 max-w-3xl text-[#3a4556]",
            compact ? "text-[14px] leading-relaxed" : "text-[15px] leading-relaxed",
          )}
        >
          {ROUTES_FOOTNOTE}
        </p>
      </div>
    </section>
  );
}
