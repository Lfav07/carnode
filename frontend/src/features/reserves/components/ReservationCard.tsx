import { useState } from "react";
import { Calendar, Clock, MapPin, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { getReserveStatus } from "@/shared/config/status";
import type { UserReserveResponse } from "../types";

interface ReservationCardProps {
  reservation: UserReserveResponse;
  onCancel?: (id: string) => void;
  isCancelling?: boolean;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface StopProps {
  label: string;
  date: string;
  storeId: string;
  tone: string;
}

function TimelineStop({ label, date, storeId, tone }: StopProps) {
  return (
    <div className="relative flex items-start gap-3 pb-1">
      <div
        className={`relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${tone}`}
      >
        <Calendar className="h-3.5 w-3.5" />
      </div>
      <div>
        <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
          {label}
        </p>
        <p className="num text-sm font-semibold">{formatDate(date)}</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span className="num">{formatTime(date)}</span>
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            Store <span className="num">#{storeId.slice(-4).toUpperCase()}</span>
          </span>
        </p>
      </div>
    </div>
  );
}

export function ReservationCard({
  reservation,
  onCancel,
  isCancelling,
}: ReservationCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const status = getReserveStatus(reservation.status);
  const canCancel =
    reservation.status === "PENDING" || reservation.status === "CONFIRMED";

  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      {/* Status bar */}
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <Badge variant={status.variant} size="sm" dot>
          {status.label}
        </Badge>
        <span className="num text-[11px] text-muted-foreground">
          #{reservation.id.slice(-8).toUpperCase()}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Car reference */}
        <div className="mb-5">
          <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            Vehicle
          </p>
          <p className="num text-sm font-semibold">
            Car #{reservation.carId.slice(-6).toUpperCase()}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-5">
          <div
            aria-hidden
            className="absolute top-8 bottom-8 left-4 w-px -translate-x-1/2 bg-linear-to-b from-accent/60 to-highlight/60"
          />
          <TimelineStop
            label="Pickup"
            date={reservation.pickup.date}
            storeId={reservation.pickup.storeId}
            tone="bg-accent/15 text-accent"
          />
          <TimelineStop
            label="Return"
            date={reservation.returnInfo.date}
            storeId={reservation.returnInfo.storeId}
            tone="bg-highlight/15 text-highlight"
          />
        </div>

        {/* Pricing */}
        <div className="mt-6 flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3">
          <div>
            <p className="num text-[11px] text-muted-foreground">
              {reservation.pricing.days}{" "}
              {reservation.pricing.days === 1 ? "day" : "days"}
            </p>
            <p className="num text-xl font-bold">${reservation.pricing.subtotal}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-muted-foreground">Daily rate</p>
            <p className="num text-sm font-medium">${reservation.pricing.dailyRate}</p>
          </div>
        </div>

        {/* Cancel action */}
        {canCancel && onCancel && (
          <>
            <Button
              variant="outline"
              size="md"
              className="mt-4 w-full hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
              leftIcon={<XCircle className="h-4 w-4" />}
              onClick={() => setConfirmOpen(true)}
              disabled={isCancelling}
            >
              {isCancelling ? "Cancelling..." : "Cancel Reservation"}
            </Button>
            <ConfirmDialog
              open={confirmOpen}
              onOpenChange={setConfirmOpen}
              title="Cancel reservation"
              description="Are you sure you want to cancel this reservation? This action cannot be undone."
              confirmLabel="Cancel reservation"
              cancelLabel="Keep it"
              onConfirm={() => {
                setConfirmOpen(false);
                onCancel(reservation.id);
              }}
            />
          </>
        )}
      </div>
    </Card>
  );
}
