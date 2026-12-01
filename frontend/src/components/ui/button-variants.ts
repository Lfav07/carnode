import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-heading font-semibold select-none",
    "transition-[transform,translate,scale,box-shadow,background-color,border-color,color,filter] duration-200 ease-out",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary:
          "btn-shimmer bg-button-gradient text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:brightness-110",
        secondary:
          "border border-border bg-surface-2 text-foreground hover:border-foreground/20 hover:bg-surface-2/60 hover:-translate-y-0.5",
        outline:
          "border border-input bg-transparent text-foreground hover:border-foreground/25 hover:bg-muted",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
        destructive:
          "border border-destructive/30 bg-destructive/10 text-destructive hover:border-destructive/50 hover:bg-destructive/20",
        link: "h-auto rounded-none p-0 font-medium text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 rounded-lg px-3.5 text-xs",
        md: "h-11 rounded-xl px-5 text-sm",
        lg: "h-12 rounded-xl px-7 text-sm",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
