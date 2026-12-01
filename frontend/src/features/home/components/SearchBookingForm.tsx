import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, spring } from "@/lib/motion";
import { useSpotlight } from "@/lib/useSpotlight";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { StoreResponse } from "@/features/stores/types";
import { StoreAutocomplete } from "./StoreAutocomplete";

const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00",
];

const bookingFormSchema = z
  .object({
    store: z
      .object({
        id: z.string().min(1),
        location: z.object({ name: z.string(), city: z.string() }),
      })
      .nullable()
      .refine((val) => val !== null, "Please select a store"),
    pickupDate: z.string().min(1, "Pickup date is required"),
    pickupTime: z.string().min(1, "Pickup time is required"),
    returnDate: z.string().min(1, "Return date is required"),
    returnTime: z.string().min(1, "Return time is required"),
  })
  .refine(
    (data) => {
      if (!data.pickupDate || !data.pickupTime || !data.returnDate || !data.returnTime) return true;
      const pickup = new Date(`${data.pickupDate}T${data.pickupTime}`);
      const ret = new Date(`${data.returnDate}T${data.returnTime}`);
      return ret > pickup;
    },
    {
      message: "Return date/time must be after pickup date/time",
      path: ["returnDate"],
    },
  );

type BookingFormInput = z.input<typeof bookingFormSchema>;
type BookingFormValues = z.output<typeof bookingFormSchema>;

export function SearchBookingForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const spotlight = useSpotlight();

  const form = useForm<BookingFormInput, unknown, BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      store: undefined,
      pickupDate: "",
      pickupTime: "",
      returnDate: "",
      returnTime: "",
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const selectedStore = watch("store");

  function onSubmit(data: BookingFormValues) {
    const store = data.store!;
    const pickupISO = `${data.pickupDate}T${data.pickupTime}:00`;
    const returnISO = `${data.returnDate}T${data.returnTime}:00`;

    navigate(
      `/available-cars?storeId=${encodeURIComponent(store.id)}&pickup=${encodeURIComponent(pickupISO)}&return=${encodeURIComponent(returnISO)}`,
    );
  }

  function handleNext() {
    if (!selectedStore) {
      setValue("store", null, { shouldValidate: true });
      return;
    }
    setStep(2);
  }

  return (
    <Card variant="glass" className="hover-glow p-2 shadow-raised" onPointerMove={spotlight.onPointerMove}>
      {/* Step indicator */}
      <div className="px-4 pt-3 pb-2">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-semibold text-foreground">
            {step === 1 ? "Where to?" : "When?"}
          </span>
          <span className="num text-muted-foreground">Step {step} of 2</span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={2}
          aria-valuenow={step}
          aria-label="Booking steps"
          className="h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <motion.div
            className="h-full rounded-full bg-brand-gradient"
            initial={false}
            animate={{ width: step === 1 ? "50%" : "100%" }}
            transition={spring.snappy}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <AnimatePresence mode="wait" initial={false}>
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="space-y-3 p-2"
            >
              <p className="px-1 text-xs font-medium text-muted-foreground">
                Pickup location
              </p>
              <StoreAutocomplete
                value={selectedStore}
                onChange={(store) =>
                  setValue("store", store as StoreResponse | null, {
                    shouldValidate: true,
                  })
                }
                error={errors.store?.message}
              />
              <Button
                type="button"
                size="lg"
                className="w-full"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={handleNext}
              >
                Next
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="space-y-3 p-2"
            >
              {/* Selected store summary */}
              {selectedStore && (
                <div className="flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {selectedStore.location.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedStore.location.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-md px-2 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    Change
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Pickup date + time */}
                <fieldset className="space-y-2">
                  <legend className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    Pickup
                  </legend>
                  <div className="flex gap-2">
                    <Input
                      id="pickupDate"
                      type="date"
                      aria-label="Pickup date"
                      invalid={!!errors.pickupDate}
                      className="flex-1"
                      {...register("pickupDate")}
                    />
                    <Select
                      id="pickupTime"
                      aria-label="Pickup time"
                      invalid={!!errors.pickupTime}
                      wrapperClassName="w-28 shrink-0"
                      {...register("pickupTime")}
                    >
                      <option value="">Time</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <FieldError
                    message={errors.pickupDate?.message || errors.pickupTime?.message}
                  />
                </fieldset>

                {/* Return date + time */}
                <fieldset className="space-y-2">
                  <legend className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-highlight" />
                    Return
                  </legend>
                  <div className="flex gap-2">
                    <Input
                      id="returnDate"
                      type="date"
                      aria-label="Return date"
                      invalid={!!errors.returnDate}
                      className="flex-1"
                      {...register("returnDate")}
                    />
                    <Select
                      id="returnTime"
                      aria-label="Return time"
                      invalid={!!errors.returnTime}
                      wrapperClassName="w-28 shrink-0"
                      {...register("returnTime")}
                    >
                      <option value="">Time</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <FieldError
                    message={errors.returnDate?.message || errors.returnTime?.message}
                  />
                </fieldset>
              </div>

              {errors.root && (
                <p className="text-center text-xs font-medium text-destructive">
                  {errors.root.message}
                </p>
              )}

              <div className="flex gap-2 pt-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={() => setStep(1)}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Search Cars
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </Card>
  );
}

/** Compact animated error line used under paired date/time controls. */
function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="text-xs font-medium text-destructive"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
