import { ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { concernsForPath } from "@/data/treatmentConcerns";
import { conditionOneLiner, getCondition } from "@/data/conditions";
import { DetailLinks } from "./DetailContent";

export default function ConcernsThisMayHelp({ path }: { path?: string }) {
  const [location] = useLocation();
  const concerns = concernsForPath(path ?? location);
  if (!concerns.length) return null;

  return (
    <DetailLinks
      heading="Concerns this may help"
      aside={
        <Link href="/conditions" className="mt-3 inline-flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
          Browse all conditions <ArrowRight aria-hidden="true" size={15} />
        </Link>
      }
      links={concerns.map((item) => {
        const condition = getCondition(item.href.split("/").pop() ?? "");
        return { ...item, description: condition ? conditionOneLiner(condition) : undefined };
      })}
    />
  );
}
