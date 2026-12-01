import { useState } from "react";
import { useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";
import { useAuth } from "@/features/auth/AuthProvider";
import { useCreateReserve } from "@/features/reserves/hooks/reservesHooks";
import { useQuery } from "@tanstack/react-query";
import { getStores } from "@/features/stores/api/storesApi";
import type { CarUserResponse } from "@/features/cars/types";
import { formatBrand, getBrandMonogram } from "@/features/cars/brandLogos";
import { getCategoryStyle } from "@/shared/config/categories";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface BookingConfirmationModalProps {
  car: CarUserResponse;
  storeId: string;
  pickupDate: string;
  returnDate: string;
  onClose: () => void;
}

const stateMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.2, ease: EASE },
};

function formatDay(d: Date) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatClock(d: Date) {
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

function AnimatedCheck() {
  return (
    <motion.svg
      viewBox="0 0 52 52"
      className="mx-auto mb-5 h-16 w-16 text-success"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <motion.circle
        cx="26"
        cy="26"
        r="23"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      />
      <motion.path
        d="M15 27.5l8 8 15-17"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.45 }}
      />
    </motion.svg>
  );
}

export function BookingConfirmationModal({
  car,
  storeId,
  pickupDate,
  returnDate,
  onClose,
}: BookingConfirmationModalProps) {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const createReserve = useCreateReserve();
  // Local open state lets the dialog play its exit transition before the
  // parent unmounts it (onClose is invoked once the transition completes).
  const [open, setOpen] = useState(true);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const { data: stores } = useQuery({
    queryKey: ["stores", "user", "all"],
    queryFn: () => getStores(),
    staleTime: 60000,
  });

  const store = stores?.find((s) => s.id === storeId);
  const cat = getCategoryStyle(car.category);

  const pickup = new Date(pickupDate);
  const ret = new Date(returnDate);

  const days = Math.max(
    1,
    Math.ceil((ret.getTime() - pickup.getTime()) / (1000 * 60 * 60 * 24)),
  );
  const dailyRate = parseFloat(car.dailyRate);
  const total = (dailyRate * days).toFixed(2);

  async function handleConfirm() {
    if (!isAuthenticated) {
      login();
      return;
    }

    setStatus("submitting");

    try {
      await createReserve.mutateAsync({
        carId: car.id,
        pickup: { date: pickupDate, storeId },
        returnInfo: { date: returnDate, storeId },
      });
      setStatus("success");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to create reservation";
      setErrorMessage(message);
      setStatus("error");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm Reservation</DialogTitle>
          <DialogDescription>
            Review your trip details before booking.
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <AnimatePresence mode="wait" initial={false}>
            {status === "success" ? (
              <motion.div key="success" {...stateMotion} className="py-6 text-center">
                <AnimatedCheck />
                <h3 className="text-xl font-semibold">Reservation Confirmed!</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your reservation has been created successfully.
                </p>
                <Button
                  className="mt-6"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate("/reserves")}
                >
                  View My Reservations
                </Button>
              </motion.div>
            ) : status === "error" ? (
              <motion.div key="error" {...stateMotion} className="py-6 text-center">
                <AlertCircle className="mx-auto mb-4 h-14 w-14 text-destructive" />
                <h3 className="text-xl font-semibold">Reservation Failed</h3>
                <p className="mt-2 text-sm text-destructive/90">{errorMessage}</p>
                <Button
                  variant="secondary"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Try Again
                </Button>
              </motion.div>
            ) : (
              <motion.div key="details" {...stateMotion}>
                {/* Car details */}
                <div className="mb-5 flex items-center gap-4 rounded-xl bg-muted/60 p-4">
                  <div
                    className={cn(
                      "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br font-heading text-lg font-extrabold",
                      cat.gradient,
                      cat.text,
                    )}
                  >
                    {getBrandMonogram(car.brand)}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {formatBrand(car.brand)}
                    </p>
                    <p className="font-heading text-base font-semibold">
                      {car.model} <span className="num font-medium">({car.year})</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{car.category}</p>
                  </div>
                </div>

                {/* Reservation details */}
                <dl className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs text-muted-foreground">Pickup &amp; Return</dt>
                      <dd className="font-medium">
                        {store
                          ? `${store.location.name}, ${store.location.city}`
                          : "Loading..."}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Calendar className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs text-muted-foreground">Pickup</dt>
                      <dd className="font-medium">
                        {formatDay(pickup)} at {formatClock(pickup)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-highlight/15 text-highlight">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs text-muted-foreground">Return</dt>
                      <dd className="font-medium">
                        {formatDay(ret)} at {formatClock(ret)}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Price breakdown */}
                <div className="mt-5 space-y-2 rounded-xl border border-border bg-muted/40 p-4 text-sm">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Daily rate</span>
                    <span className="num">${car.dailyRate}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Duration</span>
                    <span className="num">
                      {days} {days === 1 ? "day" : "days"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="font-medium">Total</span>
                    <span className="num text-xl font-bold">${total}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogBody>

        {(status === "idle" || status === "submitting") && (
          <DialogFooter>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              loading={createReserve.isPending}
              onClick={handleConfirm}
            >
              {createReserve.isPending ? "Confirming..." : "Confirm Reservation"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
