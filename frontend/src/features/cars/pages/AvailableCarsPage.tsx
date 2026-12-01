import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Car, CalendarDays, MapPin } from "lucide-react";
import { useAvailableCars } from "@/features/reserves/hooks/reservesHooks";
import { getStores } from "@/features/stores/api/storesApi";
import { CAR_CATEGORIES } from "@/features/cars/schemas/carsSchema";
import { CategorySection } from "@/features/cars/components/CategorySection";
import { CategoryFilter } from "@/features/cars/components/CategoryFilter";
import { BookingConfirmationModal } from "@/features/reserves/components/BookingConfirmationModal";
import type { CarUserResponse } from "@/features/cars/types";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageShell } from "@/shared/components/PageShell";
import { PageHeader } from "@/shared/components/PageHeader";
import {
  CardGridSkeleton,
  EmptyState,
  ErrorState,
} from "@/shared/components/states";

const shortDate = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

export function AvailableCarsPage() {
  const [searchParams] = useSearchParams();
  const storeId = searchParams.get("storeId");
  const pickup = searchParams.get("pickup");
  const returnDate = searchParams.get("return");

  const [selectedCar, setSelectedCar] = useState<CarUserResponse | null>(null);
  const [activeCategory, setActiveCategory] = useState("ALL");

  const params =
    pickup && returnDate
      ? { pickupDate: pickup, returnDate: returnDate }
      : null;

  const { data: cars, isLoading, error } = useAvailableCars(params);

  const { data: stores } = useQuery({
    queryKey: ["stores", "user", "all"],
    queryFn: () => getStores(),
    staleTime: 60000,
  });
  const store = stores?.find((s) => s.id === storeId);

  const groupedCars = useMemo(() => {
    if (!cars) return {};
    const groups: Record<string, CarUserResponse[]> = {};
    for (const category of CAR_CATEGORIES) {
      groups[category] = [];
    }
    for (const car of cars) {
      const category = car.category.toUpperCase();
      if (groups[category]) {
        groups[category].push(car);
      }
    }
    return groups;
  }, [cars]);

  const hasCars = cars && cars.length > 0;

  const pickupDate = pickup ? new Date(pickup) : null;
  const returnDateObj = returnDate ? new Date(returnDate) : null;
  const days =
    pickupDate && returnDateObj
      ? Math.max(
          1,
          Math.ceil(
            (returnDateObj.getTime() - pickupDate.getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : null;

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
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 rounded-lg text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to search
      </Link>

      <PageHeader
        kicker="Available cars"
        title="Find your"
        accent="perfect ride."
        size="md"
        className="mb-6"
      />

      {/* Search summary strip */}
      {pickupDate && returnDateObj && (
        <div className="glass sticky top-24 z-30 mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl px-5 py-3.5 text-sm">
          <span className="inline-flex items-center gap-2 font-medium">
            <MapPin className="h-4 w-4 text-primary" />
            {store ? `${store.location.name}, ${store.location.city}` : "Selected store"}
          </span>
          <span className="inline-flex items-center gap-2 text-muted-foreground">
            <CalendarDays className="h-4 w-4 text-accent" />
            <span className="num">{shortDate(pickupDate)}</span>
            <ArrowRight className="h-3.5 w-3.5" />
            <span className="num">{shortDate(returnDateObj)}</span>
            {days !== null && (
              <Badge size="sm" variant="neutral" className="ml-1">
                {days} {days === 1 ? "day" : "days"}
              </Badge>
            )}
          </span>
          {cars && (
            <Badge variant="success" dot className="sm:ml-auto">
              {cars.length} {cars.length === 1 ? "car" : "cars"} available
            </Badge>
          )}
        </div>
      )}

      {isLoading && <CardGridSkeleton count={8} />}

      {error && (
        <ErrorState
          icon={Car}
          title="Something went wrong"
          description="Unable to load available cars. Please try again."
          action={
            <ButtonLink
              to="/"
              variant="secondary"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Go back
            </ButtonLink>
          }
        />
      )}

      {!isLoading && !error && !hasCars && (
        <EmptyState
          icon={Car}
          title="No cars available"
          description="No cars are available for the selected dates. Try different dates."
          action={
            <ButtonLink
              to="/"
              variant="secondary"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Modify search
            </ButtonLink>
          }
        />
      )}

      {!isLoading && !error && hasCars && (
        <>
          <CategoryFilter
            id="available-filter"
            options={options}
            total={cars.length}
            value={activeCategory}
            onChange={setActiveCategory}
          />
          <div className="space-y-20">
            {visibleCategories.map((category) => (
              <CategorySection
                key={`${activeCategory}-${category}`}
                category={category}
                cars={groupedCars[category] ?? []}
                onSelectCar={setSelectedCar}
              />
            ))}
          </div>
        </>
      )}

      {/* Confirmation Modal */}
      {selectedCar && storeId && pickup && returnDate && (
        <BookingConfirmationModal
          car={selectedCar}
          storeId={storeId}
          pickupDate={pickup}
          returnDate={returnDate}
          onClose={() => setSelectedCar(null)}
        />
      )}
    </PageShell>
  );
}
