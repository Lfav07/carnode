import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: ReactNode;
  className?: string;
  /** Max content width class, default `max-w-7xl`. */
  width?: string;
  /** Vertically centre content (auth pages). */
  centered?: boolean;
  /** Drop the decorative blobs (admin). */
  plain?: boolean;
}

/** Page frame: aurora blobs, grain texture and the standard container. */
export function PageShell({
  children,
  className,
  width = "max-w-7xl",
  centered = false,
  plain = false,
}: PageShellProps) {
  return (
    <div
      className={cn(
        "app-page grain relative isolate overflow-x-clip",
        centered && "flex items-center justify-center",
      )}
    >
      {!plain && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute top-10 left-[12%] h-[420px] w-[420px] animate-aurora-drift rounded-full bg-primary/10 blur-[110px] will-change-transform dark:bg-primary/15" />
          <div className="absolute top-1/3 right-[8%] h-[340px] w-[340px] animate-aurora-drift-slow rounded-full bg-accent/10 blur-[100px] will-change-transform" />
        </div>
      )}
      <div
        className={cn(
          "relative z-10 mx-auto w-full px-6 pt-10 pb-24",
          width,
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
