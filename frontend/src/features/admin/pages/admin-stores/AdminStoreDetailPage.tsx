import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Trash2 } from "lucide-react";
import {
  useAdminStore,
  useAdminDeleteStore,
  useAdminUpdateStoreLocation,
} from "@/features/stores/hooks/storesAdminHooks";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorState, LoadingState } from "@/shared/components/states";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { BackLink, DetailItem, FormError, InfoCard } from "../../components/AdminUi";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import {
  adminStoreFormSchema,
  type AdminStoreFormValues,
} from "../../schemas/adminStoreFormSchema";

export function AdminStoreDetailPage() {
  const { storeId } = useParams<{ storeId: string }>();
  const navigate = useNavigate();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const storeQuery = useAdminStore(storeId ?? "");
  const deleteStore = useAdminDeleteStore();
  const updateLocation = useAdminUpdateStoreLocation();

  const form = useForm<AdminStoreFormValues>({
    resolver: zodResolver(adminStoreFormSchema),
    defaultValues: {
      locationName: "",
      locationCity: "",
    },
  });

  const store = storeQuery.data;

  useEffect(() => {
    if (store) {
      form.reset({
        locationName: store.location.name,
        locationCity: store.location.city,
      });
    }
  }, [store, form]);

  function onUpdateLocation(values: AdminStoreFormValues) {
    if (!storeId) return;
    updateLocation.mutate(
      {
        id: storeId,
        data: {
          location: {
            name: values.locationName,
            city: values.locationCity,
          },
        },
      },
      {
        onSuccess: () => {
          storeQuery.refetch();
        },
      },
    );
  }

  function handleDelete() {
    if (!storeId) return;
    deleteStore.mutate(storeId, {
      onSuccess: () => {
        navigate("/admin/stores");
      },
    });
  }

  if (storeQuery.isLoading) {
    return <LoadingState label="Loading store..." />;
  }

  if (storeQuery.error || !store) {
    return (
      <ErrorState
        icon={MapPin}
        title="Store not found"
        description="The requested store could not be loaded."
        action={
          <ButtonLink to="/admin/stores" variant="secondary">
            Back to Stores
          </ButtonLink>
        }
      />
    );
  }

  const errors = form.formState.errors;

  return (
    <div>
      <BackLink to="/admin/stores">Back to Stores</BackLink>

      <AdminPageHeader title={store.location.name} subtitle={store.location.city} />

      <InfoCard title="Store Information">
        <dl className="grid gap-5 sm:grid-cols-2">
          <DetailItem label="Name">
            <span className="font-medium">{store.location.name}</span>
          </DetailItem>
          <DetailItem label="City">{store.location.city}</DetailItem>
        </dl>
      </InfoCard>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Edit Location</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onUpdateLocation)} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Store Name" htmlFor="locationName" error={errors.locationName?.message}>
                <Input
                  id="locationName"
                  type="text"
                  invalid={!!errors.locationName}
                  {...form.register("locationName")}
                />
              </Field>
              <Field label="City" htmlFor="locationCity" error={errors.locationCity?.message}>
                <Input
                  id="locationCity"
                  type="text"
                  invalid={!!errors.locationCity}
                  {...form.register("locationCity")}
                />
              </Field>
            </div>
            {updateLocation.isError && (
              <FormError>Failed to update location. Please try again.</FormError>
            )}
            <Button type="submit" loading={updateLocation.isPending}>
              Update Location
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Permanently delete this store. This action cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            leftIcon={<Trash2 className="h-4 w-4" />}
            onClick={() => setShowDeleteDialog(true)}
          >
            Delete Store
          </Button>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete Store"
        description={`Are you sure you want to delete "${store.location.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        isLoading={deleteStore.isPending}
      />
    </div>
  );
}
