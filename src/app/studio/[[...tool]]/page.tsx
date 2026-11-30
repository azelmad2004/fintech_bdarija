import React from "react";
import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "./StudioClient";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  return <StudioClient configured={isSanityConfigured()} />;
}
