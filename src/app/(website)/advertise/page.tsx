import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "أعلن معنا — Advertise With Us",
  description: "فرص الرعاية والإعلان الموجه للمهنيين والمؤسسات المالية في المغرب.",
};

export default function AdvertisePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="border-b border-[#303030] pb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#D71920]">
          MEDIA KIT &amp; SPONSORSHIPS
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
          أعلن معنا · Advertise With Us
        </h1>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-[#D4D4D4]">
        <p>
          تصل منصة <strong>Fintech bDarija</strong> إلى جمهور متخصص من المهنيين، رواد الأعمال، المستثمرين، والمهتمين بالتكنولوجيا المالية والأسواق المغربية.
        </p>
        <p>
          نقدم حلول رعاية تحريرية، نشرات بريدية مخصصة، وتغطيات مهنية تحترم الفصل التام بين المحتوى التحريري والمحتوى الإعلاني.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-block bg-[#D71920] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#A80F17] transition-colors"
          >
            تواصل مع فريق المبيعات والشراكات
          </Link>
        </div>
      </div>
    </div>
  );
}
