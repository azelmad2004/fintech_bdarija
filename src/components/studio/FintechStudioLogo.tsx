import React from "react";

export function FintechStudioLogo() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        fontWeight: 700,
        color: "#8F010F",
      }}
    >
      <img
        src="/brand/logo-clean.png"
        alt="Fintech Bdarija"
        width={24}
        height={24}
        style={{ borderRadius: "4px", objectFit: "cover" }}
      />
    </span>
  );
}
