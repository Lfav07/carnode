import { Users, Car, MapPin, CalendarDays, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { useAdminUsers } from "@/features/users/hooks/usersAdminHooks";
import { useAdminCars } from "@/features/cars/hooks/carsAdminHooks";
import { useAdminStores } from "@/features/stores/hooks/storesAdminHooks";
import { useAdminReserves } from "@/features/reserves/hooks/reservesAdminHooks";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CountUp } from "@/shared/components/CountUp";
import { Stagger, StaggerItem } from "@/shared/components/Reveal";
import { EmptyState } from "@/shared/components/states";
import { cn } from "@/lib/utils";
import { AdminPageHeader } from "../components/AdminPageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { getReserveStatusVariant } from "../utils/adminStatusUtils";

const statCards = [
  {
    key: "users",
    label: "Users",
    icon: Users,
    to: "/admin/users",
    tile: "bg-info/15 text-info",
  },
  {
    key: "cars",
    label: "Cars",
    icon: Car,
    to: "/admin/cars",
    tile: "bg-success/15 text-success",
  },
  {
    key: "stores",
    label: "Stores",
    icon: MapPin,
    to: "/admin/stores",
    tile: "bg-primary/15 text-primary",
  },
  {
    key: "reserves",
    label: "Reservations",
    icon: CalendarDays,
    to: "/admin/reserves",
    tile: "bg-warning/15 text-warning",
  },
];

export function AdminDashboardPage() {
  const usersQuery = useAdminUsers({
    page: 1,
    limit: 1,
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  const carsQuery = useAdminCars({
    page: 1,
    limit: 1,
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  const storesQuery = useAdminStores();
  const reservesQuery = useAdminReserves({
    page: 1,
    limit: 5,
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const counts = {
    users: usersQuery.data?.meta?.totalCount ?? 0,
    cars: carsQuery.data?.meta?.totalCount ?? 0,
    stores: Array.isArray(storesQuery.data) ? storesQuery.data.length : 0,
    reserves: reservesQuery.data?.meta?.totalCount ?? 0,
  };

  const isLoading = usersQuery.isLoading || carsQuery.isLoading || storesQuery.isLoading;

  const headCell =
    "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground";

  return (
    <div>
      <AdminPageHeader title="Admin Dashboard" subtitle="System overview" />

      {/* Stats Row */}
      <Stagger immediate className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <StaggerItem key={card.key}>
            <Link
              to={card.to}
              className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Card interactive className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{card.label}</p>
                    {isLoading ? (
                      <Skeleton className="mt-2 h-8 w-16" />
                    ) : (
                      <p className="mt-1 font-heading text-3xl font-bold">
                        <CountUp
                          value={counts[card.key as keyof typeof counts]}
                          className="num"
                        />
                      </p>
                    )}
                  </div>
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3",
                      card.tile,
                    )}
                  >
                    <card.icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
                  View {card.label.toLowerCase()}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </p>
              </Card>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Recent Reservations */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Recent Reservations</h2>
        {reservesQuery.isLoading ? (
          <Card className="overflow-hidden p-4" aria-busy>
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-6" />
              ))}
            </div>
          </Card>
        ) : reservesQuery.data?.data && reservesQuery.data.data.length > 0 ? (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className={headCell}>ID</th>
                    <th scope="col" className={headCell}>User</th>
                    <th scope="col" className={headCell}>Car</th>
                    <th scope="col" className={headCell}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reservesQuery.data.data.map((res) => (
                    <tr
                      key={res.id}
                      className="border-b border-border/60 transition-colors last:border-b-0 hover:bg-primary/5"
                    >
                      <td className="num px-4 py-3 text-sm text-foreground">
                        {res.id.slice(0, 8)}...
                      </td>
                      <td className="num px-4 py-3 text-sm text-muted-foreground">
                        {res.userId.slice(0, 8)}...
                      </td>
                      <td className="num px-4 py-3 text-sm text-muted-foreground">
                        {res.carId.slice(0, 8)}...
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          variant={getReserveStatusVariant(res.status)}
                          label={res.status}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ) : (
          <EmptyState
            icon={CalendarDays}
            title="No reservations yet"
            description="Reservations will appear here once they are created."
          />
        )}
      </div>
    </div>
  );
}
