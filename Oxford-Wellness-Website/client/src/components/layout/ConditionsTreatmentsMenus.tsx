import { useState } from "react";
import { Link } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { treatmentMegaMenu } from "@/data/treatmentCategories";
import { conditionsMegaMenu } from "@/data/conditions";
import { cn } from "@/lib/utils";

type MegaGroup = {
  title: string;
  href: string;
  items: { name: string; href: string }[];
};

function RailMegaPanel({
  id,
  overviewHref,
  overviewLabel,
  groups,
  onNavigate,
}: {
  id: string;
  overviewHref: string;
  overviewLabel: string;
  groups: MegaGroup[];
  onNavigate: (href: string) => void;
}) {
  const [activeHref, setActiveHref] = useState(groups[0]?.href ?? overviewHref);
  const active = groups.find((g) => g.href === activeHref) ?? groups[0];

  return (
    <div
      id={id}
      className="treatment-menu absolute inset-x-0 top-full z-50 border-t border-[#F5ECDC]/15 bg-[#F5ECDC] text-[#293C56] shadow-lg"
      role="menu"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(12rem,16rem)_1fr] gap-0 px-6 sm:px-10 lg:px-14 xl:px-20">
        <aside className="border-r border-[#293C56]/10 py-7 pr-5">
          <Link
            href={overviewHref}
            role="menuitem"
            onClick={() => onNavigate(overviewHref)}
            className="mb-4 flex items-center justify-between rounded-md bg-[#293C56] px-3 py-2.5 text-sm font-medium text-[#F5ECDC] transition-colors hover:bg-[#293C56]/90"
          >
            <span>{overviewLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
          <ul className="space-y-1">
            {groups.map((group) => {
              const selected = group.href === active?.href;
              return (
                <li key={group.href}>
                  <button
                    type="button"
                    role="menuitem"
                    onMouseEnter={() => setActiveHref(group.href)}
                    onFocus={() => setActiveHref(group.href)}
                    onClick={() => {
                      setActiveHref(group.href);
                      onNavigate(group.href);
                    }}
                    className={cn(
                      "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                      selected
                        ? "bg-white text-[#293C56] font-medium"
                        : "text-[#293C56]/80 hover:bg-white/70 hover:text-[#293C56]",
                    )}
                  >
                    {group.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="py-7 pl-8">
          {active ? (
            <>
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-sans text-xl font-medium tracking-[-0.02em] text-[#293C56] md:text-2xl">{active.title}</h3>
                <Link
                  href={active.href}
                  role="menuitem"
                  onClick={() => onNavigate(active.href)}
                  className="text-sm text-[#293C56]/70 transition-colors hover:text-[#293C56]"
                >
                  View full category →
                </Link>
              </div>
              <ul className="grid grid-cols-1 gap-x-10 gap-y-2.5 sm:grid-cols-2">
                {active.items.map((item) => (
                  <li key={item.href + item.name}>
                    <Link
                      href={item.href}
                      role="menuitem"
                      onClick={() => onNavigate(item.href)}
                      className="block text-sm text-[#293C56]/80 transition-colors hover:text-[#293C56]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>

      <div className="border-t border-[#293C56]/10 bg-[#F5ECDC]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5 sm:px-10 lg:px-14 xl:px-20">
          <p className="text-sm text-[#293C56]/75">Not sure which option fits? Book a consultation.</p>
          <Link
            href="/book"
            role="menuitem"
            onClick={() => onNavigate("/book")}
            className="inline-flex items-center rounded-full bg-[#293C56] px-4 py-2 text-sm font-medium text-[#F5ECDC] transition-colors hover:bg-[#293C56]/90"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TreatmentsMenuPanel({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <RailMegaPanel
      id="treatments-mega-menu"
      overviewHref="/treatments"
      overviewLabel="All treatments overview"
      groups={treatmentMegaMenu}
      onNavigate={onNavigate}
    />
  );
}

export function ConditionsMenuPanel({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <RailMegaPanel
      id="conditions-mega-menu"
      overviewHref="/conditions"
      overviewLabel="All conditions overview"
      groups={conditionsMegaMenu}
      onNavigate={onNavigate}
    />
  );
}

export function ConditionsTreatmentsMobile({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <div className="mb-1 border-b border-border/50 pb-2">
      <Accordion type="multiple" className="w-full">
        <AccordionItem value="conditions" className="border-border/50">
          <AccordionTrigger className="py-3 text-base font-medium text-primary hover:no-underline">
            Conditions
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pb-2 pl-1">
              <Link
                href="/conditions"
                onClick={() => onNavigate("/conditions")}
                className="block py-1 text-sm font-medium text-foreground hover:text-primary"
              >
                All conditions
              </Link>
              {conditionsMegaMenu.map((group) => (
                <div key={group.href}>
                  <Link
                    href={group.href}
                    onClick={() => onNavigate(group.href)}
                    className="mb-2 block text-sm font-medium text-foreground hover:text-primary"
                  >
                    {group.title}
                  </Link>
                  <ul className="space-y-1.5 pl-3">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => onNavigate(item.href)}
                          className="block py-1 text-sm text-muted-foreground hover:text-primary"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="treatments" className="border-border/50">
          <AccordionTrigger className="py-3 text-base font-medium text-primary hover:no-underline">
            Treatments
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pb-2 pl-1">
              <Link
                href="/treatments"
                onClick={() => onNavigate("/treatments")}
                className="block py-1 text-sm font-medium text-foreground hover:text-primary"
              >
                All treatments
              </Link>
              {treatmentMegaMenu.map((group) => (
                <div key={group.href}>
                  <Link
                    href={group.href}
                    onClick={() => onNavigate(group.href)}
                    className="mb-2 block text-sm font-medium text-foreground hover:text-primary"
                  >
                    {group.title}
                  </Link>
                  <ul className="space-y-1.5 pl-3">
                    {group.items.map((item) => (
                      <li key={item.href + item.name}>
                        <Link
                          href={item.href}
                          onClick={() => onNavigate(item.href)}
                          className="block py-1 text-sm text-muted-foreground hover:text-primary"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
