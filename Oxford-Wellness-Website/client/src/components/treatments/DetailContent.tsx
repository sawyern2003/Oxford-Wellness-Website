import type { ReactNode } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link } from "wouter";

export function DetailSection({
  heading,
  aside,
  children,
  id,
}: {
  heading: string;
  aside?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="guide-chapter">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5">
        <h2 className="guide-heading">{heading}</h2>
        {aside}
      </div>
      <div className="min-w-0 space-y-5 text-base leading-[1.75] text-foreground">{children}</div>
    </section>
  );
}

export function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2.5 pl-5 marker:text-primary/55">
      {items.map((item) => <li className="pl-1.5" key={item}>{item}</li>)}
    </ul>
  );
}

export function DetailDisclosure({
  title,
  children,
  testId,
}: {
  title: string;
  children: ReactNode;
  testId?: string;
}) {
  return (
    <details className="group">
      <summary
        data-testid={testId}
        className="flex min-h-12 cursor-pointer list-none items-start justify-between gap-5 py-4 font-medium leading-relaxed text-primary hover:underline hover:underline-offset-4 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden"
      >
        {title}
        <Plus
          aria-hidden="true"
          size={19}
          strokeWidth={1.5}
          className="mt-1 shrink-0 group-open:rotate-45 motion-safe:transition-transform"
        />
      </summary>
      <div className="max-w-[65ch] space-y-4 pb-6 text-muted-foreground">{children}</div>
    </details>
  );
}

export function DetailLinks({
  heading,
  links,
  aside,
}: {
  heading: string;
  links: { href: string; name: string; description?: string }[];
  aside?: ReactNode;
}) {
  return (
    <DetailSection heading={heading} aside={aside}>
      <ul className="divide-y divide-primary/15">
        {links.map(({ href, name, description }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex items-baseline justify-between gap-5 py-4 text-primary focus-visible:outline-offset-4"
            >
              <span>
                <span className="block font-serif text-2xl leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {name}
                </span>
                {description && (
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </span>
                )}
              </span>
              <ArrowRight aria-hidden="true" size={18} strokeWidth={1.5} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}
