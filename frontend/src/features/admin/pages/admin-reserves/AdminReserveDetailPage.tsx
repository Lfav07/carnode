import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useForm } from "react-hook-form";
import { CalendarDays } from "lucide-react";
import {
  useAdminReserve,
  useAdminUpdateReserveStatus,
  useAdminUpdateReserve,
} from "@/features/reserves/hooks/reservesAdminHooks";
import { RESERVE_STATUSES } from "@/features/reserves/schemas/reservesSchema";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ErrorState, LoadingState } from "@/shared/components/states";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { BackLink, DetailItem, FormError, InfoCard, InfoGrid } from "../../components/AdminUi";
import { StatusBadge } from "../../components/StatusBadge";
import { getReserveStatusVariant } from "../../utils/adminStatusUtils";
import type { ReserveStatus, ReserveUpdateRequest } from "@/features/reserves/types";

interface StatusFormValues {
  status: ReserveStatus;
}

interface EditFormValues {
  pickupDate: string;
  pickupStoreId: string;
  returnDate: string;
  returnStoreId: string;
}

export function AdminReserveDetailPage() {
  const { reserveId } = useParams<{ reserveId: string }>();
  const [isEditing, setIsEditing] = useState(false);

  const reserveQuery = useAdminReserve(reserveId ?? "");
  const updateStatus = useAdminUpdateReserveStatus();
  const updateReserve = useAdminUpdateReserve();

  const statusForm = useForm<StatusFormValues>({
    defaultValues: { status: "PENDING" },
  });

  const editForm = useForm<EditFormValues>({
    defaultValues: {
      pickupDate: "",
      pickupStoreId: "",
      returnDate: "",
      returnStoreId: "",
    },
  });

  const reserve = reserveQuery.data;

  useEffect(() => {
    if (reserve) {
      statusForm.reset({ status: reserve.status });
      editForm.reset({
        pickupDate: reserve.pickup.date.slice(0, 16),
        pickupStoreId: reserve.pickup.storeId,
        returnDate: reserve.returnInfo.date.slice(0, 16),
        returnStoreId: reserve.returnInfo.storeId,
      });
    }
  }, [reserve, statusForm, editForm]);

  function onUpdateStatus(values: StatusFormValues) {
    if (!reserveId) return;
    updateStatus.mutate(
      { id: reserveId, data: { status: values.status } },
      {
        onSuccess: () => {
          reserveQuery.refetch();
        },
      },
    );
  }

  function onUpdateReserve(values: EditFormValues) {
    if (!reserveId) return;
    const data: ReserveUpdateRequest = {
      pickup: {
        date: new Date(values.pickupDate).toISOString(),
        storeId: values.pickupStoreId,
      },
      returnInfo: {
        date: new Date(values.returnDate).toISOString(),
        storeId: values.returnStoreId,
      },
    };
    updateReserve.mutate(
      { id: reserveId, data },
      {
        onSuccess: () => {
          setIsEditing(false);
          reserveQuery.refetch();
        },
      },
    );
  }

  if (reserveQuery.isLoading) {
    return <LoadingState label="Loading reservation..." />;
  }

  if (reserveQuery.error || !reserve) {
    return (
      <ErrorState
        icon={CalendarDays}
        title="Reservation not found"
        description="The requested reservation could not be loaded."
        action={
          <ButtonLink to="/admin/reserves" variant="secondary">
            Back to Reservations
          </ButtonLink>
        }
      />
    );
  }

  const idValue = (v: string) => <span className="text-muted-foreground">{v}</span>;

  return (
    <div>
      <BackLink to="/admin/reserves">Back to Reservations</BackLink>

      <AdminPageHeader
        title="Reservation Detail"
        subtitle={`ID: ${reserve.id.slice(0, 12)}...`}
      />

      <InfoCard title="Reservation Information">
        <InfoGrid>
          <DetailItem label="Status">
            <StatusBadge
              variant={getReserveStatusVariant(reserve.status)}
              label={reserve.status}
            />
          </DetailItem>
          <DetailItem label="User ID" mono>
            {idValue(reserve.userId)}
          </DetailItem>
          <DetailItem label="Car ID" mono>
            {idValue(reserve.carId)}
          </DetailItem>
          <DetailItem label="Pickup Date">
            {new Date(reserve.pickup.date).toLocaleString()}
          </DetailItem>
          <DetailItem label="Pickup Store" mono>
            {idValue(reserve.pickup.storeId)}
          </DetailItem>
          <DetailItem label="Return Date">
            {new Date(reserve.returnInfo.date).toLocaleString()}
          </DetailItem>
          <DetailItem label="Return Store" mono>
            {idValue(reserve.returnInfo.storeId)}
          </DetailItem>
          <DetailItem label="Daily Rate" mono>
            ${reserve.pricing.dailyRate}
          </DetailItem>
          <DetailItem label="Days" mono>
            {reserve.pricing.days}
          </DetailItem>
          <DetailItem label="Subtotal" mono>
            <span className="font-semibold">${reserve.pricing.subtotal}</span>
          </DetailItem>
          <DetailItem label="Created At">
            {new Date(reserve.createdAt).toLocaleString()}
          </DetailItem>
          <DetailItem label="Updated At">
            {new Date(reserve.updatedAt).toLocaleString()}
          </DetailItem>
        </InfoGrid>
      </InfoCard>

      {/* Status Update Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Update Status</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={statusForm.handleSubmit(onUpdateStatus)}
            className="flex flex-col gap-4 sm:flex-row sm:items-end"
          >
            <Field label="New Status" htmlFor="reserve-status" className="flex-1">
              <Select id="reserve-status" {...statusForm.register("status")}>
                {RESERVE_STATUSES.map((status) => (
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

      {/* Edit Pickup/Return Section */}
      <Card className="mb-8">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Edit Pickup / Return</CardTitle>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel" : "Edit"}
          </Button>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <form onSubmit={editForm.handleSubmit(onUpdateReserve)} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Pickup Date" htmlFor="pickupDate">
                  <Input
                    id="pickupDate"
                    type="datetime-local"
                    {...editForm.register("pickupDate")}
                  />
                </Field>
                <Field label="Pickup Store ID" htmlFor="pickupStoreId">
                  <Input
                    id="pickupStoreId"
                    type="text"
                    className="font-mono"
                    {...editForm.register("pickupStoreId")}
                  />
                </Field>
                <Field label="Return Date" htmlFor="returnDate">
                  <Input
                    id="returnDate"
                    type="datetime-local"
                    {...editForm.register("returnDate")}
                  />
                </Field>
                <Field label="Return Store ID" htmlFor="returnStoreId">
                  <Input
                    id="returnStoreId"
                    type="text"
                    className="font-mono"
                    {...editForm.register("returnStoreId")}
                  />
                </Field>
              </div>
              {updateReserve.isError && (
                <FormError>Failed to update reservation. Please try again.</FormError>
              )}
              <Button type="submit" loading={updateReserve.isPending}>
                Save Changes
              </Button>
            </form>
          ) : (
            <dl className="grid gap-5 sm:grid-cols-2">
              <DetailItem label="Pickup Date">
                {new Date(reserve.pickup.date).toLocaleString()}
              </DetailItem>
              <DetailItem label="Pickup Store" mono>
                {idValue(reserve.pickup.storeId)}
              </DetailItem>
              <DetailItem label="Return Date">
                {new Date(reserve.returnInfo.date).toLocaleString()}
              </DetailItem>
              <DetailItem label="Return Store" mono>
                {idValue(reserve.returnInfo.storeId)}
              </DetailItem>
            </dl>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
