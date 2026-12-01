import type { BadgeVariant } from "@/components/ui/badge-variants";

export interface StatusStyle {
  label: string;
  variant: BadgeVariant;
}

/** Reservation statuses (user + admin). */
export const RESERVE_STATUS: Record<string, StatusStyle> = {
  PENDING: { label: "Pending", variant: "warning" },
  CONFIRMED: { label: "Confirmed", variant: "info" },
  ACTIVE: { label: "Active", variant: "success" },
  COMPLETED: { label: "Completed", variant: "neutral" },
  CANCELLED: { label: "Cancelled", variant: "danger" },
};

/** Car inventory statuses (admin). */
export const CAR_STATUS: Record<string, StatusStyle> = {
  AVAILABLE: { label: "Available", variant: "success" },
  RENTED: { label: "Rented", variant: "info" },
  MAINTENANCE: { label: "Maintenance", variant: "warning" },
  DELETED: { label: "Deleted", variant: "danger" },
};

export function getReserveStatus(status: string): StatusStyle {
  return RESERVE_STATUS[status] ?? { label: status, variant: "neutral" };
}

export function getCarStatus(status: string): StatusStyle {
  return CAR_STATUS[status] ?? { label: status, variant: "neutral" };
}
