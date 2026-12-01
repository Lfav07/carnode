import { useMemo, useState } from "react";
import { Car } from "lucide-react";
import { useCars } from "../hooks/carsHooks";
import { CAR_CATEGORIES } from "../schemas/carsSchema";
import { CategorySection } from "../components/CategorySection";
import { CategoryFilter } from "../components/CategoryFilter";
import { PageShell } from "@/shared/components/PageShell";
import { PageHeader } from "@/shared/components/PageHeader";
import {
  CardGridSkeleton,
  EmptyState,
  ErrorState,
} from "@/shared/components/states";

export function CarsPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const { data, isLoading, error } = useCars({
    page: 1,
    limit: 100,
    sortBy: "createdAt",
    sortOrder: "desc",
    status: "AVAILABLE",
  });

  const groupedCars = useMemo(() => {
    if (!data?.data) return {};

    const groups: Record<string, typeof data.data> = {};

    for (const category of CAR_CATEGORIES) {
      groups[category] = [];
    }

    for (const car of data.data) {
      const category = car.category.toUpperCase();
      if (groups[category]) {
        groups[category].push(car);
      }
    }

    return groups;
  }, [data]);

  const hasCars = Object.values(groupedCars).some((cars) => cars.length > 0);
  const total = Object.values(groupedCars).reduce((n, c) => n + c.length, 0);
  const options = CAR_CATEGORIES.map((key) => ({
    key,
    count: groupedCars[key]?.length ?? 0,
  })).filter((o) => o.count > 0);

  const visibleCategories =
    activeCategory === "ALL"
      ? CAR_CATEGORIES
      : CAR_CATEGORIES.filter((c) => c === activeCategory);

  return (
    <PageShell>
      <PageHeader
        kicker="Our fleet"
        title="Find your"
        accent="perfect ride."
        description="Browse our complete collection of available vehicles, organized by category to help you find exactly what you need."
      />

      {isLoading && <CardGridSkeleton />}

      {error && (
        <ErrorState
          icon={Car}
          title="Unable to load cars"
          description="Something went wrong while fetching our fleet. Please try again later."
        />
      )}

      {!isLoading && !error && !hasCars && (
        <EmptyState
          icon={Car}
          title="No cars available"
          description="We don't have any cars available at the moment. Check back soon!"
        />
      )}

      {!isLoading && !error && hasCars && (
        <>
          <CategoryFilter
            options={options}
            total={total}
            value={activeCategory}
            onChange={setActiveCategory}
          />
          <div className="space-y-20">
            {visibleCategories.map((category) => (
              <CategorySection
                key={`${activeCategory}-${category}`}
                category={category}
                cars={groupedCars[category] ?? []}
              />
            ))}
          </div>
        </>
      )}
    </PageShell>
  );
}
