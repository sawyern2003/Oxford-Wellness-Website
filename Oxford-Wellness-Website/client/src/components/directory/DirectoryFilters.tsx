import { cn } from "@/lib/utils";

export type DirectoryFilterOption = {
  id: string;
  label: string;
  count: number;
};

type DirectoryFiltersProps = {
  options: DirectoryFilterOption[];
  activeId: string;
  onChange: (id: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  className?: string;
};

export default function DirectoryFilters({
  options,
  activeId,
  onChange,
  search,
  onSearchChange,
  searchPlaceholder = "Search by name",
  className,
}: DirectoryFiltersProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <label className="block">
        <span className="sr-only">Search</span>
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className={cn(
            "h-11 w-full max-w-md border border-border bg-background px-4 text-sm text-foreground",
            "placeholder:text-muted-foreground/70",
            "focus:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          )}
        />
      </label>

      <nav aria-label="Filter by group">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {options.map((option) => {
            const active = option.id === activeId;
            return (
              <li key={option.id}>
                <button
                  type="button"
                  onClick={() => onChange(option.id)}
                  className={cn(
                    "text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    active
                      ? "font-medium text-primary underline decoration-primary/40 underline-offset-4"
                      : "text-muted-foreground hover:text-primary",
                  )}
                  aria-current={active ? "true" : undefined}
                >
                  {option.label}
                  <span className="ml-1.5 tabular-nums text-muted-foreground/80">
                    {option.count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
