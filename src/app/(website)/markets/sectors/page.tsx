import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASABLANCA_SECTORS } from "@/lib/market-data";

export const metadata: Metadata = {
  title: "قطاعات بورصة الدار البيضاء — Sectors",
  description: "القطاعات الاقتصادية المدرجة في بورصة الدار البيضاء.",
};

export default function SectorsPage() {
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
          القطاعات الاقتصادية · Market Sectors
        </h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CASABLANCA_SECTORS.map((sector) => (
          <Link
            key={sector.slug}
            href={`/markets/stocks?sector=${encodeURIComponent(sector.name)}`}
            className="rounded-2xl border border-[#E5E5E5] bg-white p-6 editorial-card-hover space-y-2"
          >
            <div className="flex items-center justify-between" dir="ltr">
              <span className="font-mono text-xs font-semibold text-[#D71920]">
                {sector.name}
              </span>
              <span className="font-mono text-xs text-[#666666]">
                {sector.companiesCount} tracked
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#111111]">{sector.nameAr}</h2>
            <p className="text-xs text-[#666666] leading-relaxed">
              {sector.descriptionAr}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
