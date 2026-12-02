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
    <div className={cn("space-y-5", className)}>
      <label className="block">
        <span className="sr-only">Search</span>
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className={cn(
            "h-11 w-full max-w-md rounded-full border border-border bg-card px-5 text-sm text-foreground",
            "placeholder:text-muted-foreground/70",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          )}
        />
      </label>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by group">
        {options.map((option) => {
          const active = option.id === activeId;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(option.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/70 bg-card/70 text-foreground hover:border-primary/40",
              )}
            >
              <span>{option.label}</span>
              <span
                className={cn(
                  "tabular-nums text-xs",
                  active ? "text-primary-foreground/80" : "text-muted-foreground",
                )}
              >
                {option.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
