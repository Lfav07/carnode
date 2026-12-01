import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useAdminStore,
  useAdminCreateStore,
  useAdminUpdateStoreLocation,
} from "@/features/stores/hooks/storesAdminHooks";
import { Card, CardContent } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { BackLink, FormActions, FormError } from "../../components/AdminUi";
import {
  adminStoreFormSchema,
  type AdminStoreFormValues,
} from "../../schemas/adminStoreFormSchema";

export function AdminStoreFormPage() {
  const { storeId } = useParams<{ storeId: string }>();
  const navigate = useNavigate();
  const isEditMode = !!storeId;

  const storeQuery = useAdminStore(storeId ?? "");
  const createStore = useAdminCreateStore();
  const updateStore = useAdminUpdateStoreLocation();

  const form = useForm<AdminStoreFormValues>({
    resolver: zodResolver(adminStoreFormSchema),
    defaultValues: {
      locationName: "",
      locationCity: "",
    },
  });

  useEffect(() => {
    if (isEditMode && storeQuery.data) {
      const store = storeQuery.data;
      form.reset({
        locationName: store.location.name,
        locationCity: store.location.city,
      });
    }
  }, [isEditMode, storeQuery.data, form]);

  function onSubmit(values: AdminStoreFormValues) {
    const requestData = {
      location: {
        name: values.locationName,
        city: values.locationCity,
      },
    };

    if (isEditMode && storeId) {
      updateStore.mutate(
        { id: storeId, data: requestData },
        {
          onSuccess: () => {
            navigate(`/admin/stores/${storeId}`);
          },
        },
      );
    } else {
      createStore.mutate(requestData, {
        onSuccess: (data) => {
          navigate(data ? `/admin/stores/${data.id}` : "/admin/stores");
        },
      });
    }
  }

  const isSubmitting = createStore.isPending || updateStore.isPending;
  const errors = form.formState.errors;

  return (
    <div>
      <BackLink to="/admin/stores">Back to Stores</BackLink>

      <AdminPageHeader
        title={isEditMode ? "Edit Store" : "Add Store"}
        subtitle={isEditMode ? "Update store details" : "Register a new store location"}
      />

      <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-3xl">
        <Card>
          <CardContent className="grid gap-5 pt-6 sm:grid-cols-2">
            <Field label="Store Name" htmlFor="locationName" error={errors.locationName?.message}>
              <Input
                id="locationName"
                type="text"
                placeholder="e.g. Downtown Branch"
                invalid={!!errors.locationName}
                {...form.register("locationName")}
              />
            </Field>
            <Field label="City" htmlFor="locationCity" error={errors.locationCity?.message}>
              <Input
                id="locationCity"
                type="text"
                placeholder="e.g. New York"
                invalid={!!errors.locationCity}
                {...form.register("locationCity")}
              />
            </Field>

            {(createStore.isError || updateStore.isError) && (
              <div className="sm:col-span-2">
                <FormError>
                  Failed to {isEditMode ? "update" : "create"} store. Please try again.
                </FormError>
              </div>
            )}
          </CardContent>
        </Card>

        <FormActions
          cancelTo={isEditMode ? `/admin/stores/${storeId}` : "/admin/stores"}
          submitLabel={isEditMode ? "Update Store" : "Add Store"}
          loading={isSubmitting}
        />
      </form>
    </div>
  );
}
