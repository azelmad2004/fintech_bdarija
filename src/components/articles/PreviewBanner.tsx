import React from "react";
import Link from "next/link";
import { Eye } from "lucide-react";

export function PreviewBanner({ status }: { status?: string }) {
  return (
    <div
      role="status"
      className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-amber-600/40 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 text-xs text-amber-900 dark:text-amber-200"
    >
      <p className="flex items-center gap-2 font-semibold">
        <Eye className="h-4 w-4 shrink-0" />
        <span>
          وضع المعاينة التحريرية (Editorial Draft Preview) — حالة المقال الحالية:{" "}
          <span className="uppercase">{status || "draft"}</span>. هذا المحتوى غير ظاهر للزوار العموميين.
        </span>
      </p>
      <Link
        href="/api/disable-draft"
        className="rounded-sm bg-amber-800 px-3 py-1 font-bold text-white hover:bg-amber-900 transition-colors"
      >
        الخروج من المعاينة
      </Link>
    </div>
  );
}
