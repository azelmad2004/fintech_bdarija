import React from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة حماية المعطيات الشخصية واحترام خصوصية قراء فينتك بالدارجة.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs items={[{ label: "سياسة الخصوصية" }]} />

      <header className="border-b-2 border-[var(--text-primary)] pb-5 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          حماية المعطيات · Privacy Policy
        </span>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">سياسة الخصوصية</h1>
      </header>

      <div className="article-prose space-y-6">
        <p>
          كتلتزم منصة <strong>Fintech Bdarija — فينتك بالدارجة</strong> بحماية خصوصية الزوار والمشتركين واحترام المقتضيات القانونية المعمول بها في حماية المعطيات ذات الطابع الشخصي.
        </p>
        <h2>1. المعطيات التي نجمعها</h2>
        <p>
          عند الاشتراك في النشرة البريدية أو مراسلة هيئة التحرير، نجمع فقط المعلومات التي تدخلها طواعية (مثل البريد الإلكتروني، الاسم، ومحتوى الرسالة).
        </p>
        <h2>2. أمان وحفظ البيانات</h2>
        <p>
          لا يتم تخزين أو عرض أي بيانات خاصة بالمشتركين أو الكتّاب بشكل عمومي. جميع عمليات الاشتراك تمر عبر نقاط اتصال محمية من جهة الخادم.
        </p>
        <h2>3. تفضيلات العرض</h2>
        <p>
          تستخدم المنصة التخزين المحلي للمتصفح (localStorage) فقط لحفظ اختيارك بين الوضع النهاري والوضع الليلي بدون تتبع إعلاني.
        </p>
      </div>
    </div>
  );
}
