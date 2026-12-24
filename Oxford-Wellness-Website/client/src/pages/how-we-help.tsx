import { Link } from "wouter";
import { MoveRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { programmes } from "@/data/programmes";
import { helpPaths } from "@/data/helpPaths";

export default function HowWeHelp() {
  useBreadcrumbSchema([{ name: "How We Help", path: "/how-we-help" }]);
  useSEO({
    title: "How We Help | Personalised Treatment Journeys | The Oxford Wellness Doctor",
    description:
      "Doctor-led programmes for skin health and intimate wellness. Personalised journeys with Dr Inga Taganova in Oxford, not a treatment menu.",
    canonical: "https://www.theoxfordwellnessdoctor.com/how-we-help",
  });

  return (
    <div className="home-paper min-h-screen text-primary">
      <div className="container-page grid items-start gap-10 pb-24 pt-32 md:grid-cols-[.9fr_1.1fr] md:gap-20 md:pt-44">
        <header className="md:sticky md:top-32">
          <h1 className="home-display text-[clamp(3.15rem,6vw,6rem)]">How can <em>we help?</em></h1>
          <img className="paper-study mx-auto mt-8 w-[45%] mix-blend-multiply md:mt-16 md:w-[72%]"
            src="/images/visit/door.webp" width="820" height="887" alt="" />
        </header>
        <div>
          {helpPaths.map(path => (
            <Link key={path.href} href={path.href} className="group block border-b border-primary/25 py-7">
              <h2 className="home-display text-3xl md:text-4xl">{path.title}</h2>
              <p className="mt-3 leading-relaxed">{path.body}</p>
              <span className="mt-4 inline-flex items-center gap-3 text-sm font-medium group-hover:underline">
                {path.action}<MoveRight aria-hidden strokeWidth={1.2} />
              </span>
            </Link>
          ))}
          <h2 className="mb-4 mt-14 text-3xl italic">Personalised care</h2>
          {programmes.map(plan => (
            <Link key={plan.id} href={plan.href} className="clinic-link block py-3">{plan.name}</Link>
          ))}
          <Link className="clinic-action js-book-cta mt-8" href="/book">Book a consultation</Link>
        </div>
      </div>
    </div>
  );
}
