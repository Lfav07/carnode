import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { LoadingState } from "@/shared/components/states";
import { useAuth } from "@/features/auth/AuthProvider";

interface AdminGuardProps {
  children: ReactNode;
}

export function AdminGuard({ children }: AdminGuardProps) {
  const { isAuthenticated, isLoading, hasRole } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      navigate("/auth", { replace: true });
      return;
    }

    if (!hasRole("admin")) {
      navigate("/", { replace: true });
    }
  }, [isLoading, isAuthenticated, hasRole, navigate]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <LoadingState label="Checking access..." />
      </div>
    );
  }

  if (!isAuthenticated || !hasRole("admin")) {
    return null;
  }

  return <>{children}</>;
}
