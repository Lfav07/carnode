import { useNavigate, useLocation, NavLink } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, LogIn, LogOut, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/shared/components/PageShell";
import { LoadingState } from "@/shared/components/states";
import { EASE } from "@/lib/motion";
import { useAuth } from "../AuthProvider";
import { getDisplayName } from "../jwt";
import { AuthBrandPanel } from "../components/AuthBrandPanel";

export function AuthPage() {
  const { isAuthenticated, isLoading, login, logout, token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const registered = Boolean(
    (location.state as { registered?: boolean } | null)?.registered,
  );

  const name = getDisplayName(token);

  if (isLoading) {
    return (
      <PageShell centered width="max-w-md">
        <LoadingState label="Verifying authentication..." />
      </PageShell>
    );
  }

  return (
    <PageShell centered width="max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-raised lg:grid-cols-2"
      >
        <AuthBrandPanel />

        <div className="flex flex-col justify-center p-8 sm:p-12">
          {registered && !isAuthenticated && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE, delay: 0.3 }}
              className="mb-6 flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Account created successfully. Sign in to continue.</span>
            </motion.div>
          )}

          {!isAuthenticated ? (
            <>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Shield className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Sign in to access your reservations and manage your account.
              </p>

              <div className="mt-8 space-y-4">
                <Button
                  size="lg"
                  className="w-full"
                  leftIcon={<LogIn className="h-4 w-4" />}
                  onClick={login}
                >
                  Sign In
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Don&apos;t have an account?{" "}
                  <NavLink
                    to="/register"
                    className="font-semibold text-primary transition-colors hover:underline"
                  >
                    Register
                  </NavLink>
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 text-success">
                <User className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">
                You&apos;re signed in
              </h1>
              {name && (
                <p className="mt-2 text-sm font-medium text-foreground">{name}</p>
              )}

              <div className="mt-8 space-y-3">
                <Button
                  size="lg"
                  className="w-full"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate("/reserves")}
                >
                  View My Reservations
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  leftIcon={<LogOut className="h-4 w-4" />}
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  Sign Out
                </Button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </PageShell>
  );
}
