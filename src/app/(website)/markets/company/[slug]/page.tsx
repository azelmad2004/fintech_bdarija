import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getCompanyBySlug } from "@/lib/market-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) {
    return { title: "Company Not Found" };
  }
  return {
    title: `${company.name} (${company.ticker}) — Bourse de Casablanca`,
    description: company.overviewAr,
  };
}

export default async function CompanyProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#E5E5E5] pb-6">
        <Link
          href="/markets/stocks"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#111111]"
        >
          <ArrowRight className="h-3.5 w-3.5" />
          <span>العودة إلى دليل الشركات</span>
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3" dir="ltr">
              <span className="rounded-lg bg-[#D71920] px-2.5 py-1 font-mono text-xs font-bold text-white">
                {company.ticker}
              </span>
              <span className="text-xs font-mono text-[#666666]">
                {company.sector} · {company.sectorAr}
              </span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111111]">
              {company.nameAr}
            </h1>
            <p dir="ltr" className="text-sm text-[#666666]">
              {company.name}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={company.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-[#111111] hover:border-[#D71920] transition-colors"
            >
              <span>الموقع الرسمي</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={company.exchangeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D71920] px-4 py-2 text-xs font-bold text-white hover:bg-[#A80F17] transition-colors"
            >
              <span>ملف البورصة</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#111111]">نبذة عن الشركة · Company Overview</h2>
          <p className="text-sm leading-relaxed text-[#333333]">{company.overviewAr}</p>
          <p dir="ltr" className="text-xs leading-relaxed text-[#666666]">
            {company.overviewFr}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#111111]">
            بطاقة الشركة · Company Info
          </h2>
          <dl className="space-y-2.5 text-xs">
            <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
              <dt className="text-[#666666]">Ticker</dt>
              <dd className="font-mono font-bold text-[#111111]">{company.ticker}</dd>
            </div>
            <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
              <dt className="text-[#666666]">Sector</dt>
              <dd className="font-semibold text-[#111111]">{company.sectorAr}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#666666]">Exchange</dt>
              <dd className="text-[#333333]">Bourse de Casablanca</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
