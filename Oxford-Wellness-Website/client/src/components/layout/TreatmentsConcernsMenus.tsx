import { Link } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { treatmentMegaMenu } from "@/data/treatmentCategories";
import { concernsMegaMenu } from "@/data/concerns";

export function TreatmentsMenuPanel({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <div
      id="treatments-mega-menu"
      className="treatment-menu absolute inset-x-0 top-full z-50 border-t border-border bg-white shadow-lg"
      role="menu"
    >
      <div className="container-page py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {treatmentMegaMenu.map((group) => (
            <div key={group.href}>
              <Link
                href={group.href}
                role="menuitem"
                onClick={() => onNavigate(group.href)}
                className="mb-3 block text-sm font-medium text-primary hover:text-secondary"
              >
                {group.title}
              </Link>
              <ul
                className={
                  group.items.length > 8
                    ? "grid grid-cols-2 gap-x-4 gap-y-2"
                    : "space-y-2"
                }
              >
                {group.items.map((item) => (
                  <li key={item.href + item.name}>
                    <Link
                      href={item.href}
                      role="menuitem"
                      onClick={() => onNavigate(item.href)}
                      className="block text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-6 border-t border-border/60 pt-5 text-sm">
          <Link
            href="/treatments"
            role="menuitem"
            onClick={() => onNavigate("/treatments")}
            className="text-muted-foreground hover:text-primary"
          >
            All treatments
          </Link>
          <Link
            href="/pricing"
            role="menuitem"
            onClick={() => onNavigate("/pricing")}
            className="text-muted-foreground hover:text-primary"
          >
            Prices and booking
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ConcernsMenuPanel({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <div
      id="concerns-mega-menu"
      className="treatment-menu absolute inset-x-0 top-full z-50 border-t border-border bg-white shadow-lg"
      role="menu"
    >
      <div className="container-page py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {concernsMegaMenu.map((group) => (
            <div key={group.title}>
              <p className="mb-3 text-sm font-medium text-primary">{group.title}</p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      role="menuitem"
                      onClick={() => onNavigate(item.href)}
                      className="block text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-border/60 pt-5">
          <Link
            href="/concerns"
            role="menuitem"
            onClick={() => onNavigate("/concerns")}
            className="text-sm text-muted-foreground hover:text-primary"
          >
            All concerns
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TreatmentsConcernsMobile({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <div className="mb-1 border-b border-border/50 pb-2">
      <Accordion type="multiple" className="w-full">
        <AccordionItem value="treatments" className="border-border/50">
          <AccordionTrigger className="py-3 text-base font-medium text-primary hover:no-underline">
            Treatments
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pb-2 pl-1">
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
              <Link
                href="/treatments"
                onClick={() => onNavigate("/treatments")}
                className="block py-1 text-sm text-muted-foreground hover:text-primary"
              >
                All treatments
              </Link>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="concerns" className="border-border/50">
          <AccordionTrigger className="py-3 text-base font-medium text-primary hover:no-underline">
            Concerns
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pb-2 pl-1">
              {concernsMegaMenu.map((group) => (
                <div key={group.title}>
                  <p className="mb-2 text-sm font-medium text-foreground">{group.title}</p>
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
              <Link
                href="/concerns"
                onClick={() => onNavigate("/concerns")}
                className="block py-1 text-sm text-muted-foreground hover:text-primary"
              >
                All concerns
              </Link>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
