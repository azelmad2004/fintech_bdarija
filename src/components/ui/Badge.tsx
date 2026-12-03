import React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "burgundy" | "dark" | "outline" | "soft";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  burgundy: "bg-[#D71920] text-white border-[#D71920]",
  dark: "bg-[#151515] text-white border-[#303030]",
  outline: "bg-transparent text-[#D71920] border-[#D71920]/60",
  soft: "bg-[#151515] text-[#A3A3A3] border-[#303030]",
};

export function Badge({ children, variant = "soft", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider leading-tight",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
