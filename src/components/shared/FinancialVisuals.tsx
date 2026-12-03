import React from "react";

interface FinancialWaveBgProps {
  variant?: "subtle" | "markets" | "newsletter";
  className?: string;
}

export function FinancialWaveBg({
  variant = "subtle",
  className = "",
}: FinancialWaveBgProps) {
  const strokeOpacity = variant === "markets" ? "0.28" : "0.18";
  const fillOpacity = variant === "newsletter" ? "0.07" : "0.045";

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full animate-wave-slow ${className}`}
      preserveAspectRatio="none"
      viewBox="0 0 1200 120"
      fill="none"
    >
      <path
        d="M0 98 L140 84 L280 90 L420 62 L560 70 L700 42 L840 58 L980 26 L1100 40 L1200 22 L1200 120 L0 120 Z"
        fill="#D71920"
        fillOpacity={fillOpacity}
      />
      <path
        d="M0 98 L140 84 L280 90 L420 62 L560 70 L700 42 L840 58 L980 26 L1100 40 L1200 22"
        stroke="#D71920"
        strokeOpacity={strokeOpacity}
        strokeWidth="1.75"
      />
    </svg>
  );
}
