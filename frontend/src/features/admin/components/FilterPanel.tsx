import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, RotateCcw, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterField {
  key: string;
  label: string;
  type: "select" | "date" | "text";
  options?: FilterOption[];
  placeholder?: string;
}

interface FilterPanelProps {
  fields: FilterField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onReset: () => void;
}

export function FilterPanel({
  fields,
  values,
  onChange,
  onReset,
}: FilterPanelProps) {
  const [open, setOpen] = useState(true);
  const uid = useId();
  const panelId = `${uid}-panel`;
  const activeCount = Object.values(values).filter((v) => v !== "").length;
  const hasActiveFilters = activeCount > 0;

  return (
    <div className="rounded-2xl border border-border bg-card/70 shadow-card backdrop-blur">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 rounded-lg text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          Filters
          {hasActiveFilters && (
            <span className="num rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">
              {activeCount}
            </span>
          )}
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              open && "rotate-180",
            )}
          />
        </button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={onReset}
          >
            Reset
          </Button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-4 border-t border-border px-4 py-4 sm:grid-cols-2 lg:grid-cols-4">
              {fields.map((field) => {
                const id = `${uid}-${field.key}`;
                return (
                  <div key={field.key} className="flex flex-col gap-1.5">
                    <Label htmlFor={id} className="text-xs text-muted-foreground">
                      {field.label}
                    </Label>
                    {field.type === "select" ? (
                      <Select
                        id={id}
                        className="h-10"
                        value={values[field.key] ?? ""}
                        onChange={(e) => onChange(field.key, e.target.value)}
                      >
                        <option value="">{field.placeholder ?? "All"}</option>
                        {field.options?.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </Select>
                    ) : (
                      <Input
                        id={id}
                        type={field.type === "date" ? "date" : "text"}
                        className="h-10"
                        value={values[field.key] ?? ""}
                        onChange={(e) => onChange(field.key, e.target.value)}
                        placeholder={field.type === "text" ? field.placeholder : undefined}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
