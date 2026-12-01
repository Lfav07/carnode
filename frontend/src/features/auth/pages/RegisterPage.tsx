import { useState } from "react";
import { useNavigate, NavLink } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, UserPlus } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../api/registerApi";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/shared/components/PageShell";
import { AuthBrandPanel } from "../components/AuthBrandPanel";

/** Visual-only password strength (0-4). Validation rules are unchanged. */
function passwordStrength(pw: string): number {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 5) score++;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = [
  "bg-muted",
  "bg-destructive",
  "bg-warning",
  "bg-info",
  "bg-success",
];

function VisibilityToggle({
  shown,
  onToggle,
}: {
  shown: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={shown ? "Hide password" : "Show password"}
      aria-pressed={shown}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      {shown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      navigate("/auth", { state: { registered: true } });
    },
    onError: (error: Error) => {
      setServerError(error.message || "Registration failed. Please try again.");
    },
  });

  function validate(): boolean {
    const newErrors: typeof errors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 5) {
      newErrors.password = "Password must be at least 5 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    mutation.mutate({ email, password });
  }

  const strength = passwordStrength(password);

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
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <UserPlus className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Create account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Register to start booking your car reservations.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            {serverError && (
              <motion.div
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                {serverError}
              </motion.div>
            )}

            <Field label="Email" htmlFor="email" error={errors.email}>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                invalid={!!errors.email}
                autoComplete="email"
              />
            </Field>

            <Field label="Password" htmlFor="password" error={errors.password}>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 5 characters"
                invalid={!!errors.password}
                autoComplete="new-password"
                rightSlot={
                  <VisibilityToggle
                    shown={showPassword}
                    onToggle={() => setShowPassword((s) => !s)}
                  />
                }
              />
              {password && (
                <div className="flex items-center gap-3 pt-1" aria-live="polite">
                  <div className="flex flex-1 gap-1.5">
                    {[1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
                      >
                        <motion.span
                          className={cn(
                            "block h-full rounded-full",
                            STRENGTH_COLORS[strength],
                          )}
                          initial={false}
                          animate={{ width: strength >= i ? "100%" : "0%" }}
                          transition={{ duration: 0.25, ease: EASE }}
                        />
                      </span>
                    ))}
                  </div>
                  <span className="w-12 text-right text-xs font-medium text-muted-foreground">
                    {STRENGTH_LABELS[strength]}
                  </span>
                </div>
              )}
            </Field>

            <Field
              label="Confirm Password"
              htmlFor="confirmPassword"
              error={errors.confirmPassword}
            >
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                invalid={!!errors.confirmPassword}
                autoComplete="new-password"
              />
            </Field>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              loading={mutation.isPending}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Create Account
            </Button>

            <NavLink
              to="/auth"
              className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sign In
            </NavLink>
          </form>
        </div>
      </motion.div>
    </PageShell>
  );
}
