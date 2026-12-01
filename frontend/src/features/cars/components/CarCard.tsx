import type { KeyboardEvent } from "react";
import { ArrowRight, Calendar, Car } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getCategoryStyle } from "@/shared/config/categories";
import type { CarUserResponse } from "../types";
import { formatBrand, getBrandMonogram } from "../brandLogos";

interface CarCardProps {
  car: CarUserResponse;
  /** When provided the whole card becomes an actionable "Select" target. */
  onSelect?: (car: CarUserResponse) => void;
}

export function CarCard({ car, onSelect }: CarCardProps) {
  const isAvailable = car.availability === "available";
  const cat = getCategoryStyle(car.category);
  const interactiveProps = onSelect
    ? {
        role: "button" as const,
        tabIndex: 0,
        "aria-label": `Select ${formatBrand(car.brand)} ${car.model}`,
        onClick: () => onSelect(car),
        onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(car);
          }
        },
      }
    : {};

  return (
    <Card
      interactive
      className={cn(
        "flex h-full flex-col overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onSelect && "cursor-pointer",
      )}
      {...interactiveProps}
    >
      {/* Visual area */}
      <div
        className={cn(
          "relative flex h-40 items-center justify-center bg-linear-to-br",
          cat.gradient,
        )}
      >
        <div className="absolute top-4 right-4 h-14 w-14 rounded-full border border-foreground/10 transition-transform duration-500 group-hover:scale-125" />
        <div className="absolute top-7 right-7 h-7 w-7 rounded-full border border-foreground/10" />

        <div
          className={cn(
            "flex h-20 w-20 items-center justify-center rounded-2xl border border-foreground/10 bg-background/55 font-heading text-3xl font-extrabold backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3",
            cat.text,
          )}
        >
          {getBrandMonogram(car.brand)}
        </div>

        <Badge
          dot
          size="sm"
          variant={isAvailable ? "success" : "danger"}
          className="absolute top-4 left-4 backdrop-blur-sm"
        >
          {car.availability}
        </Badge>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
          {formatBrand(car.brand)}
        </p>
        <h3 className="text-lg leading-tight font-semibold">{car.model}</h3>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span className="num">{car.year}</span>
          </span>
          <span className={cn("rounded-full px-2.5 py-1 font-medium", cat.badge)}>
            {cat.label === "Other" ? car.category : cat.label}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-6">
          <div>
            <span className="text-[11px] text-muted-foreground">from</span>
            <p className="num text-2xl font-bold">
              ${car.dailyRate}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                /day
              </span>
            </p>
          </div>
          {onSelect ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs font-semibold text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
              Select
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
              <Car className="h-4 w-4" />
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
