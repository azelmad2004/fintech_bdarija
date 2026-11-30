import React from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "شروط الاستخدام",
  description: "الشروط المنظمة لتصفح واستخدام محتوى منصة فينتك بالدارجة.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs items={[{ label: "شروط الاستخدام" }]} />

      <header className="border-b-2 border-[var(--text-primary)] pb-5 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          الإطار القانوني · Terms of Use
        </span>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">شروط الاستخدام</h1>
      </header>

      <div className="article-prose space-y-6">
        <h2>1. طبيعة المحتوى</h2>
        <p>
          المحتوى المنشور على <strong>Fintech Bdarija</strong> مخصص لأغراض إعلامية، تحليلية، وتعليمية حول التكنولوجيا المالية والاقتصاد الرقمي، ولا يُعد بأي حال من الأحوال استشارة استثمارية أو مالية شخصية.
        </p>
        <h2>2. الملكية الفكرية</h2>
        <p>
          جميع المقالات، الشروحات، والرسوم البيانية الأصلية محفوظة لفائدة Fintech Bdarija. يُسمح بالاقتباس الجزئي بشرط ذكر المصدر والرابط المباشر للمقال الأصلي.
        </p>
        <h2>3. تحديث الشروط</h2>
        <p>
          تحتفظ هيئة التحرير بالحق في تحيين هذه الشروط بما يتناسب مع تطور خدمات المنصة.
        </p>
      </div>
    </div>
  );
}
