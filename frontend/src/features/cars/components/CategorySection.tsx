import { cn } from "@/lib/utils";
import { Reveal, Stagger, StaggerItem } from "@/shared/components/Reveal";
import { getCategoryStyle } from "@/shared/config/categories";
import type { CarUserResponse } from "../types";
import { CarCard } from "./CarCard";

interface CategorySectionProps {
  /** Upper-case category key, e.g. "ECONOMY". */
  category: string;
  cars: CarUserResponse[];
  onSelectCar?: (car: CarUserResponse) => void;
}

export function CategorySection({
  category,
  cars,
  onSelectCar,
}: CategorySectionProps) {
  const cat = getCategoryStyle(category);

  if (cars.length === 0) return null;

  return (
    <section className="relative" aria-label={`${cat.label} cars`}>
      <Reveal className="mb-8">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              cat.badge,
            )}
          >
            {cat.label}
          </span>
          <span className="num text-xs text-muted-foreground">
            {cars.length} {cars.length === 1 ? "car" : "cars"}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{cat.tagline}</p>
        <div
          aria-hidden
          className={cn("mt-5 h-px bg-linear-to-r", cat.line)}
        />
      </Reveal>

      <Stagger
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        stagger={0.05}
      >
        {cars.map((car) => (
          <StaggerItem key={car.id} className="h-full">
            <CarCard car={car} onSelect={onSelectCar} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
