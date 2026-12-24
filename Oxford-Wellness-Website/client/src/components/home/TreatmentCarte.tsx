import type { CSSProperties } from "react";
import { Link } from "wouter";
import { firstVisits } from "@/data/firstVisits";
import { catalogue, publicPrice } from "@/data/catalogue";
import { FocusLines, useFocusPull } from "@/components/home/focusPull";

const fee = (id: string) => {
  const item = catalogue.find((entry) => entry.id === id);
  return item ? publicPrice(item) : "";
};

type Row = { name: string; detail?: string; price: string; href: string };

const CONSULTATIONS: Row[] = firstVisits.map(visit => ({
  name: visit.name,
  detail: visit.minutes ? `${visit.minutes} minutes` : undefined,
  price: visit.fee ?? "",
  href: visit.href,
}));

const TREATMENTS: Row[] = [
  { name: "Anti-wrinkle injections", detail: "One area", price: fee("toxin-1"), href: "/treatments/anti-wrinkle-injections-oxford" },
  { name: "Profhilo", detail: "Single session", price: fee("profhilo"), href: "/treatments/profhilo-oxford" },
  { name: "Morpheus8", detail: "Full face", price: fee("morpheus-full-face"), href: "/treatments/morpheus8-oxford" },
  { name: "Lumecca IPL", detail: "Hands", price: fee("lumecca-hands"), href: "/treatments/lumecca-ipl-oxford" },
  { name: "Forma V", detail: "Single session", price: fee("forma-v"), href: "/treatments/votiva-forma-v-oxford" },
];

function Column({ title, rows, from }: { title: string; rows: Row[]; from: number }) {
  return (
    <div>
      <h3 className="font-serif text-[1.45rem] italic text-primary/70">
        <span className="focus-line" style={{ "--i": from } as CSSProperties}>
          {title}
        </span>
      </h3>
      <div className="ink-rule mt-4" />
      <ul className="mt-2">
        {rows.map((row) => (
          <li key={row.href + row.name}>
            <Link href={row.href} className="carte-row group py-3.5 text-primary">
              <span>
                <span className="block font-serif text-[1.3rem] leading-snug underline decoration-transparent underline-offset-[5px] transition-colors group-hover:decoration-primary/35">
                  {row.name}
                </span>
                {row.detail ? <span className="block text-[12.5px] text-muted-foreground">{row.detail}</span> : null}
              </span>
              <span className="font-serif text-[1.3rem] tabular-nums">{row.price}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TreatmentCarte() {
  const ref = useFocusPull<HTMLDivElement>();

  return (
    <section className="relative py-20 md:py-28" aria-labelledby="carte-heading">
      <div ref={ref} className="focus-pull container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="carte-heading" className="home-display text-[2.4rem] text-primary md:text-[3.2rem]">
            <FocusLines lines={["Consultations", <em key="t">& treatments</em>]} />
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
            A selection from the clinic's fees. Treatments are recommended only after Dr Inga has
            assessed whether they are right for you.
          </p>
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16 lg:gap-24">
          <Column title="Consultations" rows={CONSULTATIONS} from={2} />
          <Column title="Selected treatments" rows={TREATMENTS} from={3} />
        </div>

        <p className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-primary">
          <Link href="/pricing" className="underline decoration-primary/25 underline-offset-[6px] hover:decoration-primary">
            Full price list
          </Link>
          <Link href="/treatments" className="underline decoration-primary/25 underline-offset-[6px] hover:decoration-primary">
            All treatments
          </Link>
        </p>
      </div>
    </section>
  );
}
