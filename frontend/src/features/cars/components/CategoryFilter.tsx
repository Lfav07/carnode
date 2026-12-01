import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { getCategoryStyle } from "@/shared/config/categories";

export interface CategoryFilterOption {
  /** Upper-case category key. */
  key: string;
  count: number;
}

interface CategoryFilterProps {
  options: CategoryFilterOption[];
  total: number;
  /** Active category key or "ALL". */
  value: string;
  onChange: (value: string) => void;
  /** Distinguishes the shared-layout pill when several filters exist. */
  id?: string;
}

/** Animated category chips (client-side filter). */
export function CategoryFilter({
  options,
  total,
  value,
  onChange,
  id = "category-filter",
}: CategoryFilterProps) {
  const items = [
    { key: "ALL", label: "All", count: total, dot: null as string | null },
    ...options.map((o) => {
      const cat = getCategoryStyle(o.key);
      return { key: o.key, label: cat.label, count: o.count, dot: cat.dot };
    }),
  ];

  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="mb-12 flex flex-wrap gap-2"
    >
      {items.map((item) => {
        const active = item.key === value;
        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.key)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "border-transparent text-primary-foreground"
                : "border-border bg-card/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                transition={spring.snappy}
                className="absolute inset-0 rounded-full bg-button-gradient shadow-glow"
              />
            )}
            <span className="relative flex items-center gap-2">
              {item.dot && !active && (
                <span aria-hidden className={cn("h-2 w-2 rounded-full", item.dot)} />
              )}
              {item.label}
              <span
                className={cn(
                  "num text-xs",
                  active ? "text-primary-foreground/80" : "text-muted-foreground/70",
                )}
              >
                {item.count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
