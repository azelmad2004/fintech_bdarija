"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export function EditorialPolicyContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="border-b border-[#E5E5E5] pb-4">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D71920]">
          FINTECH BDARIJA
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111111]">
          {t("editorialPolicyTitle")}
        </h1>
        <p className="mt-1 text-sm text-[#666666]">{t("editorialPolicySubtitle")}</p>
      </div>

      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-[#333333]">
        <p>{t("editorialPolicyBody1")}</p>
        <p>{t("editorialPolicyBody2")}</p>
        <p>{t("editorialPolicyBody3")}</p>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/corrections"
          className="rounded-xl border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-bold text-[#111111] hover:border-[#D71920] transition-colors"
        >
          {t("footerCorrections")}
        </Link>
        <Link
          href="/contact"
          className="rounded-xl bg-[#D71920] px-4 py-2 text-xs font-bold text-white hover:bg-[#A80F17] transition-colors"
        >
          {t("footerContact")}
        </Link>
      </div>
    </div>
  );
}
