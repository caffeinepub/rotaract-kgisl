import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  centered = false,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("mb-12", centered && "text-center", className)}
    >
      {label && (
        <span className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-primary mb-3 border border-primary/40 px-3 py-1 rounded-sm">
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl md:text-4xl font-bold text-foreground leading-tight",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted-foreground font-body text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-4 h-0.5 w-16 bg-primary rounded-full",
          centered && "mx-auto",
        )}
      />
    </motion.div>
  );
}
