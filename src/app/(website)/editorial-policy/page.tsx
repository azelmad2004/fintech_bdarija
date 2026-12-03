import React from "react";
import type { Metadata } from "next";
import { EditorialPolicyContent } from "@/components/shared/EditorialPolicyContent";

export const metadata: Metadata = {
  title: "السياسة التحريرية — Editorial Policy",
  description: "الميثاق المهني والسياسة التحريرية لمنصة Fintech bDarija.",
};

export default function EditorialPolicyPage() {
  return <EditorialPolicyContent />;
}
