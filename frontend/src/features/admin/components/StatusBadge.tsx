import { Badge } from "@/components/ui/badge";
import type { BadgeVariant } from "@/components/ui/badge-variants";

type StatusVariant =
  | "available"
  | "rented"
  | "maintenance"
  | "deleted"
  | "pending"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled"
  | "default";

interface StatusBadgeProps {
  variant: StatusVariant;
  label: string;
}

const variantMap: Record<StatusVariant, BadgeVariant> = {
  available: "success",
  active: "success",
  rented: "info",
  confirmed: "info",
  maintenance: "warning",
  pending: "warning",
  deleted: "danger",
  cancelled: "danger",
  completed: "neutral",
  default: "neutral",
};

export function StatusBadge({ variant, label }: StatusBadgeProps) {
  return (
    <Badge variant={variantMap[variant]} size="sm" dot>
      {label}
    </Badge>
  );
}
