import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BOURSE_OFFICIAL_URL } from "@/lib/market-data";

export const metadata: Metadata = {
  title: "توزيعات الأرباح — Dividends",
  description: "متابعة إعلانات توزيع الأرباح للشركات المدرجة في بورصة الدار البيضاء.",
};

export default function DividendsPage() {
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
          توزيعات الأرباح · Dividends
        </h1>
      </div>

      <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 sm:p-8 space-y-4">
        <h2 className="text-base font-bold text-[#111111]">المصادر الرسمية · Official Sources</h2>
        <p className="text-sm text-[#555555]">
          متابعة إعلانات توزيع الأرباح السنوية الصادرة عن الشركات المدرجة والهيئة المغربية لسوق الرساميل (AMMC).
        </p>
        <div className="flex flex-wrap gap-4 text-xs pt-2">
          <a
            href={`${BOURSE_OFFICIAL_URL}/fr/dividendes`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#F6F6F7] px-4 py-2 font-semibold text-[#D71920] hover:border-[#D71920]"
          >
            <span>Bourse de Casablanca — Dividendes</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://www.ammc.ma"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#F6F6F7] px-4 py-2 font-semibold text-[#D71920] hover:border-[#D71920]"
          >
            <span>AMMC (Autorité Marocaine du Marché des Capitaux)</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
