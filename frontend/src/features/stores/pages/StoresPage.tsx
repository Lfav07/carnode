import { useMemo, useState } from "react";
import { MapPin, Search, X } from "lucide-react";
import { useStores } from "../hooks/storesHooks";
import { StoreCard } from "../components/StoreCard";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/shared/components/PageShell";
import { PageHeader } from "@/shared/components/PageHeader";
import { Stagger, StaggerItem } from "@/shared/components/Reveal";
import {
  CardGridSkeleton,
  EmptyState,
  ErrorState,
} from "@/shared/components/states";

export function StoresPage() {
  const { data, isLoading, error } = useStores();
  const [query, setQuery] = useState("");

  const stores = useMemo(() => data ?? [], [data]);
  const hasStores = stores.length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stores;
    return stores.filter(
      (s) =>
        s.location.name.toLowerCase().includes(q) ||
        s.location.city.toLowerCase().includes(q),
    );
  }, [stores, query]);

  return (
    <PageShell>
      <PageHeader
        kicker="Our locations"
        title="Find a store"
        accent="near you."
        description="Pick up your car from any of our convenient locations across the city. Find the store closest to you."
      />

      {isLoading && <CardGridSkeleton count={8} />}

      {error && (
        <ErrorState
          icon={MapPin}
          title="Unable to load stores"
          description="Something went wrong while fetching our locations. Please try again later."
        />
      )}

      {!isLoading && !error && !hasStores && (
        <EmptyState
          icon={MapPin}
          title="No stores available"
          description="We don't have any store locations yet. Check back soon!"
        />
      )}

      {!isLoading && !error && hasStores && (
        <>
          <div className="mb-10 max-w-md">
            <Input
              type="search"
              aria-label="Search stores"
              placeholder="Search by name or city"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<Search />}
              rightSlot={
                query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : undefined
              }
              className="[&::-webkit-search-cancel-button]:appearance-none"
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No matching stores"
              description={`Nothing matched "${query}". Try a different name or city.`}
            />
          ) : (
            <Stagger
              immediate
              stagger={0.05}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filtered.map((store) => (
                <StaggerItem key={store.id} className="h-full">
                  <StoreCard store={store} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </>
      )}
    </PageShell>
  );
}
