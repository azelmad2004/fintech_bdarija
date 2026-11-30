import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

export function DemoNoticeBanner() {
  return (
    <div
      role="status"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs text-[var(--text-secondary)]"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
          <span>
            <strong className="text-[var(--text-primary)]">محتوى تجريبي للعرض (Demonstration Content)</strong>
            {" — "}
            المقالات المعروضة حالياً هي نماذج توضيحية. يمكنك ربط Sanity CMS لنشر المحتوى الحقيقي مباشرة.
          </span>
        </p>
        <Link
          href="/studio"
          className="font-semibold text-[var(--accent-primary)] underline underline-offset-4 hover:text-[var(--accent-deep)]"
        >
          إعداد /studio ←
        </Link>
      </div>
    </div>
  );
}
