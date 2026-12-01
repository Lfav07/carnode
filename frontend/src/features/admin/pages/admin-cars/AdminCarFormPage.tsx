import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useAdminCar,
  useCreateCar,
  useUpdateCar,
} from "@/features/cars/hooks/carsAdminHooks";
import { CAR_BRANDS, CAR_CATEGORIES } from "@/features/cars/schemas/carsSchema";
import type { CarBrand, CarCategory } from "@/features/cars/types";
import { Card, CardContent } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { BackLink, FormActions, FormError } from "../../components/AdminUi";
import {
  adminCarFormSchema,
  type AdminCarFormInput,
  type AdminCarFormValues,
} from "../../schemas/adminCarFormSchema";

export function AdminCarFormPage() {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();
  const isEditMode = !!carId;

  const carQuery = useAdminCar(carId ?? "");
  const createCar = useCreateCar();
  const updateCar = useUpdateCar();

  const form = useForm<AdminCarFormInput, unknown, AdminCarFormValues>({
    resolver: zodResolver(adminCarFormSchema),
    defaultValues: {
      brand: undefined,
      model: "",
      year: new Date().getFullYear(),
      category: undefined,
      plate: "",
      dailyRate: "",
    },
  });

  useEffect(() => {
    if (isEditMode && carQuery.data) {
      const car = carQuery.data;
      form.reset({
        brand: car.brand as CarBrand,
        model: car.model,
        year: car.year,
        category: car.category as CarCategory,
        plate: car.plate,
        dailyRate: car.dailyRate,
      });
    }
  }, [isEditMode, carQuery.data, form]);

  function onSubmit(values: AdminCarFormValues) {
    if (isEditMode && carId) {
      updateCar.mutate(
        { id: carId, data: values },
        {
          onSuccess: () => {
            navigate(`/admin/cars/${carId}`);
          },
        },
      );
    } else {
      createCar.mutate(values, {
        onSuccess: (data) => {
          navigate(data ? `/admin/cars/${data.id}` : "/admin/cars");
        },
      });
    }
  }

  const isSubmitting = createCar.isPending || updateCar.isPending;
  const errors = form.formState.errors;

  return (
    <div>
      <BackLink to="/admin/cars">Back to Cars</BackLink>

      <AdminPageHeader
        title={isEditMode ? "Edit Car" : "Register Car"}
        subtitle={isEditMode ? "Update car details" : "Add a new car to the fleet"}
      />

      <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-3xl">
        <Card>
          <CardContent className="grid gap-5 pt-6 sm:grid-cols-2">
            <Field label="Brand" htmlFor="brand" error={errors.brand?.message}>
              <Select id="brand" invalid={!!errors.brand} {...form.register("brand")}>
                <option value="">Select brand</option>
                {CAR_BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Model" htmlFor="model" error={errors.model?.message}>
              <Input
                id="model"
                type="text"
                placeholder="e.g. Corolla"
                invalid={!!errors.model}
                {...form.register("model")}
              />
            </Field>

            <Field label="Year" htmlFor="year" error={errors.year?.message}>
              <Input
                id="year"
                type="number"
                placeholder="e.g. 2024"
                invalid={!!errors.year}
                {...form.register("year")}
              />
            </Field>

            <Field label="Category" htmlFor="category" error={errors.category?.message}>
              <Select
                id="category"
                invalid={!!errors.category}
                {...form.register("category")}
              >
                <option value="">Select category</option>
                {CAR_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Plate" htmlFor="plate" error={errors.plate?.message}>
              <Input
                id="plate"
                type="text"
                placeholder="e.g. ABC1234"
                maxLength={8}
                className="font-mono uppercase"
                invalid={!!errors.plate}
                {...form.register("plate")}
              />
            </Field>

            <Field label="Daily Rate" htmlFor="dailyRate" error={errors.dailyRate?.message}>
              <Input
                id="dailyRate"
                type="text"
                placeholder="e.g. 45.00"
                invalid={!!errors.dailyRate}
                {...form.register("dailyRate")}
              />
            </Field>

            {(createCar.isError || updateCar.isError) && (
              <div className="sm:col-span-2">
                <FormError>
                  Failed to {isEditMode ? "update" : "create"} car. Please try again.
                </FormError>
              </div>
            )}
          </CardContent>
        </Card>

        <FormActions
          cancelTo={isEditMode ? `/admin/cars/${carId}` : "/admin/cars"}
          submitLabel={isEditMode ? "Update Car" : "Register Car"}
          loading={isSubmitting}
        />
      </form>
    </div>
  );
}
