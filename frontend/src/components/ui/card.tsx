import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { useSpotlight } from "@/lib/useSpotlight";

type CardProps = ComponentProps<"div"> & {
  /** Hover lift + border glow + cursor-following highlight. */
  interactive?: boolean;
  variant?: "solid" | "glass";
};

export function Card({
  className,
  interactive = false,
  variant = "solid",
  onPointerMove,
  ...props
}: CardProps) {
  const spotlight = useSpotlight();

  return (
    <div
      className={cn(
        "rounded-2xl text-card-foreground",
        variant === "solid"
          ? "border border-border bg-card shadow-card"
          : "glass",
        interactive &&
          "hover-glow group transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-primary/35 hover:shadow-raised",
        className,
      )}
      onPointerMove={
        interactive
          ? (e) => {
              spotlight.onPointerMove(e);
              onPointerMove?.(e);
            }
          : onPointerMove
      }
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1.5 p-6", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("font-heading text-lg font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-3 border-t border-border p-6", className)}
      {...props}
    />
  );
}
