import React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="مسار التصفح" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
        <li>
          <Link
            href="/"
            className="hover:text-[var(--accent-primary)] transition-colors font-medium"
          >
            الرئيسية
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              <li aria-hidden="true" className="text-[var(--text-secondary)]/60">
                <ChevronLeft className="h-3.5 w-3.5" />
              </li>
              <li>
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-[var(--accent-primary)] transition-colors font-medium"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className="text-[var(--text-primary)] font-semibold line-clamp-1"
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
