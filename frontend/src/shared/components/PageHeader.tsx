import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

interface PageHeaderProps {
  kicker?: ReactNode;
  title: ReactNode;
  /** Rendered after the title with the brand gradient. */
  accent?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  size?: "lg" | "md";
  className?: string;
}

export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary",
        className,
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function PageHeader({
  kicker,
  title,
  accent,
  description,
  actions,
  size = "lg",
  className,
}: PageHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
        size === "lg" ? "mb-12" : "mb-8",
        className,
      )}
    >
      <div className="max-w-2xl">
        {kicker && <Kicker className="mb-4">{kicker}</Kicker>}
        <h1
          className={cn(
            "font-extrabold tracking-tight",
            size === "lg" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
          )}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-gradient">{accent}</span>
            </>
          )}
        </h1>
        {description && (
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
      )}
    </motion.header>
  );
}
