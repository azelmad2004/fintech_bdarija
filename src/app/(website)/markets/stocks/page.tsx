import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StocksDirectoryClient } from "@/components/markets/StocksDirectoryClient";
import { CASABLANCA_COMPANIES, CASABLANCA_SECTORS } from "@/lib/market-data";

export const metadata: Metadata = {
  title: "دليل الشركات المدرجة — Listed Companies",
  description: "دليل الشركات المدرجة في بورصة الدار البيضاء مع البحث والتصفية حسب القطاع.",
};

export default async function StocksPage({
  searchParams,
}: {
  searchParams: Promise<{ sector?: string }>;
}) {
  const params = await searchParams;
  const initialSector = params.sector || "";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#E5E5E5] pb-4">
        <Link
          href="/markets"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#111111]"
        >
          <ArrowRight className="h-3.5 w-3.5" />
          <span>العودة إلى الأسواق</span>
        </Link>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111111]">
          دليل الشركات المدرجة · Listed Companies
        </h1>
      </div>

      <StocksDirectoryClient
        companies={CASABLANCA_COMPANIES}
        sectors={CASABLANCA_SECTORS}
        initialSector={initialSector}
      />
    </div>
  );
}
