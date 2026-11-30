import React from "react";
import Link from "next/link";
import { Radio } from "lucide-react";
import type { ArticleSummary, SiteSettings } from "@/sanity/types";

interface AnnouncementBarProps {
  settings: SiteSettings;
  breakingArticles?: ArticleSummary[];
}

export function AnnouncementBar({
  settings,
  breakingArticles = [],
}: AnnouncementBarProps) {
  const announcement = settings.headerAnnouncement;
  const topBreaking = breakingArticles[0];

  if (!announcement?.enabled && !topBreaking) {
    return null;
  }

  return (
    <div className="bg-[var(--accent-deep)] text-[var(--on-accent)] border-b border-white/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-[var(--accent-primary)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white border border-white/15">
            <Radio className="h-3 w-3 animate-pulse" />
            <span>{topBreaking ? "عاجل · Breaking" : announcement?.label || "إشعار"}</span>
          </span>

          {topBreaking ? (
            <Link
              href={`/articles/${topBreaking.slug}`}
              className="truncate font-medium text-[#FAF8F5] hover:underline underline-offset-4 bidi-auto"
            >
              {topBreaking.title}
            </Link>
          ) : (
            <p className="truncate text-[#FAF8F5]/95 bidi-auto">{announcement?.text}</p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {topBreaking ? (
            <Link
              href={`/articles/${topBreaking.slug}`}
              className="text-[11px] font-semibold text-[#FAF8F5]/90 hover:text-white underline underline-offset-4"
            >
              اقرأ التفاصيل ←
            </Link>
          ) : announcement?.linkUrl && announcement?.linkLabel ? (
            <Link
              href={announcement.linkUrl}
              className="text-[11px] font-semibold text-[#FAF8F5]/90 hover:text-white underline underline-offset-4"
            >
              {announcement.linkLabel} ←
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
