"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { ListedCompanyDirectoryItem, SectorInfo } from "@/lib/market-data";

interface Props {
  companies: ListedCompanyDirectoryItem[];
  sectors: SectorInfo[];
  initialSector?: string;
}

export function StocksDirectoryClient({ companies, sectors, initialSector = "" }: Props) {
  const [query, setQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState(initialSector);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      const matchesSector = !selectedSector || c.sector === selectedSector;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.nameAr.includes(q) ||
        c.ticker.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [companies, query, selectedSector]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم الشركة أو الرمز (ATW, HPS...)"
            className="w-full rounded-xl border border-[#E5E5E5] bg-white py-2.5 ps-10 pe-4 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#D71920] focus:outline-none"
          />
        </div>

        <select
          value={selectedSector}
          onChange={(e) => setSelectedSector(e.target.value)}
          aria-label="تصفية حسب القطاع"
          className="rounded-xl border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#D71920] focus:outline-none"
        >
          <option value="">كل القطاعات · All Sectors</option>
          {sectors.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.nameAr} · {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E5E5E5] bg-white">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-[#E5E5E5] bg-[#F6F6F7] text-xs text-[#666666]">
            <tr>
              <th className="px-4 py-3 text-start font-mono">Ticker</th>
              <th className="px-4 py-3 text-start">الشركة · Company</th>
              <th className="px-4 py-3 text-start">القطاع · Sector</th>
              <th className="px-4 py-3 text-end">الملف</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {filtered.map((company) => (
              <tr key={company.slug} className="hover:bg-[#FAFAFB] transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-[#D71920]" dir="ltr">
                  {company.ticker}
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-[#111111]">{company.nameAr}</div>
                  <div dir="ltr" className="text-xs text-[#666666]">
                    {company.name}
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-[#444444]">
                  {company.sectorAr} · {company.sector}
                </td>
                <td className="px-4 py-3 text-end">
                  <Link
                    href={`/markets/company/${company.slug}`}
                    className="text-xs font-semibold text-[#D71920] hover:text-[#111111] transition-colors"
                  >
                    التفاصيل ←
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-[#666666]">
                  لا توجد شركات مطابقة لبحثك.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
