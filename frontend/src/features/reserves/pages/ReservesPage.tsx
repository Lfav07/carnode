import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/button";
import { PageShell } from "@/shared/components/PageShell";
import { PageHeader } from "@/shared/components/PageHeader";
import { Stagger, StaggerItem } from "@/shared/components/Reveal";
import {
  CardGridSkeleton,
  EmptyState,
  ErrorState,
} from "@/shared/components/states";
import { useReserves, useCancelReserve } from "../hooks/reservesHooks";
import { ReservationCard } from "../components/ReservationCard";
import type { ReserveStatus } from "../types";

type TabKey = "all" | "upcoming" | "past" | "cancelled";

const TABS: { key: TabKey; label: string; statuses?: ReserveStatus[] }[] = [
  { key: "all", label: "All" },
  { key: "upcoming", label: "Upcoming", statuses: ["PENDING", "CONFIRMED", "ACTIVE"] },
  { key: "past", label: "Past", statuses: ["COMPLETED"] },
  { key: "cancelled", label: "Cancelled", statuses: ["CANCELLED"] },
];

export function ReservesPage() {
  const { data, isLoading, error } = useReserves();
  const cancelReserve = useCancelReserve();
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [tab, setTab] = useState<TabKey>("all");

  const reservations = useMemo(() => data ?? [], [data]);
  const hasReservations = reservations.length > 0;

  const counts = useMemo(() => {
    const result = {} as Record<TabKey, number>;
    for (const t of TABS) {
      result[t.key] = t.statuses
        ? reservations.filter((r) => t.statuses!.includes(r.status)).length
        : reservations.length;
    }
    return result;
  }, [reservations]);

  const activeStatuses = TABS.find((t) => t.key === tab)?.statuses;
  const visible = activeStatuses
    ? reservations.filter((r) => activeStatuses.includes(r.status))
    : reservations;

  function handleCancel(id: string) {
    setCancellingId(id);
    cancelReserve.mutate(id, {
      onSettled: () => {
        setCancellingId(null);
      },
    });
  }

  return (
    <PageShell>
      <PageHeader
        kicker="Your bookings"
        title="My"
        accent="reservations."
        description="View and manage all your car reservations in one place. Track upcoming trips and review past bookings."
      />

      {isLoading && <CardGridSkeleton count={6} className="xl:grid-cols-3" />}

      {error && (
        <ErrorState
          icon={AlertTriangle}
          title="Unable to load reservations"
          description="Something went wrong while fetching your bookings. Please try again later."
        />
      )}

      {!isLoading && !error && !hasReservations && (
        <EmptyState
          icon={CalendarDays}
          title="No reservations yet"
          description="You haven't made any reservations. Browse our fleet and book your first ride!"
          action={<ButtonLink to="/cars">Browse cars</ButtonLink>}
        />
      )}

      {!isLoading && !error && hasReservations && (
        <>
          <div
            role="tablist"
            aria-label="Filter reservations"
            className="mb-10 inline-flex flex-wrap gap-1 rounded-2xl border border-border bg-card/60 p-1"
          >
            {TABS.map((t) => {
              const active = t.key === tab;
              return (
                <button
                  key={t.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "relative rounded-xl px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="reserves-tab"
                      transition={spring.snappy}
                      className="absolute inset-0 rounded-xl bg-muted"
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {t.label}
                    <span className="num text-xs text-muted-foreground">
                      {counts[t.key]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {visible.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="Nothing here"
              description="No reservations match this filter."
            />
          ) : (
            <Stagger
              key={tab}
              immediate
              stagger={0.06}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((reservation) => (
                <StaggerItem key={reservation.id} className="h-full">
                  <ReservationCard
                    reservation={reservation}
                    onCancel={handleCancel}
                    isCancelling={cancellingId === reservation.id}
                  />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </>
      )}
    </PageShell>
  );
}
