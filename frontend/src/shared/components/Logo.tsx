import { cn } from "@/lib/utils";

/** Gradient "C" glyph. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-glow",
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="h-5 w-5 text-primary-foreground" fill="none">
        <path
          d="M42 22.5a14 14 0 1 0 0 19"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  suffix,
}: {
  className?: string;
  suffix?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-heading text-lg font-extrabold tracking-tight">
        Carnode
      </span>
      {suffix && (
        <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
          {suffix}
        </span>
      )}
    </span>
  );
}
