import React from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "السياسة التحريرية",
  description: "ميثاق النشر، التحقق من المصادر، والاستقلالية التحريرية في فينتك بالدارجة.",
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs items={[{ label: "السياسة التحريرية" }]} />

      <header className="border-b-2 border-[var(--text-primary)] pb-5 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          الميثاق المهني · Editorial Policy
        </span>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">السياسة التحريرية</h1>
      </header>

      <div className="article-prose space-y-6">
        <h2>1. الاستقلالية التحريرية</h2>
        <p>
          تخضع تغطيات <strong>Fintech Bdarija</strong> لمعايير مهنية مستقلة. أي محتوى مدعوم أو شراكة تجارية يتم تمييزه بوضوح تام أمام القارئ.
        </p>
        <h2>2. التحقق من المصادر</h2>
        <p>
          نعتمد في تقاريرنا على المصادر الأولية (البنك المركزي، التقارير المالية، الوثائق التنظيمية، وتصريحات المؤسسين)، ونُدرج المراجع أسفل المقالات التحليلية كلما أمكن ذلك.
        </p>
        <h2>3. سياسة التصحيح والتحديث</h2>
        <p>
          عند وجود خطأ واقعي أو معطى محيّن بعد النشر، يتم تعديل المقال فوراً مع إظهار تاريخ آخر تحديث بوضوح في أعلى الصفحة.
        </p>
      </div>
    </div>
  );
}
