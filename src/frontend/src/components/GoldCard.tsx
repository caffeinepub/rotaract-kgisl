import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";
import type React from "react";

const goldCardVariants = cva(
  "rounded-lg transition-smooth relative overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "bg-card border border-primary/30 shadow-card hover:border-primary/60 hover:shadow-elevated",
        featured: "bg-card border-2 border-primary shadow-elevated",
        ghost: "bg-transparent border border-border hover:border-primary/40",
        dark: "bg-secondary border border-primary/20 hover:border-primary/50",
        highlight:
          "bg-card border border-primary/30 shadow-card hover:border-primary hover:shadow-elevated hover:-translate-y-1",
      },
      padding: {
        none: "",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "md",
    },
  },
);

export interface GoldCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof goldCardVariants> {}

export function GoldCard({
  className,
  variant,
  padding,
  children,
  ...props
}: GoldCardProps) {
  return (
    <div
      className={cn(goldCardVariants({ variant, padding, className }))}
      {...props}
    >
      {children}
    </div>
  );
}
