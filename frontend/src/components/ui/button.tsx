import type { ComponentProps, ReactNode } from "react";
import { Link, type LinkProps } from "react-router";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";
import { buttonVariants, type ButtonVariantProps } from "./button-variants";

interface ContentProps {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

type ButtonProps = ComponentProps<"button"> &
  ButtonVariantProps &
  ContentProps & { loading?: boolean };

export function Button({
  className,
  variant,
  size,
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2 transition-opacity duration-150",
          loading && "opacity-0",
        )}
      >
        {leftIcon}
        {children}
        {rightIcon}
      </span>
      <span
        aria-hidden={!loading}
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-150",
          loading ? "opacity-100" : "opacity-0",
        )}
      >
        <Spinner />
      </span>
    </button>
  );
}

type ButtonLinkProps = LinkProps & ButtonVariantProps & ContentProps;

/** Router `Link` styled as a button. */
export function ButtonLink({
  className,
  variant,
  size,
  leftIcon,
  rightIcon,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </Link>
  );
}
