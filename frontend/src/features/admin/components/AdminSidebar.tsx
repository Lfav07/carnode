import { NavLink, useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  Users,
  Car,
  MapPin,
  CalendarDays,
  LogOut,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "@/features/auth/AuthProvider";
import { getDisplayName } from "@/features/auth/jwt";
import { Logo } from "@/shared/components/Logo";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Overview",
    items: [
      { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
    ],
  },
  {
    label: "Management",
    items: [
      { to: "/admin/users", label: "Users", icon: Users },
      { to: "/admin/cars", label: "Cars", icon: Car },
      { to: "/admin/stores", label: "Stores", icon: MapPin },
      { to: "/admin/reserves", label: "Reservations", icon: CalendarDays },
    ],
  },
];

interface AdminSidebarProps {
  /** Called after a navigation action (used to close the mobile drawer). */
  onNavigate?: () => void;
  /** Distinguishes shared-layout indicators between desktop and drawer copies. */
  indicatorId?: string;
}

export function AdminSidebar({
  onNavigate,
  indicatorId = "admin-nav-indicator",
}: AdminSidebarProps) {
  const { logout, token } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
  }

  const name = getDisplayName(token) ?? "Administrator";
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <div className="flex h-full flex-col">
      {/* Logo section */}
      <div className="border-b border-border px-5 py-5">
        <NavLink to="/admin" onClick={onNavigate} aria-label="Carnode admin home">
          <Logo suffix="Admin" />
        </NavLink>
      </div>

      {/* Navigation */}
      <nav aria-label="Admin" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground/80 uppercase">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId={indicatorId}
                          transition={spring.snappy}
                          className="absolute inset-0 rounded-xl bg-primary/10"
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId={`${indicatorId}-bar`}
                          transition={spring.snappy}
                          className="absolute top-2 bottom-2 left-0 w-1 rounded-full bg-primary"
                        />
                      )}
                      <item.icon className="relative h-4 w-4" />
                      <span className="relative">{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="space-y-1 border-t border-border px-3 py-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-muted/50 px-3 py-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-button-gradient font-heading text-sm font-bold text-primary-foreground">
            {initial}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            navigate("/");
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-muted/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ExternalLink className="h-4 w-4" />
          Back to Site
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );
}
