import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAdminCreateReserve } from "@/features/reserves/hooks/reservesAdminHooks";
import { Card, CardContent } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { BackLink, FormActions, FormError } from "../../components/AdminUi";
import {
  adminReserveFormSchema,
  type AdminReserveFormValues,
} from "../../schemas/adminReserveFormSchema";

export function AdminReserveFormPage() {
  const navigate = useNavigate();
  const createReserve = useAdminCreateReserve();

  const form = useForm<AdminReserveFormValues>({
    resolver: zodResolver(adminReserveFormSchema),
    defaultValues: {
      userId: "",
      carId: "",
      pickupDate: "",
      pickupStoreId: "",
      returnDate: "",
      returnStoreId: "",
    },
  });

  function onSubmit(values: AdminReserveFormValues) {
    createReserve.mutate(
      {
        userId: values.userId,
        carId: values.carId,
        pickup: {
          date: new Date(values.pickupDate).toISOString(),
          storeId: values.pickupStoreId,
        },
        returnInfo: {
          date: new Date(values.returnDate).toISOString(),
          storeId: values.returnStoreId,
        },
      },
      {
        onSuccess: (data) => {
          navigate(data ? `/admin/reserves/${data.id}` : "/admin/reserves");
        },
      },
    );
  }

  const errors = form.formState.errors;

  return (
    <div>
      <BackLink to="/admin/reserves">Back to Reservations</BackLink>

      <AdminPageHeader title="Create Reservation" subtitle="Book a car for a user" />

      <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-3xl">
        <Card>
          <CardContent className="grid gap-5 pt-6 sm:grid-cols-2">
            <Field label="User ID" htmlFor="userId" error={errors.userId?.message}>
              <Input
                id="userId"
                type="text"
                className="font-mono"
                placeholder="Enter user ID"
                invalid={!!errors.userId}
                {...form.register("userId")}
              />
            </Field>

            <Field label="Car ID" htmlFor="carId" error={errors.carId?.message}>
              <Input
                id="carId"
                type="text"
                className="font-mono"
                placeholder="Enter car ID"
                invalid={!!errors.carId}
                {...form.register("carId")}
              />
            </Field>

            <Field label="Pickup Date" htmlFor="pickupDate" error={errors.pickupDate?.message}>
              <Input
                id="pickupDate"
                type="datetime-local"
                invalid={!!errors.pickupDate}
                {...form.register("pickupDate")}
              />
            </Field>

            <Field
              label="Pickup Store ID"
              htmlFor="pickupStoreId"
              error={errors.pickupStoreId?.message}
            >
              <Input
                id="pickupStoreId"
                type="text"
                className="font-mono"
                placeholder="Enter pickup store ID"
                invalid={!!errors.pickupStoreId}
                {...form.register("pickupStoreId")}
              />
            </Field>

            <Field label="Return Date" htmlFor="returnDate" error={errors.returnDate?.message}>
              <Input
                id="returnDate"
                type="datetime-local"
                invalid={!!errors.returnDate}
                {...form.register("returnDate")}
              />
            </Field>

            <Field
              label="Return Store ID"
              htmlFor="returnStoreId"
              error={errors.returnStoreId?.message}
            >
              <Input
                id="returnStoreId"
                type="text"
                className="font-mono"
                placeholder="Enter return store ID"
                invalid={!!errors.returnStoreId}
                {...form.register("returnStoreId")}
              />
            </Field>

            {createReserve.isError && (
              <div className="sm:col-span-2">
                <FormError>Failed to create reservation. Please try again.</FormError>
              </div>
            )}
          </CardContent>
        </Card>

        <FormActions
          cancelTo="/admin/reserves"
          submitLabel="Create Reservation"
          loading={createReserve.isPending}
        />
      </form>
    </div>
  );
}
