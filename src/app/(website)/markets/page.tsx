import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Building2, Calendar, Layers, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Bourse de Casablanca — البورصة والأسواق",
  description:
    "مركز بيانات وتحليلات بورصة الدار البيضاء: المؤشرات، الشركات المدرجة، القطاعات، التوزيعات والاكتتابات.",
};

const MARKET_MODULES = [
  {
    href: "/markets/indices",
    titleAr: "المؤشرات المالية",
    titleEn: "Market Indices",
    desc: "MASI, MASI 20, MASI ESG, MASI Mid & Small Cap",
    icon: TrendingUp,
  },
  {
    href: "/markets/stocks",
    titleAr: "دليل الشركات المدرجة",
    titleEn: "Listed Companies",
    desc: "بحث وتصفية حسب القطاع للشركات المدرجة في بورصة الدار البيضاء.",
    icon: Building2,
  },
  {
    href: "/markets/sectors",
    titleAr: "القطاعات",
    titleEn: "Sectors",
    desc: "الأبناك، الاتصالات، التكنولوجيا، الطاقة، الصحة والتوزيع.",
    icon: Layers,
  },
  {
    href: "/markets/dividends",
    titleAr: "توزيعات الأرباح",
    titleEn: "Dividends",
    desc: "متابعة إعلانات توزيع الأرباح الرسمية للشركات المدرجة.",
    icon: Calendar,
  },
  {
    href: "/markets/ipo",
    titleAr: "الاكتتابات الأولية",
    titleEn: "IPOs",
    desc: "تغطية عمليات الإدراج الجديدة في بورصة الدار البيضاء.",
    icon: BarChart3,
  },
];

export default function MarketsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-editorial-grid-soft p-6 sm:p-8">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D71920]">
          MOROCCO MARKET INTELLIGENCE
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111111]">
          بورصة الدار البيضاء والأسواق المالية
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#666666]">
          بوابة متكاملة لمتابعة مؤشرات بورصة الدار البيضاء، الشركات المدرجة، القطاعات، والتقارير المالية الرسمية.
        </p>
      </div>

      <section aria-label="أقسام السوق" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MARKET_MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className="rounded-2xl border border-[#E5E5E5] bg-white p-6 editorial-card-hover space-y-2"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-[#D71920]" />
                <span dir="ltr" className="font-mono text-xs text-[#666666]">
                  {mod.titleEn}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#111111]">{mod.titleAr}</h2>
              <p className="text-xs leading-relaxed text-[#666666]">{mod.desc}</p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
