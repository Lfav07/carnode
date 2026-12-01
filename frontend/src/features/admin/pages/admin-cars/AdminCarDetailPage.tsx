import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Car, Edit, Trash2 } from "lucide-react";
import {
  useAdminCar,
  useUpdateCarStatus,
  useDeleteCar,
} from "@/features/cars/hooks/carsAdminHooks";
import { CAR_STATUSES } from "@/features/cars/schemas/carsSchema";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { ErrorState, LoadingState } from "@/shared/components/states";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { BackLink, DetailItem, InfoCard, InfoGrid } from "../../components/AdminUi";
import { StatusBadge } from "../../components/StatusBadge";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { getCarStatusVariant } from "../../utils/adminStatusUtils";
import type { CarStatus } from "@/features/cars/types";

interface StatusFormValues {
  status: Exclude<CarStatus, "DELETED">;
}

export function AdminCarDetailPage() {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const carQuery = useAdminCar(carId ?? "");
  const updateStatus = useUpdateCarStatus();
  const deleteCar = useDeleteCar();

  const form = useForm<StatusFormValues>({
    defaultValues: { status: "AVAILABLE" },
  });

  const car = carQuery.data;

  function onUpdateStatus(values: StatusFormValues) {
    if (!carId) return;
    updateStatus.mutate(
      { id: carId, data: { status: values.status } },
      {
        onSuccess: () => {
          carQuery.refetch();
        },
      },
    );
  }

  function handleDelete() {
    if (!carId) return;
    deleteCar.mutate(carId, {
      onSuccess: () => {
        navigate("/admin/cars");
      },
    });
  }

  if (carQuery.isLoading) {
    return <LoadingState label="Loading car..." />;
  }

  if (carQuery.error || !car) {
    return (
      <ErrorState
        icon={Car}
        title="Car not found"
        description="The requested car could not be loaded."
        action={
          <ButtonLink to="/admin/cars" variant="secondary">
            Back to Cars
          </ButtonLink>
        }
      />
    );
  }

  return (
    <div>
      <BackLink to="/admin/cars">Back to Cars</BackLink>

      <AdminPageHeader
        title={`${car.brand} ${car.model}`}
        subtitle={`${car.year} - ${car.plate}`}
      />

      <InfoCard title="Car Information">
        <InfoGrid>
          <DetailItem label="Brand">
            <span className="font-medium">{car.brand}</span>
          </DetailItem>
          <DetailItem label="Model">{car.model}</DetailItem>
          <DetailItem label="Year" mono>
            {car.year}
          </DetailItem>
          <DetailItem label="Category">{car.category}</DetailItem>
          <DetailItem label="Plate" mono>
            {car.plate}
          </DetailItem>
          <DetailItem label="Daily Rate" mono>
            ${car.dailyRate}
          </DetailItem>
          <DetailItem label="Status">
            <StatusBadge variant={getCarStatusVariant(car.status)} label={car.status} />
          </DetailItem>
          <DetailItem label="Created At">
            {new Date(car.createdAt).toLocaleString()}
          </DetailItem>
          <DetailItem label="Updated At">
            {new Date(car.updatedAt).toLocaleString()}
          </DetailItem>
        </InfoGrid>
      </InfoCard>

      {/* Status Update Section */}
      {car.status !== "DELETED" && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Update Status</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={form.handleSubmit(onUpdateStatus)}
              className="flex flex-col gap-4 sm:flex-row sm:items-end"
            >
              <Field label="New Status" htmlFor="car-status" className="flex-1">
                <Select id="car-status" {...form.register("status")}>
                  {CAR_STATUSES.filter((s) => s !== "DELETED").map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </Select>
              </Field>
              <Button type="submit" loading={updateStatus.isPending}>
                Update
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink
          to={`/admin/cars/${carId}/edit`}
          variant="secondary"
          leftIcon={<Edit className="h-4 w-4" />}
        >
          Edit Car
        </ButtonLink>
        <Button
          variant="destructive"
          leftIcon={<Trash2 className="h-4 w-4" />}
          onClick={() => setShowDeleteDialog(true)}
        >
          Delete Car
        </Button>
      </div>

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete Car"
        description={`Are you sure you want to delete this ${car.brand} ${car.model}? This will soft-delete the car.`}
        onConfirm={handleDelete}
        isLoading={deleteCar.isPending}
      />
    </div>
  );
}
