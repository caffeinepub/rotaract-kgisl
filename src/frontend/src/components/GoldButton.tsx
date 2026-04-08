import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";
import type React from "react";

const goldButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-display font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-elevated hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground",
        ghost: "text-primary hover:bg-primary/10 hover:text-primary",
        hero: "bg-primary text-primary-foreground text-lg px-8 py-4 shadow-elevated hover:bg-primary/90 hover:shadow-lg hover:-translate-y-1 active:translate-y-0 border border-primary/60",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        muted: "bg-muted text-foreground hover:bg-muted/80",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-9 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface GoldButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof goldButtonVariants> {
  asChild?: boolean;
}

export function GoldButton({
  className,
  variant,
  size,
  ...props
}: GoldButtonProps) {
  return (
    <button
      className={cn(goldButtonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
