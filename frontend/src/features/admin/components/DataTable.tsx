import type { KeyboardEvent, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/shared/components/states";

interface Column<T> {
  key: string;
  header: string;
  render: (item: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  emptyIcon?: LucideIcon;
}

const headCell =
  "sticky top-0 z-10 bg-card/95 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground backdrop-blur";

function TableHead<T>({ columns }: { columns: Column<T>[] }) {
  return (
    <thead>
      <tr className="border-b border-border">
        {columns.map((col) => (
          <th key={col.key} scope="col" className={cn(headCell, col.className)}>
            {col.header}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function SkeletonRow({ colCount }: { colCount: number }) {
  return (
    <tr className="border-b border-border/60">
      {Array.from({ length: colCount }).map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <Skeleton className="h-4" />
        </td>
      ))}
    </tr>
  );
}

export function DataTable<T extends { id?: string }>({
  columns,
  data,
  isLoading,
  onRowClick,
  emptyMessage = "No data found",
  emptyIcon = Inbox,
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div
        className="overflow-hidden rounded-2xl border border-border bg-card shadow-card"
        aria-busy
      >
        <table className="w-full">
          <TableHead columns={columns} />
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonRow key={i} colCount={columns.length} />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (data.length === 0) {
    return <EmptyState icon={emptyIcon} title={emptyMessage} />;
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTableRowElement>, item: T) {
    if (!onRowClick || e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onRowClick(item);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <div className="max-h-[70vh] overflow-auto">
        <table className="w-full">
          <TableHead columns={columns} />
          <tbody>
            {data.map((item, index) => (
              <motion.tr
                key={item.id ?? index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  ease: EASE,
                  delay: Math.min(index, 12) * 0.025,
                }}
                tabIndex={onRowClick ? 0 : undefined}
                onKeyDown={(e) => handleKeyDown(e, item)}
                onClick={() => onRowClick?.(item)}
                className={cn(
                  "border-b border-border/60 transition-colors last:border-b-0",
                  "hover:bg-primary/5 focus-visible:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  onRowClick && "cursor-pointer",
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn("px-4 py-3 text-sm text-foreground", col.className)}
                  >
                    {col.render(item)}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
