import React from "react";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div dir="ltr" lang="en" className="min-h-screen bg-[#FAF8F5] text-[#191919]">
      {children}
    </div>
  );
}
