import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { controlClasses } from "./control-styles";

type SelectProps = ComponentProps<"select"> & {
  invalid?: boolean;
  wrapperClassName?: string;
};

/** Styled native select (keeps native keyboard/mobile behaviour and RHF register). */
export function Select({
  className,
  wrapperClassName,
  invalid,
  children,
  ...props
}: SelectProps) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <select
        aria-invalid={invalid || props["aria-invalid"] || undefined}
        className={cn(controlClasses, "appearance-none pr-10", className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
