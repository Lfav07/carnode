import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Plus, Eye, Trash2, MapPin } from "lucide-react";
import {
  useAdminStores,
  useAdminDeleteStore,
} from "@/features/stores/hooks/storesAdminHooks";
import { AdminPageHeader } from "../../components/AdminPageHeader";
import { IconAction } from "../../components/AdminUi";
import { ButtonLink } from "@/components/ui/button";
import { DataTable } from "../../components/DataTable";
import { SearchBar } from "../../components/SearchBar";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import type { StoreResponse } from "@/features/stores/types";

export function AdminStoresListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [deleteTarget, setDeleteTarget] = useState<StoreResponse | null>(null);
  const deleteStore = useAdminDeleteStore();

  const searchQuery = searchParams.get("search") ?? "";

  const storesQuery = useAdminStores();
  const allStores = Array.isArray(storesQuery.data) ? storesQuery.data : [];

  const filteredStores = searchQuery
    ? allStores.filter(
        (s) =>
          s.location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.location.city.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : allStores;

  function handleSearch(value: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set("search", value);
      } else {
        next.delete("search");
      }
      return next;
    });
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteStore.mutate(deleteTarget.id, {
      onSuccess: () => {
        setDeleteTarget(null);
      },
    });
  }

  const columns = [
    {
      key: "name",
      header: "Name",
      render: (store: StoreResponse) => (
        <span className="font-medium">{store.location.name}</span>
      ),
    },
    {
      key: "city",
      header: "City",
      render: (store: StoreResponse) => (
        <span className="text-muted-foreground">{store.location.city}</span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (store: StoreResponse) => (
        <div className="flex items-center gap-2">
          <IconAction
            label="View details"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/admin/stores/${store.id}`);
            }}
          >
            <Eye className="h-4 w-4" />
          </IconAction>
          <IconAction
            label="Delete"
            tone="danger"
            onClick={(e) => {
              e.stopPropagation();
              setDeleteTarget(store);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </IconAction>
        </div>
      ),
    },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Stores Management"
        subtitle="Manage store locations"
        action={
          <ButtonLink to="/admin/stores/new" leftIcon={<Plus className="h-4 w-4" />}>
            Add Store
          </ButtonLink>
        }
      />

      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={handleSearch}
          placeholder="Search by name or city..."
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredStores}
        isLoading={storesQuery.isLoading}
        onRowClick={(store) => navigate(`/admin/stores/${store.id}`)}
        emptyMessage="No stores found"
        emptyIcon={MapPin}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Store"
        description={`Are you sure you want to delete "${deleteTarget?.location.name}" in ${deleteTarget?.location.city}? This action cannot be undone.`}
        onConfirm={handleDelete}
        isLoading={deleteStore.isPending}
      />
    </div>
  );
}
