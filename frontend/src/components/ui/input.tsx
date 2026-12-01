import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { controlClasses } from "./control-styles";

type InputProps = ComponentProps<"input"> & {
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  invalid?: boolean;
  wrapperClassName?: string;
};

export function Input({
  className,
  leftIcon,
  rightSlot,
  invalid,
  wrapperClassName,
  ...props
}: InputProps) {
  const input = (
    <input
      aria-invalid={invalid || props["aria-invalid"] || undefined}
      className={cn(
        controlClasses,
        leftIcon && "pl-11",
        rightSlot && "pr-11",
        className,
      )}
      {...props}
    />
  );

  if (!leftIcon && !rightSlot) return input;

  return (
    <div className={cn("relative", wrapperClassName)}>
      {leftIcon && (
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground [&_svg]:h-4 [&_svg]:w-4">
          {leftIcon}
        </span>
      )}
      {input}
      {rightSlot && (
        <span className="absolute top-1/2 right-2 -translate-y-1/2">
          {rightSlot}
        </span>
      )}
    </div>
  );
}
