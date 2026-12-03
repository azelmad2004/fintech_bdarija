import React from "react";
import Link from "next/link";
import type { ArticleSummary } from "@/sanity/types";

interface AnnouncementBarProps {
  breakingArticles?: ArticleSummary[];
}

export function AnnouncementBar({ breakingArticles = [] }: AnnouncementBarProps) {
  const topBreaking = breakingArticles[0];

  if (!topBreaking) {
    return null;
  }

  return (
    <div className="border-b border-[#303030] bg-[#A80F17] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 bg-[#0B0B0B] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
            <span className="h-1.5 w-1.5 bg-[#D71920]" />
            <span>BREAKING</span>
          </span>

          <Link
            href={`/articles/${topBreaking.slug}`}
            className="truncate font-semibold text-white hover:underline underline-offset-4 bidi-auto"
          >
            {topBreaking.title}
          </Link>
        </div>

        <Link
          href={`/articles/${topBreaking.slug}`}
          className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/90 hover:text-white"
        >
          اقرأ الخبر ←
        </Link>
      </div>
    </div>
  );
}
