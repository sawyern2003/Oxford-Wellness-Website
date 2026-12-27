import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Minus, Plus } from "lucide-react";
import { treatmentMegaMenu } from "@/data/treatmentCategories";
import { conditionsMegaMenu } from "@/data/conditions";

export const careDirectories = [
  { name: "Conditions", slug: "conditions", groups: conditionsMegaMenu },
  { name: "Treatments", slug: "treatments", groups: treatmentMegaMenu },
];

export function CareIndex({ onNavigate }: { onNavigate: () => void }) {
  const [location] = useLocation();
  const [expanded, setExpanded] = useState<string | null>(null);

  return careDirectories.map(({ name, slug, groups }) => {
    const open = expanded === slug;
    const Icon = open ? Minus : Plus;
    return (
      <div key={slug}>
        <div className="practice-index-heading">
          <Link href={`/${slug}`} aria-current={location === `/${slug}` ? "page" : undefined} onClick={onNavigate}>
            {name}
          </Link>
          <button
            type="button"
            aria-label={`Browse ${slug}`}
            aria-expanded={open}
            aria-controls={`practice-${slug}`}
            onClick={() => setExpanded(open ? null : slug)}
          >
            <Icon size={21} strokeWidth={1.25} aria-hidden />
          </button>
        </div>
        <div className="practice-index" id={`practice-${slug}`} hidden={!open}>
          {open && groups.map((group) => (
            <div key={group.href}>
              <Link href={group.href} onClick={onNavigate}>{group.title}</Link>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href + item.name}>
                    <Link href={item.href} onClick={onNavigate}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  });
}
