import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "سياسة التصحيح — Corrections Policy",
  description: "سياسة تصحيح الأخطاء والتحقق من المعلومات في منصة Fintech bDarija.",
};

export default function CorrectionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="border-b border-[#303030] pb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D71920]">
          EDITORIAL STANDARDS
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
          سياسة التصحيح · Corrections Policy
        </h1>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-[#D4D4D4]">
        <p>
          تلتزم منصة <strong>Fintech bDarija</strong> بأعلى معايير الدقة والشفافية في تغطية الأخبار المالية والاقتصادية.
        </p>
        <p>
          في حال ورود أي خطأ غير مقصود في الأرقام، التواريخ، أو المعطيات، يتم تصحيحه فور التحقق منه مع الإشارة بوضوح إلى التحديث وتاريخه داخل المقال.
        </p>
        <p>
          للإبلاغ عن أي خطأ أو طلب تصحيح، يرجى التواصل معنا عبر{" "}
          <Link href="/contact" className="text-[#D71920] underline hover:text-white">
            صفحة التواصل
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
