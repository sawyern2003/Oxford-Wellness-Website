import { useState } from "react";
import { Link } from "wouter";
import { MoveRight } from "lucide-react";
import { careGuide } from "@/data/careGuide";

const groups = ["womens-health", "skin", "intimate-health", "body", "longevity"]
  .map(slug => careGuide.find(group => group.slug === slug)!);

export default function FeelingPaths() {
  const [index, setIndex] = useState(0);
  return (
    <section id="care" aria-labelledby="care-heading" className="visit-index">
      <div className="visit-specimens" aria-hidden>
        {groups.map((group, i) => (
          <img src={group.art} key={group.slug} loading="lazy" width="720" height={group.height}
            alt="" data-chosen={index === i} />
        ))}
      </div>
      <div className="relative">
        <h2 id="care-heading">Consultations &amp; treatments</h2>
        <ul>
          {groups.map((group, i) => (
            <li key={group.slug}>
              <Link href={`/treatments/${group.slug}`} onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)} data-chosen={index === i}>
                {group.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto my-5 min-h-12 max-w-[48ch] text-balance text-[.95rem] leading-relaxed">
          {groups[index].concerns}
        </p>
        <div className="flex flex-wrap justify-center gap-x-8">
          <Link href="/treatments" className="visit-link">All treatments <MoveRight aria-hidden strokeWidth={1.2} /></Link>
          <Link href="/pricing" className="visit-link">View fees</Link>
        </div>
      </div>
    </section>
  );
}
