import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2, Mail, KeyRound, Users } from "lucide-react";
import {
  useAdminUser,
  useAdminUpdateEmail,
  useAdminChangePassword,
  useAdminDeleteUser,
} from "@/features/users/hooks/usersAdminHooks";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ErrorState, LoadingState } from "@/shared/components/states";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { BackLink, DetailItem, FormError, InfoCard } from "../../components/AdminUi";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import {
  adminUpdateEmailSchema,
  type AdminUpdateEmailValues,
  adminChangePasswordSchema,
  type AdminChangePasswordValues,
} from "../../schemas/adminUserFormSchema";

export function AdminUserDetailPage() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const userQuery = useAdminUser(userId ?? "");
  const updateEmail = useAdminUpdateEmail();
  const changePassword = useAdminChangePassword();
  const deleteUser = useAdminDeleteUser();

  const emailForm = useForm<AdminUpdateEmailValues>({
    resolver: zodResolver(adminUpdateEmailSchema),
    defaultValues: { email: "" },
  });

  const passwordForm = useForm<AdminChangePasswordValues>({
    resolver: zodResolver(adminChangePasswordSchema),
    defaultValues: { password: "" },
  });

  const user = userQuery.data;

  function onUpdateEmail(values: AdminUpdateEmailValues) {
    if (!userId) return;
    updateEmail.mutate(
      { id: userId, data: values },
      {
        onSuccess: () => {
          emailForm.reset();
          userQuery.refetch();
        },
      },
    );
  }

  function onChangePassword(values: AdminChangePasswordValues) {
    if (!userId) return;
    changePassword.mutate(
      { id: userId, data: values },
      {
        onSuccess: () => {
          passwordForm.reset();
        },
      },
    );
  }

  function handleDelete() {
    if (!userId) return;
    deleteUser.mutate(userId, {
      onSuccess: () => {
        navigate("/admin/users");
      },
    });
  }

  if (userQuery.isLoading) {
    return <LoadingState label="Loading user..." />;
  }

  if (userQuery.error || !user) {
    return (
      <ErrorState
        icon={Users}
        title="User not found"
        description="The requested user could not be loaded."
        action={
          <ButtonLink to="/admin/users" variant="secondary">
            Back to Users
          </ButtonLink>
        }
      />
    );
  }

  return (
    <div>
      <BackLink to="/admin/users">Back to Users</BackLink>

      <AdminPageHeader title="User Detail" subtitle={user.email} />

      <InfoCard title="User Information">
        <dl className="grid gap-5 sm:grid-cols-2">
          <DetailItem label="Email">{user.email}</DetailItem>
          <DetailItem label="Keycloak ID" mono>
            <span className="text-muted-foreground">{user.keycloakId}</span>
          </DetailItem>
          <DetailItem label="Created At">
            {new Date(user.createdAt).toLocaleString()}
          </DetailItem>
          <DetailItem label="Updated At">
            {new Date(user.updatedAt).toLocaleString()}
          </DetailItem>
        </dl>
      </InfoCard>

      <div className="mb-8 grid gap-8 lg:grid-cols-2">
        {/* Update Email Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              Update Email
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={emailForm.handleSubmit(onUpdateEmail)} className="space-y-4">
              <Field
                label="New Email"
                htmlFor="email"
                error={emailForm.formState.errors.email?.message}
              >
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  invalid={!!emailForm.formState.errors.email}
                  {...emailForm.register("email")}
                />
              </Field>
              {updateEmail.isError && (
                <FormError>Failed to update email. Please try again.</FormError>
              )}
              <Button type="submit" loading={updateEmail.isPending}>
                Update Email
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Change Password Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-primary" />
              Change Password
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={passwordForm.handleSubmit(onChangePassword)}
              className="space-y-4"
            >
              <Field
                label="New Password"
                htmlFor="password"
                error={passwordForm.formState.errors.password?.message}
              >
                <Input
                  id="password"
                  type="password"
                  placeholder="Min. 5 characters"
                  invalid={!!passwordForm.formState.errors.password}
                  {...passwordForm.register("password")}
                />
              </Field>
              {changePassword.isError && (
                <FormError>Failed to change password. Please try again.</FormError>
              )}
              <Button type="submit" loading={changePassword.isPending}>
                Change Password
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Danger Zone */}
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Permanently delete this user. This action cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            leftIcon={<Trash2 className="h-4 w-4" />}
            onClick={() => setShowDeleteDialog(true)}
          >
            Delete User
          </Button>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete User"
        description={`Are you sure you want to delete "${user.email}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        isLoading={deleteUser.isPending}
      />
    </div>
  );
}
