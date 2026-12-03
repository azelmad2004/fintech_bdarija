import React from "react";
import Link from "next/link";

export default function GlobalNotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center space-y-5">
      <p dir="ltr" className="font-mono text-5xl font-bold text-[var(--accent-primary)]">
        404
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
        الصفحة التي تبحث عنها غير موجودة
      </h1>
      <p className="text-sm text-[var(--text-secondary)]">
        ربما تم تغيير رابط الصفحة أو حذفها. يمكنك الرجوع إلى الرئيسية أو البحث في الأرشيف.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="rounded-sm bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--accent-deep)]"
        >
          العودة للرئيسية
        </Link>
        <Link
          href="/search"
          className="rounded-sm border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-semibold hover:border-[var(--accent-primary)]"
        >
          البحث في المقالات
        </Link>
      </div>
    </div>
  );
}
