import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "burgundy" | "outline" | "cream" | "dark" | "demo";
  className?: string;
}

export function Badge({
  children,
  variant = "burgundy",
  className,
}: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    burgundy: "bg-[var(--accent-primary)] text-[var(--on-accent)]",
    outline:
      "border border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)]",
    cream:
      "bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)]",
    dark: "bg-[var(--text-primary)] text-[var(--bg-primary)]",
    demo: "bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/25",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold tracking-wide rounded-sm",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
