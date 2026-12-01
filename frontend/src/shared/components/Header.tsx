import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { CalendarDays, LogOut, Menu, User, X } from "lucide-react";
import { useAuth } from "@/features/auth/AuthProvider";
import { getDisplayName } from "@/features/auth/jwt";
import { Button, ButtonLink } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";
import { EASE, spring } from "@/lib/motion";
import { Logo } from "./Logo";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/stores", label: "Stores" },
];

const authLinks = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/stores", label: "Stores" },
  { to: "/reserves", label: "Reservations" },
];

export function Header() {
  const { isAuthenticated, isLoading, logout, hasRole, token } = useAuth();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  const links = isAuthenticated
    ? [
        ...authLinks,
        ...(hasRole("admin") ? [{ to: "/admin", label: "Admin" }] : []),
      ]
    : publicLinks;

  const name = getDisplayName(token);
  const initial = (name ?? "U").trim().charAt(0).toUpperCase();

  // Close the account menu on outside click / Escape.
  useEffect(() => {
    if (!menuOpen) return;
    function onDown(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  function handleBookNow() {
    setMobileOpen(false);
    if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 pb-1">
      <div className="relative mx-auto max-w-6xl">
        <div
          className={cn(
            "flex h-14 items-center justify-between gap-2 rounded-2xl border px-3 pl-4 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,border-color] duration-300",
            scrolled
              ? "border-border bg-background/85 shadow-raised"
              : "border-border/60 bg-background/45 shadow-card",
          )}
        >
          <Link to="/" aria-label="Carnode home" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl bg-muted"
                        transition={spring.snappy}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />

            {isLoading ? (
              <Skeleton className="h-10 w-10 rounded-xl" />
            ) : isAuthenticated ? (
              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-label="Account menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-button-gradient font-heading text-sm font-bold text-primary-foreground shadow-glow outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                >
                  {initial}
                </button>
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.16, ease: EASE }}
                      style={{ transformOrigin: "top right" }}
                      className="absolute top-full right-0 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-raised"
                    >
                      {name && (
                        <p className="truncate px-3 py-2 text-xs text-muted-foreground">
                          Signed in as{" "}
                          <span className="font-semibold text-foreground">{name}</span>
                        </p>
                      )}
                      <Link
                        role="menuitem"
                        to="/auth"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/90 transition-colors hover:bg-muted"
                      >
                        <User className="h-4 w-4 text-muted-foreground" />
                        Account
                      </Link>
                      <Link
                        role="menuitem"
                        to="/reserves"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/90 transition-colors hover:bg-muted"
                      >
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        My reservations
                      </Link>
                      <button
                        role="menuitem"
                        type="button"
                        onClick={logout}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <ButtonLink to="/auth" variant="ghost" size="sm" className="hidden h-10 sm:inline-flex">
                Sign in
              </ButtonLink>
            )}

            <ButtonLink
              to="/"
              size="sm"
              onClick={handleBookNow}
              className="ml-1 hidden h-10 md:inline-flex"
            >
              Book now
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE }}
              style={{ transformOrigin: "top center" }}
              className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl border border-border bg-popover/95 p-2 shadow-raised backdrop-blur-xl md:hidden"
            >
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2 border-t border-border p-2 pt-3">
                {!isAuthenticated && !isLoading && (
                  <ButtonLink
                    to="/auth"
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign in
                  </ButtonLink>
                )}
                {isAuthenticated && (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    leftIcon={<LogOut className="h-4 w-4" />}
                    onClick={logout}
                  >
                    Sign out
                  </Button>
                )}
                <ButtonLink to="/" size="sm" className="flex-1" onClick={handleBookNow}>
                  Book now
                </ButtonLink>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
