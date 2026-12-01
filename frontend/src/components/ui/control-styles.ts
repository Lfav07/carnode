import { cn } from "@/lib/utils";

/** Shared look for text inputs, selects and textareas. */
export const controlClasses = cn(
  "h-11 w-full rounded-xl border border-input bg-muted/40 px-4 text-sm text-foreground",
  "placeholder:text-muted-foreground/70",
  "transition-[border-color,box-shadow,background-color] duration-200",
  "hover:border-foreground/25",
  "focus-visible:border-primary/60 focus-visible:bg-muted/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "aria-invalid:border-destructive/60 aria-invalid:focus-visible:ring-destructive/15",
);
