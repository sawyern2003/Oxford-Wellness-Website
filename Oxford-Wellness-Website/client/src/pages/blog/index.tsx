import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { Link } from "wouter";
import { MoveRight } from "lucide-react";
import { useState } from "react";
import { categories, posts } from "./journalEntries";
import notebook from "@/assets/optimized/journey-notebook-480.webp";
export type { BlogPost } from "./journalEntries";

export default function BlogIndex() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  useBreadcrumbSchema([{ name: "Blog", path: "/blog" }]);
  useSEO({
    title: "Medical Aesthetics Blog Oxford | Expert Advice | The Oxford Wellness Doctor",
    description: "Expert advice on medical aesthetics, women's health and menopause from Dr Inga Taganova. Evidence-based information from Oxford's trusted GMC doctor.",
    canonical: "https://www.theoxfordwellnessdoctor.com/blog",
  });

  const entries = selectedCategory === "All" ? posts : posts.filter(p => p.category === selectedCategory);
  return (
    <div className="home-paper min-h-screen text-primary">
      <div className="container-page pb-24 pt-32 md:pt-40">
        <header className="mx-auto mb-14 flex max-w-5xl flex-wrap items-center justify-between gap-6">
          <div>
            <h1 className="home-display text-[clamp(3.5rem,7.8vw,7.5rem)]">Doctor’s <em>Notes</em></h1>
            <p className="mt-5 max-w-[45ch] leading-relaxed">
              <Link className="clinic-link" href="/about">Dr Inga Taganova</Link> on women’s health,
              menopause and skin, from her practice in North Oxford.
            </p>
          </div>
          <img className="paper-study mx-auto w-52 mix-blend-multiply md:mr-0 md:w-[32%]"
            src={notebook} alt="" width="480" height="281" />
        </header>
        <div className="mx-auto max-w-5xl">
          <div role="group" aria-label="Filter articles by subject" className="flex flex-wrap gap-x-7 pb-5">
            {categories.map(category => (
              <button key={category} type="button" aria-pressed={category === selectedCategory}
                className="min-h-11 text-sm font-medium underline-offset-8 hover:underline aria-pressed:underline"
                onClick={() => setSelectedCategory(category)}>{category}</button>
            ))}
          </div>
          <p className="sr-only" role="status">{entries.length} articles</p>
          <ul className="divide-y divide-primary/20 border-y border-primary/20">
            {entries.map((entry, index) => (
              <li key={entry.slug}>
                <Link className="group grid items-center gap-5 py-8 md:grid-cols-[10rem_1fr_auto] md:gap-10"
                  href={entry.href} data-testid={`blog-card-${index}`}>
                  <span className="flex gap-3 text-sm md:flex-col md:gap-1">
                    {entry.category}<span className="text-muted-foreground">{entry.readTime} read</span>
                  </span>
                  <div>
                    <h2 className="home-display text-pretty text-[clamp(1.75rem,3vw,2.7rem)] group-hover:underline decoration-primary/30 underline-offset-4">{entry.title}</h2>
                    <p className="mt-3 max-w-[60ch] text-[.95rem] leading-relaxed">{entry.excerpt}</p>
                  </div>
                  <MoveRight aria-hidden strokeWidth={1.25} className="hidden transition-transform motion-safe:group-hover:translate-x-1 md:block" />
                </Link>
              </li>
            ))}
          </ul>
          <Link className="clinic-link mt-12 inline-block font-medium" href="/about">About Dr Inga Taganova</Link>
        </div>
      </div>
    </div>
  );
}
