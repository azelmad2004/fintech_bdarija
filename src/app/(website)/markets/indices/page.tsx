import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CASABLANCA_INDICES } from "@/lib/market-data";

export const metadata: Metadata = {
  title: "مؤشرات بورصة الدار البيضاء — Indices",
  description: "دليل مؤشرات بورصة الدار البيضاء: MASI و MASI 20 و MASI ESG و MASI Mid & Small Cap.",
};

export default function IndicesPage() {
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
          مؤشرات بورصة الدار البيضاء · Market Indices
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {CASABLANCA_INDICES.map((idx) => (
          <div
            key={idx.id}
            className="rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 editorial-card-hover"
          >
            <div className="flex items-center justify-between" dir="ltr">
              <span className="font-mono text-lg font-bold text-[#D71920]">{idx.code}</span>
              <span className="rounded-lg bg-[#F6F6F7] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#666666]">
                Bourse de Casablanca
              </span>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#111111]">{idx.nameAr}</h2>
              <p dir="ltr" className="text-xs text-[#666666]">
                {idx.nameFr}
              </p>
            </div>
            <div className="border-t border-[#E5E5E5] pt-4 flex items-center justify-end text-xs">
              <a
                href={idx.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#D71920] hover:text-[#111111] transition-colors"
              >
                <span>البيانات الرسمية في موقع البورصة</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
